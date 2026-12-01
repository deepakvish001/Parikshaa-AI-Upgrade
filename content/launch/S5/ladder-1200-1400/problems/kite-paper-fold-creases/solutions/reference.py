import sys

sys.setrecursionlimit(1000)


def crease(n, p):
    # The pattern after n folds has 2^n - 1 creases. Return (the crease at position p,
    # the number of V creases among the first p). One recursive call per level: depth <= n <= 60.
    if n == 1:
        return "V", 1  # viz: base
    mid = 1 << (n - 1)  # the middle crease, always V
    if p < mid:
        # The left half is exactly the pattern after n - 1 folds.
        letter, cnt = crease(n - 1, p)
        return letter, cnt  # viz: left
    if p == mid:
        # The whole left half (2^(n-2) V creases) and the middle V.
        cnt = (1 << (n - 2)) + 1
        return "V", cnt  # viz: middle
    # The right half is the left half read backwards with V and M swapped.
    # Position p mirrors position q = 2^n - p of the left half.
    q = (1 << n) - p
    c, sub = crease(n - 1, q)
    pre = sub - (1 if c == "V" else 0)  # V creases before q in the left half
    r = p - mid  # creases we take from the right half
    # Those r creases are the left half's creases q .. 2^(n-1) - 1, swapped: their V count is
    # (their M count) = r - (V in the left half after position q - 1) = r - (2^(n-2) - pre).
    # Add the 2^(n-2) V creases of the left half and the middle V: 1 + r + pre in total.
    letter = "M" if c == "V" else "V"
    cnt = 1 + r + pre
    return letter, cnt  # viz: right


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        n, p = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        letter, cnt = crease(n, p)
        out.append(f"{letter} {cnt}")
    sys.stdout.write("\n".join(out) + "\n")


main()
