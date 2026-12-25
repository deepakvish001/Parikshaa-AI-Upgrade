import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    roles = data[1]
    used = [False] * (n + 1)
    line = [0]

    def fits(x, a, b):
        real = "V" if a > x and b > x else "P" if a < x and b < x else "S"
        return roles[x - 1] in ("?", real)

    def go():
        if len(line) == n + 1:
            return 1 if fits(line[-1], line[-2], 0) else 0
        total = 0
        for x in range(1, n + 1):
            if used[x]:
                continue
            if len(line) > 1 and not fits(line[-1], line[-2], x):
                continue
            used[x] = True
            line.append(x)
            total += go()
            line.pop()
            used[x] = False
        return total

    print(go() % 1000000007)


main()
