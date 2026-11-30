import sys

sys.setrecursionlimit(10000)


def kth_arrangement(pool, k, fact):
    # pool is a sorted list of different letters, 1 <= k <= len(pool)!.
    # Returns the k-th arrangement (1-based) of these letters in dictionary order.
    m = len(pool)
    if m == 0:
        return ""  # viz: base
    block = fact[m - 1]
    idx = (k - 1) // block
    first = pool[idx]  # viz: pick
    rest = pool[:idx] + pool[idx + 1:]
    return first + kth_arrangement(rest, k - idx * block, fact)


def main():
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


main()
