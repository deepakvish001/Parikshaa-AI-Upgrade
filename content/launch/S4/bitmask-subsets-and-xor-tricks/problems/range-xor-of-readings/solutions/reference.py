import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] + [int(x) for x in data[1:n + 1]]  # readings a[1..n]; a[0] is unused
    # px[i] = a[1] ^ a[2] ^ ... ^ a[i], and px[0] = 0 (the XOR of no readings).
    px = [0] * (n + 1)
    for i in range(1, n + 1):
        px[i] = px[i - 1] ^ a[i]  # viz: build
    total = px[n]
    q = int(data[n + 1])
    out = []
    p = n + 2
    for _ in range(q):
        l, r = int(data[p]), int(data[p + 1])
        p += 2
        # px[l - 1] holds readings 1 .. l - 1; XOR cancels them out of px[r].
        inside = px[r] ^ px[l - 1]
        rest = total ^ inside  # viz: ask
        out.append(f"{inside} {rest}")
    sys.stdout.write("\n".join(out) + "\n")


main()
