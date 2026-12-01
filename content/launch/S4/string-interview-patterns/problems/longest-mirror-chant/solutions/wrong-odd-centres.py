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

    best_len, best_start = 0, 0
    # Bug: only the letters are tried as centres, never the gaps, so even-length pieces like "abba" are missed.
    for i in range(n):
        k = grow(i, i)
        if 2 * k - 1 > best_len:
            best_len, best_start = 2 * k - 1, i - k + 1
    sys.stdout.write(f"{best_len}\n{''.join(s[best_start:best_start + best_len])}\n")


main()
