import sys


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        a, b = data[2 * k + 1], data[2 * k + 2]
        same = a.count("L") == b.count("L") and a.count("R") == b.count("R")
        pos = lambda s, c: [i for i, x in enumerate(s) if x == c]
        ok = same and all(x >= y for x, y in zip(pos(a, "L"), pos(b, "L"))) and all(x <= y for x, y in zip(pos(a, "R"), pos(b, "R")))
        print("YES" if ok else "NO")


main()
