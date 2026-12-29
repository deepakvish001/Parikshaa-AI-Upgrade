class UdhaarBook:
    def __init__(self, disk):
        self.disk = disk
        self.total = {}
        self.waiting = {}
        good = 0
        for record in disk.read():
            text = self.text_of(record)
            if text is None:
                break
            self.play(text)
            good += 1
        disk.cut(good)

    def text_of(self, record):
        """The text of a whole record, None for a torn one."""
        length, colon, text = record.partition(":")
        words = text.split()
        if len(words) == 2 and words[0] == "done":
            return text
        if len(words) == 4 and words[0] == "add" and words[3] != "-":
            return text
        return None

    def play(self, text):
        words = text.split()
        if words[0] == "add":
            self.waiting.setdefault(words[1], []).append((words[2], int(words[3])))
        else:
            for name, amount in self.waiting.pop(words[1], []):
                self.total[name] = self.total.get(name, 0) + amount

    def write(self, text):
        self.disk.append(f"{len(text)}:{text}")
        self.play(text)

    def add(self, bill, name, amount):
        self.write(f"add {bill} {name} {amount}")

    def done(self, bill):
        self.write(f"done {bill}")

    def owes(self, name):
        return self.total.get(name, 0)


# ---- The disk and the program around your class. ----
class Disk:
    def __init__(self):
        self.records, self.new = [], False

    def append(self, record):
        self.records.append(record)
        self.new = True

    def read(self):
        return list(self.records)

    def cut(self, count):
        self.records = self.records[:count]

    def power_cut(self, keep):
        if self.new:
            self.records[-1] = self.records[-1][:keep]
        self.new = False


def main():
    disk = Disk()
    book = UdhaarBook(disk)
    for _ in range(int(input())):
        words = input().split()
        if words[0] == "add":
            book.add(int(words[1]), words[2], int(words[3]))
        elif words[0] == "done":
            book.done(int(words[1]))
        elif words[0] == "owes":
            print(book.owes(words[1]))
        else:
            disk.power_cut(int(words[1]))
            book = UdhaarBook(disk)
            print("restart", len(disk.read()))


main()
