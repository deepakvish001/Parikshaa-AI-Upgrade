import sys


def main():
    code = sys.stdin.read().split()[0]
    good = []
    for d in "0123456789":
        full = code.replace("?", d)
        total = 0
        for place, ch in enumerate(full[::-1], 1):
            if place % 3 == 0:
                total += sum(int(x) for x in str(int(ch) * 3))
            else:
                total += int(ch)
        if total % 10 == 0:
            good.append(int(d))
    if good:
        print(good[0], len(good))
    else:
        print(-1, 0)


main()
