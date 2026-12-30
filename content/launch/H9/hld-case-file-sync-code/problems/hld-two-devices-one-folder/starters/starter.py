class Folder:
    def __init__(self):
        # TODO: the blocks, the counter, and what you must know about each file
        pass

    def give(self, block):
        pass

    def push(self, laptop, name, base, blocks):
        return ("same", name, 0)

    def changes(self, since):
        return []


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
