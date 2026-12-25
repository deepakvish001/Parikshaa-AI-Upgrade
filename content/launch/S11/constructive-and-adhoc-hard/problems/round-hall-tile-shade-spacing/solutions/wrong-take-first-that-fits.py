import sys


def main():
    data = sys.stdin.read().split()
    out = []
    for q in range(int(data[0])):
        n, a, b = map(int, data[1 + 3 * q:4 + 3 * q])
        if n == 1 or a == 1 or b == 1:
            out.append(" ".join(map(str, range(1, n + 1))))
            continue
        ring, used = [], bytearray(n + 1)
        for i in range(n):
            pick = 0
            for v in range(1, min(n, 4 * b + 4) + 1 if n > 2000 else n + 1):
                if not used[v] and all(abs(v - ring[i - d]) >= b for d in range(1, min(a, i + 1, 30))):
                    pick = v
                    break
            if not pick:
                break
            used[pick] = 1
            ring.append(pick)
        out.append(" ".join(map(str, ring)) if len(ring) == n else "-1")
    print("\n".join(out))


main()
