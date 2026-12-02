import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # popcount(x ^ y) has the parity of popcount(x) + popcount(y), so only the parity bit of
    # each code matters. p[i] = parity of a[0] ^ ... ^ a[i - 1]; p[0] = 0 is the empty prefix.
    # The stretch x..y is even exactly when p[x] == p[y + 1].
    # cz[i] = how many of p[0..i - 1] are 0.
    p = [0] * (n + 1)
    cz = [0] * (n + 2)
    cz[1] = 1   # p[0] = 0
    for i in range(n):
        bit = bin(a[i]).count("1") & 1
        p[i + 1] = p[i] ^ bit
        cz[i + 2] = cz[i + 1] + (1 - p[i + 1])   # viz: prefix
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # The stretches inside l..r are the pairs of prefixes among p[l..r + 1].
        m = r - l + 2
        z = cz[r + 2] - cz[l]
        o = m - z
        even = z * (z - 1) // 2 + o * (o - 1) // 2
        odd = z * o
        out.append(f"{even} {odd}")   # viz: query
    sys.stdout.write("\n".join(out) + "\n")


main()
