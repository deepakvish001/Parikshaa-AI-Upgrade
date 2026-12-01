import sys

# Bug: the seen-array is never cleared between tests. Each test marks its values and
# then checks that 1..n are all marked, but a mark left by an earlier test can fill a
# hole: after "3 1 2", the list "1 3 3" finds 2 already marked and prints YES.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    seen = [False] * 200001
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = data[pos + 1:pos + 1 + n]
        pos += 1 + n
        ok = True
        for x in a:
            v = int(x)
            if v > n:
                ok = False
            else:
                seen[v] = True
        for v in range(1, n + 1):
            if not seen[v]:
                ok = False
        out.append("YES" if ok else "NO")
    print("\n".join(out))


main()
