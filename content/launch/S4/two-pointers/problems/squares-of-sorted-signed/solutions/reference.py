import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # The largest square is at one of the 2 ends (the most negative or the most positive change).
    # Fill res from the back: each step puts the larger end square at place k and moves that end inward.
    res = [0] * n
    l, r = 0, n - 1
    for k in range(n - 1, -1, -1):
        if abs(a[l]) > abs(a[r]):
            res[k] = a[l] * a[l]  # viz: take-left
            l += 1
        else:
            res[k] = a[r] * a[r]  # viz: take-right
            r -= 1
    sys.stdout.write(" ".join(map(str, res)) + "\n")


main()
