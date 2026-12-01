import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    b = [int(x) for x in data[2:2 + n]]  # stored once, never moved
    # off = how far the whole ticker has scrolled right, kept in 0..n-1. Panel p (1-based)
    # shows b[(p - 1 - off) % n]. Python's % is never negative, and ints never overflow.
    off = 0
    pos = 2 + n
    for _ in range(q):
        t = data[pos]
        if t == b"1":
            k = int(data[pos + 1])
            pos += 2
            off = (off + k) % n                                                # viz: scroll
        elif t == b"2":
            p, v = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            idx = (p - 1 - off) % n
            b[idx] = v                                                         # viz: update
        else:
            p = int(data[pos + 1])
            pos += 2
            idx = (p - 1 - off) % n
            out.append(str(b[idx]))                                            # viz: ask
    sys.stdout.write("\n".join(out) + "\n")


main()
