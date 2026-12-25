import sys


def brightest_pairs(n, k, a):
    a = sorted(a)
    top = a[-1].bit_length()
    ones = []
    for j in range(top):
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + ((a[i] >> j) & 1)
        ones.append(prefix)
    # (s, e, l, r): every code in s..e-1 can pair with every code in l..r-1
    blocks = [(0, n, 0, n)]
    need = 2 * k  # each pair is met from both of its ends
    fixed = 0
    total = 0
    for b in range(top - 1, -1, -1):
        bits = ones[b]
        diff, same = [], []
        for s, e, l, r in blocks:
            m = e - (bits[e] - bits[s])
            w = r - (bits[r] - bits[l])
            if s < m:
                if w < r:
                    diff.append((s, m, w, r))
                if l < w:
                    same.append((s, m, l, w))
            if m < e:
                if l < w:
                    diff.append((m, e, l, w))
                if w < r:
                    same.append((m, e, w, r))
        count = sum((e - s) * (r - l) for s, e, l, r in diff)  # viz: count
        if count >= need:
            fixed |= 1 << b  # viz: one
            blocks = diff
        else:
            need -= count
            total += count * (fixed | (1 << b))  # viz: zero
            for j in range(b):
                q = ones[j]
                c = 0
                for s, e, l, r in diff:
                    x = q[e] - q[s]
                    y = q[r] - q[l]
                    c += x * (r - l - y) + (e - s - x) * y
                total += c << j
            blocks = same
    total += need * fixed  # viz: rest
    return total // 2


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(brightest_pairs(n, k, a))


main()
