import sys


def pot_lead(v):
    n = len(v)
    best = v[:]
    for i in range(n - 2, -1, -1):
        for j in range(i + 1, n):
            best[j] = max(v[i] - best[j], v[j] - best[j - 1])  # viz: take
    return best[n - 1]


def main():
    data = sys.stdin.read().split()
    print(pot_lead([int(x) for x in data[1:]]))


main()
