import sys


def main():
    sys.setrecursionlimit(300000)
    data = sys.stdin.read().split()
    lo, hi, field = int(data[0]), int(data[1]), data[2]
    n = len(field)

    def go(at):
        if at == n - 1:
            return 1
        total = 0
        for nxt in range(at + lo, min(at + hi, n - 1) + 1):
            if field[nxt] == ".":
                total += go(nxt)
        return total

    print(go(0) % 1000000007)


main()
