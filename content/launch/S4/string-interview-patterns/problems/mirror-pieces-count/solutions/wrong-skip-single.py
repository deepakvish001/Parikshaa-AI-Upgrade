import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = list(data[1].decode())
    t = s[::-1]

    def grow(lo, hi):
        lim = min(lo + 1, n - hi)
        a = n - 1 - lo
        k = 0
        while k + 32 <= lim and t[a + k:a + k + 32] == s[hi + k:hi + k + 32]:
            k += 32
        while k < lim and t[a + k] == s[hi + k]:
            k += 1
        return k

    total = 0
    for c in range(2 * n - 1):
        lo = c // 2
        hi = lo + c % 2
        k = grow(lo, hi)
        # Bug: thinks a single letter "is not really a mirror", so it drops the 1-letter piece of every letter middle.
        total += k - 1 if lo == hi else k
    sys.stdout.write(f"{total}\n")


main()
