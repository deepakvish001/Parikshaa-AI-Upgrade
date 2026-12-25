import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    have = {k + 1: data[2 + k] for k in range(n)}
    p = 2 + n
    for _ in range(q):
        kind, i, x = data[p:p + 3]
        p += 3
        j = i
        if kind == 3:
            j = data[p]
            p += 1
        if have[i] < x:
            print(-1)
        elif kind == 1:
            have[i] -= x
            print(have[i])
        elif kind == 2:
            print(have[i] - x)
        else:
            if i != j:
                have[i] -= x
                have[j] += x
            print(have[i])
    print(" ".join(str(have[k]) for k in range(1, n + 1)))


main()
