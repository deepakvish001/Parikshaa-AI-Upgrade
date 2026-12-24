import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, n = data[0], data[1]
    free_at = [0] * k
    clock = 0
    out = []
    for i in range(n):
        t, d = data[2 + 2 * i], data[3 + 2 * i]
        clock = max(clock, t, min(free_at))
        for r in range(k):
            if free_at[r] <= clock:
                out.append(r + 1)
                free_at[r] = clock + d
                break
    print(*out)


main()
