import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for case in range(q):
        s = data[1 + 2 * case].decode()
        t = data[2 + 2 * case].decode()
        cs = [0] * 26
        ct = [0] * 26
        for ch in s:
            cs[ord(ch) - 97] += 1
        for ch in t:
            ct[ord(ch) - 97] += 1
        # Swaps can put the tiles in any order; a repaint swaps the counts of 2 letters on the board.
        # So the board can become t exactly when the same letters are used and the counts match as a multiset.
        same_letters = all((cs[i] > 0) == (ct[i] > 0) for i in range(26))
        shape_s = sorted(c for c in cs if c > 0)
        shape_t = sorted(c for c in ct if c > 0)
        same_counts = shape_s == shape_t  # viz: compare
        ans = "YES" if same_letters and same_counts else "NO"
        out.append(ans)  # viz: verdict
    sys.stdout.write("\n".join(out) + "\n")


main()
