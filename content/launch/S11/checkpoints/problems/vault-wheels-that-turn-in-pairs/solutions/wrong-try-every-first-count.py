import sys


def fewest_presses(n, m, d):
    want = [(m - x) % m for x in d]
    base = [0] * n
    for i in range(1, n):
        base[i] = (want[i] - base[i - 1]) % m  # viz: chain
    if n % 2:
        k = (want[0] - base[-1]) % m  # viz: close
        if m % 2:
            choices = [k // 2 if k % 2 == 0 else (k + m) // 2]
        elif k % 2 == 0:
            choices = [k // 2, k // 2 + m // 2]
        else:
            return -1
        return min(sum((base[i] + (t if i % 2 == 0 else -t)) % m for i in range(n)) for t in choices)  # viz: done
    if base[-1] != want[0]:
        return -1
    return min(sum((base[i] + (t if i % 2 == 0 else -t)) % m for i in range(n)) for t in range(m))
    up = sorted(base[0::2])
    down = sorted(base[1::2])
    start = sum(up) + sum(down)
    best = start
    below = 0
    half = n // 2
    for j in range(half - 1, -1, -1):
        if up[j] == 0:
            break
        t = m - up[j]
        while below < half and down[below] < t:
            below += 1
        if j == 0 or up[j - 1] != up[j]:
            best = min(best, start - m * (half - j) + m * below)
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    m = int(data[1])
    d = [int(x) for x in data[2:]]
    print(fewest_presses(n, m, d))


main()
