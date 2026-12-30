class UdhaarBook:
    def __init__(self, disk):
        # TODO: read the disk, cut a torn record off, rebuild the memory
        pass

    def add(self, bill, name, amount):
        pass

    def done(self, bill):
        pass

    def owes(self, name):
        return 0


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
