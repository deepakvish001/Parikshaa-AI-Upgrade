import sys


def main():
    data = sys.stdin.read().split()
    out = []
    for q in range(int(data[0])):
        n, a, b = map(int, data[1 + 3 * q:4 + 3 * q])
        ring = []

        def fits(v):
            i = len(ring)
            for j, w in enumerate(ring):
                if min(i - j, n - (i - j)) < a and abs(v - w) < b:
                    return False
            return True

        def go():
            if len(ring) == n:
                return True
            for v in range(1, n + 1):
                if v not in ring and fits(v):
                    ring.append(v)
                    if go():
                        return True
                    ring.pop()
            return False

        out.append(" ".join(map(str, ring)) if go() else "-1")
    print("\n".join(out))


main()
