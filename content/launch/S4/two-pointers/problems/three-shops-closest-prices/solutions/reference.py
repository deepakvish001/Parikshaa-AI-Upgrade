import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, p = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    b = [int(x) for x in data[3 + n:3 + n + m]]
    c = [int(x) for x in data[3 + n + m:3 + n + m + p]]
    i = j = k = 0
    best = -1   # the smallest gap seen so far; -1 means none yet
    pick = (0, 0, 0)
    while True:
        lo = min(a[i], b[j], c[k])
        hi = max(a[i], b[j], c[k])
        gap = hi - lo   # viz: look
        # strictly smaller only: the first triple with the best gap is also the cheapest one
        if best < 0 or gap < best:
            best = gap
            pick = (a[i], b[j], c[k])   # viz: better
        # move the pointer at the smallest price; stop when that shop has no next price
        if a[i] == lo:
            i += 1
            if i == n:
                break
        elif b[j] == lo:
            j += 1
            if j == m:
                break
        else:
            k += 1
            if k == p:
                break
    sys.stdout.write(f"{best}\n{pick[0]} {pick[1]} {pick[2]}\n")


main()
