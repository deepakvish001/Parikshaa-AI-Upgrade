import sys


# Bug: takes as many k-coins as fit and gives up when the rest is odd. It never tries
# 1 k-coin fewer, which makes the rest even when k is odd. On sample 1 it prints -1 for
# x = 10, k = 3 (3 + 3 + 2 + 2 works: 4 coins) and for x = 11, k = 5.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    res = []
    for c in range(t):
        x, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        q = x // k
        rest = x - q * k
        if rest % 2 == 1:
            res.append("-1")
        else:
            res.append(str(q + rest // 2))
    sys.stdout.write("\n".join(res) + "\n")


main()
