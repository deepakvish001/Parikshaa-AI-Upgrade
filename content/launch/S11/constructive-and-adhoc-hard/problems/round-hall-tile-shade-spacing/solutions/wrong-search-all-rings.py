import sys


def main():
    data = sys.stdin.read().split()
    out = []
    for q in range(int(data[0])):
        n, a, b = map(int, data[1 + 3 * q:4 + 3 * q])
        ring, used, nxt = [], [False] * (n + 1), [1] * (n + 1)
        while len(ring) < n:
            i = len(ring)
            found = 0
            for v in range(nxt[i], n + 1):
                if used[v]:
                    continue
                ok = True
                for j in range(i):
                    if min(i - j, n - i + j) < a and abs(v - ring[j]) < b:
                        ok = False
                        break
                if ok:
                    found = v
                    break
            if found:
                nxt[i] = found + 1
                used[found] = True
                ring.append(found)
            else:
                nxt[i] = 1
                if not ring:
                    break
                used[ring.pop()] = False
        out.append(" ".join(map(str, ring)) if len(ring) == n else "-1")
    print("\n".join(out))


main()
