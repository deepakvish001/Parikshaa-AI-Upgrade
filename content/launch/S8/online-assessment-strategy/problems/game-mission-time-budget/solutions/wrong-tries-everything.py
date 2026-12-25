import sys


def go(missions, i, left):
    if i == len(missions):
        return 0
    a, p, b, q = missions[i]
    best = go(missions, i + 1, left)
    if a <= left:
        best = max(best, p + go(missions, i + 1, left - a))
    if b <= left:
        best = max(best, q + go(missions, i + 1, left - b))
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, total = data[0], data[1]
    missions = [data[2 + 4 * i:6 + 4 * i] for i in range(n)]
    print(go(missions, 0, total))


main()
