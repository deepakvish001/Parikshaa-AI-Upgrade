import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    ns = [int(t) for t in data[1:1 + q]]
    N = max(ns)
    # phi[b] = how many a in 1..b share no factor with b. Start with phi[b] = b; for every
    # prime p, each multiple m of p loses the fraction 1/p of what it has left.
    phi = list(range(N + 1))
    for p in range(2, N + 1):
        if phi[p] == p:  # still untouched, so p is a prime
            for m in range(p, N + 1, p):
                phi[m] -= phi[m] // p
    # pre[b] = phi[2] + ... + phi[b]: the reduced fractions a/b' with b' <= b (up to 3 * 10^11).
    pre = [0] * (N + 1)
    for b in range(2, N + 1):
        pre[b] = pre[b - 1] + phi[b]  # viz: add
    out = []
    for n in ns:
        ans = pre[n]
        out.append(ans)  # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
