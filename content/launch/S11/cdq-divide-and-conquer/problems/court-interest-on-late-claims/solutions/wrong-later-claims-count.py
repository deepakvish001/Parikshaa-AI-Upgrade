import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    claims = [tuple(data[i + 1:i + 4]) for i in range(1, len(data), 4) if data[i] == 1]
    at = 1
    for _ in range(data[0]):
        kind, a, b, c = data[at:at + 4]
        at += 4
        if kind == 1:
            pass
        else:
            total = 0
            for d, court, w in claims:
                if d <= a and b <= court <= c:
                    total += w * (a - d)
            print(total)


main()
