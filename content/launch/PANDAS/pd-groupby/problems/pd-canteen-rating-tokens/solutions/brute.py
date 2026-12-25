import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        seen = {}
        for _ in range(n):
            seen.setdefault(data[at], []).append(data[at + 1])
            at += 2
        print(len(seen))
        for name in sorted(seen):
            filled = [int(x) for x in seen[name] if x != "-"]
            mean = "%.2f" % (sum(filled) / len(filled)) if filled else "NaN"
            print(name, len(seen[name]), len(filled), mean)


main()
