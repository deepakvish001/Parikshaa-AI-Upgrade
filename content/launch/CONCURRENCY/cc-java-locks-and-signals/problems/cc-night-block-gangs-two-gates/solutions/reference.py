import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        g = data[at]
        work = data[at + 1:at + 1 + g]
        at += g + 1
        print(f"cut: reported {g}")
        good = sum(v for v in work if v >= 0)
        print(f"restore: finished {g}, early 0, metres {good}, faults {work.count(-1)}")


main()
