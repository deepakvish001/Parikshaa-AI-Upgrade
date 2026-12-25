import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    s = data[1:n + 1]
    c = data[n + 1:]
    best = (0, 0)
    for mask in range(1, 1 << n):
        chosen = [i for i in range(n) if mask >> i & 1]
        if all(s[x] < s[y] for x, y in zip(chosen, chosen[1:])):
            best = max(best, (len(chosen), -sum(c[i] for i in chosen)))
    print(best[0], -best[1])


main()
