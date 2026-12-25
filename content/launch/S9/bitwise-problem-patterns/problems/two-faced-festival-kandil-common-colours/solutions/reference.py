import sys


def best_glow(n, f, b):
    # f[i] and b[i] are the two codes of lantern i. Return (glow, turns).
    glow = 0
    for bit in range(max(max(f), max(b)).bit_length() - 1, -1, -1):
        want = glow | (1 << bit)
        ok = all(x & want == want or y & want == want for x, y in zip(f, b))  # viz: try
        if ok:
            glow = want
    turns = sum(1 for x in f if x & glow != glow)
    return glow, turns


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    f = [int(x) for x in data[1:n + 1]]
    b = [int(x) for x in data[n + 1:]]
    print(*best_glow(n, f, b))


main()
