import sys


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:]]
    total = 0
    for left in range(n):
        for right in range(left + 1, n + 1):
            part = w[left:right]
            calm = len(part) <= 2
            for skip in range(len(part)):
                if calm:
                    break
                rest = part[:skip] + part[skip + 1:]
                calm = max(rest) - min(rest) <= d
            total += calm
    print(total)


main()
