import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    w, n = data[0], data[1]
    t = data[2:]

    def go(i, rest):
        if i == n:
            return 1 if rest == 0 else 0
        total = 0
        used = 0
        while used <= rest:
            total += go(i + 1, rest - used)
            used += t[i]
        return total

    print(go(0, w) % 1000000007)


main()
