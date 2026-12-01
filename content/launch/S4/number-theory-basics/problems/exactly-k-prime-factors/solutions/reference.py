import sys

INC = bytes(range(1, 256)) + b"\x00"   # a byte table that adds 1 to every value


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    ns = [int(data[1 + 2 * j]) for j in range(q)]
    ks = [int(data[2 + 2 * j]) for j in range(q)]
    big = max(ns)
    # omega[x] = number of distinct primes of x. A p that still has omega[p] == 0 is a prime:
    # no smaller prime divides it. Then every multiple of p gets 1 more distinct prime.
    omega = bytearray(big + 1)
    for p in range(2, big + 1):
        if omega[p] == 0:
            omega[p::p] = omega[p::p].translate(INC)   # viz: prime
    # Answer the questions in order of n, keeping cnt[k] = how many x <= done have omega[x] == k.
    cnt = [0] * 8
    done = 0
    ans = [0] * q
    for j in sorted(range(q), key=lambda t: ns[t]):
        n, k = ns[j], ks[j]
        if n > done:
            part = omega[done + 1:n + 1]
            for c in range(1, 8):
                cnt[c] += part.count(c)
            done = n
        res = cnt[k]
        ans[j] = res   # viz: query
    sys.stdout.write("\n".join(map(str, ans)) + "\n")


main()
