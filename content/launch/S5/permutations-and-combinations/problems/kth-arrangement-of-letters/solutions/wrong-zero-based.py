import sys

sys.setrecursionlimit(10000)


# Wrong: treats k as 0-based. It uses k // block instead of (k - 1) // block, so it
# returns the (k + 1)-th word, and for k = n! the index runs past the end of the pool.
def kth_arrangement(pool, k, fact):
    m = len(pool)
    if m == 0:
        return ""
    block = fact[m - 1]
    idx = k // block
    first = pool[idx]
    rest = pool[:idx] + pool[idx + 1:]
    return first + kth_arrangement(rest, k - idx * block, fact)


data = sys.stdin.buffer.read().split()
t = int(data[0])
fact = [1] * 21
for i in range(1, 21):
    fact[i] = fact[i - 1] * i
out = []
for q in range(t):
    s = data[1 + 2 * q].decode()
    k = int(data[2 + 2 * q])
    out.append(kth_arrangement(sorted(s), k, fact))
sys.stdout.write("\n".join(out) + "\n")
