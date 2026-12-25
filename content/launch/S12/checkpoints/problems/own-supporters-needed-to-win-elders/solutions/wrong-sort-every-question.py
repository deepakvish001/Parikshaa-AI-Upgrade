import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    v = data[2:2 + n]
    for k in range(q):
        l, r, t = data[2 + n + 3 * k:5 + n + 3 * k]
        x = 0
        have = 0
        for w in sorted(v[l - 1:r]):
            if have < t:
                x = max(x, min(w, t) - have)
            have += w
        print(max(x, t - have))


main()
