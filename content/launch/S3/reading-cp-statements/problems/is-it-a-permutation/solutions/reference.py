import sys

out = []
MAXN = 200000


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    # 1 seen-array for all tests, with room for the largest n. A value above n already
    # means NO, so it is never stored, and a test only ever marks cells 1..n.
    seen = [False] * (MAXN + 1)
    for tc in range(t):
        n = int(data[pos])
        a = data[pos + 1:pos + 1 + n]
        pos += 1 + n
        ok = True
        for x in a:
            v = int(x)
            if v > n or seen[v]:
                ok = False
                break
            seen[v] = True                                                     # viz: mark
        # Reset only what this test could have touched: cells 1..n, not the whole array.
        for v in range(1, n + 1):
            seen[v] = False
        out.append("YES" if ok else "NO")                                      # viz: verdict
    sys.stdout.write("\n".join(out) + "\n")


main()
