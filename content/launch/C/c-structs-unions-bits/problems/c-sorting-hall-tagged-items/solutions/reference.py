import sys


class Thing:
    def __init__(self, kind, value, box=None):
        self.kind, self.value, self.box = kind, value, box

    def fee(self, grams=None):
        if self.kind == "M":
            return self.value // 50 + 10
        g = self.value if grams is None else grams
        if self.kind == "L":
            return (g + 19) // 20 * 5
        l, w, h = self.box
        return (max(g, l * w * h // 5) + 499) // 500 * 40


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    things = []
    for line in lines[1:n + 1]:
        kind, *nums = line.split()
        nums = list(map(int, nums))
        if kind == "P":
            things.append(Thing(kind, nums[3], nums[:3]))
        else:
            things.append(Thing(kind, nums[0]))
    total = sum(t.fee() for t in things)
    out = []
    for line in lines[n + 1:n + 1 + q]:
        cmd, *nums = line.split()
        nums = list(map(int, nums))
        if cmd == "T":
            out.append(total)
            continue
        t = things[nums[0] - 1]
        if cmd == "F":
            out.append(t.fee())
        elif cmd == "Q":
            out.append(t.fee(nums[1]))
        elif t.kind == "L":
            total -= t.fee()
            t.kind, t.box = "P", nums[1:]
            total += t.fee()
    out.append(total)
    print("\n".join(map(str, out)))


main()
