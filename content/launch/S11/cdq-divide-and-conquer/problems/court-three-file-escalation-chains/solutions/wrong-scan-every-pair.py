import sys


def below(v, p):
    # got[j] = number of i < j with v[i] < v[j] and p[i] <= p[j]
    n = len(v)
    top = 100001
    tree = [0] * (top + 1)
    got = [0] * n
    order = list(range(n))
    width = 1
    while width < n:
        for lo in range(0, n - width, 2 * width):
            mid, hi = lo + width, min(lo + 2 * width, n)
            left = order[lo:mid]
            i = 0
            for j in order[mid:hi]:
                value = v[j]
                while i < width and v[left[i]] < value:
                    k = p[left[i]]
                    while k <= top:
                        tree[k] += 1
                        k += k & -k
                    i += 1
                k = p[j]
                s = 0
                while k:
                    s += tree[k]
                    k &= k - 1
                got[j] += s  # viz: ask
            for t in range(i):
                k = p[left[t]]
                while k <= top and tree[k]:
                    tree[k] = 0
                    k += k & -k
            order[lo:hi] = sorted(order[lo:hi], key=v.__getitem__)
        width *= 2
    return got


def count_chains(v, p):
    n = len(v)
    left = [sum(1 for i in range(j) if v[i] < v[j] and p[i] <= p[j]) for j in range(n)]
    flipped_v = [100001 - x for x in reversed(v)]
    flipped_p = [100001 - x for x in reversed(p)]
    right = below(flipped_v, flipped_p)
    right.reverse()
    return sum(a * b for a, b in zip(left, right))


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(count_chains(data[1::2], data[2::2]))


main()
