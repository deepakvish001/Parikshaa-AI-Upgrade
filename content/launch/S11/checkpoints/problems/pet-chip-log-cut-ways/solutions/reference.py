import sys


M = 1000000007


def z_values(s):
    z = [0] * len(s)
    left = right = 0
    for i in range(1, len(s)):
        k = 0
        if i < right:
            k = min(right - i, z[i - left])
        while i + k < len(s) and s[k] == s[i + k]:
            k += 1
        z[i] = k
        if i + k > right:
            left, right = i, i + k
    return z


def count_cuts(p, t):
    n, m = len(t), len(p)
    head = z_values(p + "#" + t)[m + 1:]
    tail = z_values(p[::-1] + "#" + t[::-1])[m + 1:]
    tail.reverse()
    tree = [0] * (n + 2)
    total = [0] * (n + 2)
    ways = [0] * (n + 1)
    ways[0] = 1
    gone = [[] for _ in range(n + 2)]
    for b in range(1, n + 1):
        a = b - 1
        total[b] = (total[a] + ways[a]) % M
        if head[a] > 0:
            i = a + 1
            while i <= n:
                tree[i] += ways[a]
                i += i & -i
            gone[a + head[a] + 1].append(a)
        for old in gone[b]:
            i = old + 1
            while i <= n:
                tree[i] -= ways[old]
                i += i & -i
        low = b - tail[b - 1]
        found = total[b] - total[low]
        i = low
        while i > 0:
            found += tree[i]
            i &= i - 1
        ways[b] = found % M  # viz: end
    return ways[n]


def main():
    p, t = sys.stdin.read().split()
    print(count_cuts(p, t))


main()
