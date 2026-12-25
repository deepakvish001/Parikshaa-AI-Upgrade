import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    taken = []
    worst = 0
    for i in range(data[0]):
        d, a, p, b, q = data[1 + 5 * i: 6 + 5 * i]
        for noise, x in sorted([(p, a), (q, b)]):
            if all(x + d - 1 < s or e < x for s, e in taken):
                taken.append((x, x + d - 1))
                worst = max(worst, noise)
                break
        else:
            print(-1)
            return
    print(worst)


main()
