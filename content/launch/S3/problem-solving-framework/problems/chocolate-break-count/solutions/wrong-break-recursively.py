import sys

# Bug: correct count, far too slow. It really "breaks" every piece: split it in half,
# then count the breaks of both halves the same way. That is 1 call per break, and a
# 10^9 x 10^9 piece needs about 10^18 breaks.
def breaks(r, c):
    if r == 1 and c == 1:
        return 0
    if r > 1:
        h = r // 2
        return 1 + breaks(h, c) + breaks(r - h, c)
    h = c // 2
    return 1 + breaks(r, h) + breaks(r, c - h)


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    out = []
    for _ in range(q):
        k = int(data[pos])
        pos += 1
        need = 0
        for _ in range(k):
            need += breaks(int(data[pos]), int(data[pos + 1]))
            pos += 2
        out.append(f"{need} {need}")
    sys.stdout.write("\n".join(out) + "\n")


main()
