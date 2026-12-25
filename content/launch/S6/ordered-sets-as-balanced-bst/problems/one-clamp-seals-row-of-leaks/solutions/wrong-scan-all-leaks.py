import sys


def main():
    data = sys.stdin.read().split()
    open_leaks = []
    i = 1
    while i < len(data):
        x = int(data[i + 1])
        if data[i] == "leak":
            if x not in open_leaks:
                open_leaks.append(x)
            i += 2
            continue
        w = int(data[i + 2])
        i += 3
        later = [y for y in open_leaks if y >= x]
        if not later:
            print(-1, 0)
            continue
        p = min(later)
        kept = [y for y in open_leaks if not p <= y <= p + w]
        print(p, len(open_leaks) - len(kept))
        open_leaks = kept


main()
