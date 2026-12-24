import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, q = data[0], data[1], data[2]
    draws = data[3:3 + n - k]
    at = 3 + n - k
    for _ in range(q):
        t, f = data[at], data[at + 1]
        at += 2
        frames = [0] * (k + 1)
        for i in range(1, t + 1):
            if i <= k:
                frames[i] = i
            else:
                p = draws[i - k - 1] % i + 1
                if p <= k:
                    frames[p] = i
        print(frames[f])


main()
