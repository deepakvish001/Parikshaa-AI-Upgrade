import sys


# Wrong: runs the loop over all n boxes instead of the first half. After the middle it
# meets every pair a second time from the other side, so it prints n sums, not (n + 1) // 2.
def mirror_pair_sums(a):
    n = len(a)
    r = [0] * n
    for i in range(n):
        r[i] = a[i] + a[n - 1 - i]
    return r


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(" ".join(map(str, mirror_pair_sums(a))))
