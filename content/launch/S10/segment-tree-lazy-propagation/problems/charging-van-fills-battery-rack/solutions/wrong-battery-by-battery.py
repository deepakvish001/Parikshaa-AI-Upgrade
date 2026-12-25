import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    cap = [next(data) for _ in range(n)]
    have = [0] * n
    for _ in range(q):
        t, a, b = next(data), next(data), next(data)
        if t == 1:
            last, i = 0, a - 1
            while b > 0 and i < n:
                pour = min(b, cap[i] - have[i])
                if pour > 0:
                    have[i] += pour
                    b -= pour
                    last = i + 1
                i += 1
            print(last, b)
        else:
            total = 0
            for i in range(a - 1, b):
                total += have[i]
                have[i] = 0
            print(total)


main()
