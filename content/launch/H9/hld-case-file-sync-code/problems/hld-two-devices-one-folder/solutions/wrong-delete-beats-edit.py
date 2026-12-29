class Folder:
    def __init__(self):
        self.held = set()
        self.counter = 0
        self.files = {}         # name -> (version, laptop that stored it, blocks or None)

    def give(self, block):
        self.held.add(block)

    def store(self, laptop, name, blocks):
        """The only place where a file changes, so every change gets a version and an author."""
        self.counter += 1
        self.files[name] = (self.counter, laptop, blocks)
        return self.counter

    def push(self, laptop, name, base, blocks):
        missing = []
        for block in blocks or []:
            if block not in self.held and block not in missing:
                missing.append(block)
        if missing:
            return ("need", missing)

        version, author, current = self.files.get(name, (0, None, None))
        if current == blocks:
            return ("same", name, version)
        if base == version or author == laptop:
            return ("saved", name, self.store(laptop, name, blocks))

        # Another laptop changed the file in between.
        if blocks is None:
            return ("saved", name, self.store(laptop, name, blocks))
        if current is None:
            return ("saved", name, self.store(laptop, name, blocks))
        k = 1
        while True:
            copy = f"{name}~{laptop}~{k}"
            if copy not in self.files:
                return ("copy", copy, self.store(laptop, copy, blocks))
            if self.files[copy][2] == blocks:
                return ("copy", copy, self.files[copy][0])
            k += 1

    def changes(self, since):
        news = [(version, name, blocks) for name, (version, _, blocks) in self.files.items() if version > since]
        news.sort(key=lambda change: change[0])
        return news


# ---- The program around your class: the laptops and the line. ----
class Laptop:
    def __init__(self, name):
        self.name = name
        self.files = {}         # file name -> [version it is based on, blocks or None]
        self.unsent = set()
        self.last = 0

    def change(self, name, blocks):
        self.files.setdefault(name, [0, None])[1] = blocks
        self.unsent.add(name)

    def push_all(self, folder):
        for name in sorted(self.unsent):
            base, blocks = self.files[name]
            gave = 0
            answer = folder.push(self.name, name, base, blocks and list(blocks))
            if answer[0] == "need":
                for block in answer[1]:
                    folder.give(block)
                    gave += 1
                answer = folder.push(self.name, name, base, blocks and list(blocks))
            print(self.name, *answer, "gave", gave)

    def sync(self, folder):
        self.push_all(folder)
        self.unsent.clear()
        for version, name, blocks in folder.changes(self.last):
            self.files[name] = [version, blocks]
            self.last = version
        shown = [f"{name}:{version}:{','.join(blocks)}"
                 for name, (version, blocks) in sorted(self.files.items()) if blocks is not None]
        print(self.name, "has", *(shown or ["nothing"]))


def main():
    folder, laptops = Folder(), {}
    for _ in range(int(input())):
        word = input().split()
        laptop = laptops.setdefault(word[1], Laptop(word[1]))
        if word[0] == "edit":
            laptop.change(word[2], word[3].split(","))
        elif word[0] == "del":
            laptop.change(word[2], None)
        elif word[0] == "sync":
            laptop.sync(folder)
        else:
            laptop.push_all(folder)
            print(laptop.name, "lost")


main()
