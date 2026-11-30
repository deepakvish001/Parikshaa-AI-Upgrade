import sys

sys.setrecursionlimit(10000)


# Wrong: the loop over the first number runs j = lo .. n - 1 (range(lo, n)), one block short.
# The last block, the single list [n], is never reached, so every answer that ends with n
# loses its last number.
def kth_list(lo, n, k, out):
    for j in range(lo, n):
        block = 1 << (n - j)
        if k <= block:
            out.append(j)
            if k > 1:
                kth_list(j + 1, n, k - 1, out)
            return
        k -= block


data = sys.stdin.buffer.read().split()
t = int(data[0])
lines = []
for q in range(t):
    out = []
    kth_list(1, int(data[1 + 2 * q]), int(data[2 + 2 * q]), out)
    lines.append(" ".join(map(str, out)))
print("\n".join(lines))
