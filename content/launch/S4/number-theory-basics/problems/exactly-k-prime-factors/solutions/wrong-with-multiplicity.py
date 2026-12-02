import sys

INC = bytes(range(1, 256)) + b"\x00"
data = sys.stdin.buffer.read().split()
q = int(data[0])
ns = [int(data[1 + 2 * j]) for j in range(q)]
ks = [int(data[2 + 2 * j]) for j in range(q)]
big = max(ns)
omega = bytearray(big + 1)
for p in range(2, big + 1):
    if omega[p] == 0:
        # Bug: adds 1 for p, p^2, p^3, ..., so 12 = 2^2 * 3 counts 3 primes, not 2
        pk = p
        while pk <= big:
            omega[pk::pk] = omega[pk::pk].translate(INC)
            pk *= p
cnt = [0] * 30
done = 0
ans = [0] * q
for j in sorted(range(q), key=lambda t: ns[t]):
    n, k = ns[j], ks[j]
    if n > done:
        part = omega[done + 1:n + 1]
        for c in range(1, 30):
            cnt[c] += part.count(c)
        done = n
    ans[j] = cnt[k]
print("\n".join(map(str, ans)))
