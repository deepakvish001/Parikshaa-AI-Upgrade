import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = list(data[1].decode())   # the chant, 1 letter per cell
    t = s[::-1]                  # t[n - 1 - i] is s[i], so a slice of t reads s backwards

    def grow(lo, hi):
        # How many steps a piece can grow outward from lo and hi: s[lo - k] == s[hi + k] for k = 0, 1, ...
        # Same as comparing 1 pair at a time; Python first checks 32 pairs per slice because its loops are slow.
        lim = min(lo + 1, n - hi)
        a = n - 1 - lo
        k = 0
        while k + 32 <= lim and t[a + k:a + k + 32] == s[hi + k:hi + k + 32]:
            k += 32
        while k < lim and t[a + k] == s[hi + k]:
            k += 1
        return k

    best_len, best_start = 0, 0
    for c in range(2 * n - 1):
        lo = c // 2          # even c: the centre is the letter lo; odd c: the gap between lo and lo + 1
        hi = lo + c % 2
        k = grow(lo, hi)
        length = 2 * k - 1 if lo == hi else 2 * k
        start = lo - k + 1
        if length > best_len: best_len, best_start = length, start   # viz: centre
    sys.stdout.write(f"{best_len}\n{''.join(s[best_start:best_start + best_len])}\n")


main()
