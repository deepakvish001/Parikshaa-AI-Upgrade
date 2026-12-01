import sys

# Bug: copies the "longest stretch" habit and keeps the FIRST prefix with each residue.
# For the shortest cut the start must be as late as possible, so it needs the LAST one.
data = sys.stdin.buffer.read().split()
n, p = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
need = sum(a) % p
if need == 0:
    print(0)
else:
    first = {0: 0}
    pre = 0
    best = n
    for j in range(1, n + 1):
        pre = (pre + a[j - 1]) % p
        want = (pre - need) % p
        if want in first and j - first[want] < best:
            best = j - first[want]
        if pre not in first:
            first[pre] = j
    print(best if best < n else -1)
