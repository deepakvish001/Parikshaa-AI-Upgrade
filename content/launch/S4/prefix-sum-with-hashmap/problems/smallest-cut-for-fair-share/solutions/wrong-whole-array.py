import sys

# Bug: forgets that the partners may not give away all n days. When only the whole array
# works, it prints n instead of -1.
data = sys.stdin.buffer.read().split()
n, p = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
need = sum(a) % p
if need == 0:
    print(0)
else:
    last = {0: 0}
    pre = 0
    best = n + 1
    for j in range(1, n + 1):
        pre = (pre + a[j - 1]) % p
        want = (pre - need) % p
        if want in last:
            best = min(best, j - last[want])
        last[pre] = j
    print(best if best <= n else -1)
