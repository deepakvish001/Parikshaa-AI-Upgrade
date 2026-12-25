import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    claims = []
    at = 1
    for _ in range(data[0]):
        kind, a, b, c = data[at:at + 4]
        at += 4
        if kind == 1:
            claims.append((a, b, c))
        else:
            total = 0
            for d, court, w in claims:
                if d <= a and b <= court <= c:
                    total += w * (a - d)
            print(total)


main()
