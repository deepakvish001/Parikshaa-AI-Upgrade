import sys


def most_pots(h):
    clean, used = [], []
    best = 0
    for i, x in enumerate(h):
        a, b = 1, 1
        for j in range(i):
            if h[j] < x:
                if clean[j] >= a:
                    a = clean[j] + 1
                if used[j] >= b:
                    b = used[j] + 1
            elif clean[j] >= b:
                b = clean[j] + 1
        clean.append(a)
        used.append(b)
        best = max(best, a, b)  # viz: pot
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(most_pots(data[1:]))


main()
