import sys


class Request:
    def __init__(self):
        self.log = ""
        self.lateDays = None
        self.rate = None
        self.text = None

    def answer(self, which, value):
        if which == "D":
            self.log += "L"
            self.lateDays = max(0, value - 14)
        else:
            self.log += "P"
            self.rate = value * 2 + 1
        if self.lateDays is not None and self.rate is not None:
            money = max(0, self.lateDays - 1) * self.rate
            self.text = f"due {money}" if money > 0 else "clear"
            self.log += "FS"


def main():
    words = sys.stdin.read().split()
    for i in range(int(words[0])):
        d, c, first = words[1 + 3 * i:4 + 3 * i]
        values = {"D": int(d), "C": int(c)}
        r = Request()
        for which in (first, "C" if first == "D" else "D"):
            r.answer(which, values[which])
            print(r.log, r.text if r.text is not None else "wait")


main()
