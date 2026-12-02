import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    out = []
    pos = 2
    for _ in range(q):
        kind, val = data[pos], int(data[pos + 1])
        pos += 2
        if kind == b"pos":
            i = val
            ans = i ^ (i >> 1)   # viz: pos
        else:
            v = val
            # bit b of the seat = XOR of the bits b, b + 1, ..., n - 1 of the code
            ans = 0
            x = v
            while x:
                ans ^= x   # viz: undo
                x >>= 1
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
