import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    raw = bytes.fromhex(data[2])
    tables = {}
    for order, word in (("B", "big"), ("L", "little")):
        run = [0] * (n + 1)
        for i in range(n - 3):
            value = int.from_bytes(raw[i:i + 4], word)
            run[i] = value + (run[i - 4] if i >= 4 else 0)
        tables[order] = run
    out = []
    for j in range(q):
        order, p, k = data[3 + 3 * j:6 + 3 * j]
        p, k = int(p), int(k)
        run = tables[order]
        out.append(str(run[p + 4 * (k - 1)] - (run[p - 4] if p >= 4 else 0)))
    print("\n".join(out))


main()
