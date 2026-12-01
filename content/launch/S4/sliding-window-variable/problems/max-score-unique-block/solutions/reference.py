import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:1 + n]]
    seen = set()   # the points inside the window p[l..r]; all different
    l = 0
    s = 0          # s = p[l] + ... + p[r]
    best = 0
    for r in range(n):
        x = p[r]
        while x in seen:   # x would repeat: drop rounds from the left until the old x is gone
            seen.remove(p[l])
            s -= p[l]
            l += 1   # viz: drop
        seen.add(x)
        s += x
        best = max(best, s)   # viz: add
    sys.stdout.write(str(best) + "\n")


main()
