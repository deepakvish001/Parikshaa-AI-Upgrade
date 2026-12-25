import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    strip = 0
    out = []
    p = 2
    for _ in range(q):
        op = data[p]
        if op == "?":
            out.append(str((strip >> int(data[p + 1])) & 1))
            p += 2
            continue
        lo, hi = int(data[p + 1]), int(data[p + 2])
        span = ((1 << (hi - lo + 1)) - 1) << lo
        p += 3
        if op == "S":
            strip |= span
        elif op == "C":
            strip = strip | span
            strip ^= span
        else:
            strip ^= span
    out.append(str(bin(strip).count("1")))
    print("\n".join(out))


main()
