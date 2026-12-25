import sys


M = (1 << 61) - 1


def smallest_blocks(s, orders):
    n = len(s)
    h = [0] * (n + 1)
    pw = [1] * (n + 1)
    for i, ch in enumerate(s):
        h[i + 1] = (h[i] * 131542391 + ord(ch)) % M
        pw[i + 1] = pw[i] * 131542391 % M

    def same(a, b, k):
        return (h[a + k] - h[a] * pw[k] - h[b + k] + h[b] * pw[k]) % M == 0

    def fits(lo, m, d):
        rest = m - d
        if same(lo, lo + d, rest):
            return True
        a, b = 0, rest
        while a < b:
            mid = (a + b + 1) // 2
            if same(lo, lo + d, mid):
                a = mid
            else:
                b = mid - 1
        for p in (a, a + d):
            if p >= m:
                continue
            if p >= d and p + d < m and s[lo + p - d] != s[lo + p + d]:
                continue
            good = True
            for x, y in ((0, p - d), (max(p - d + 1, 0), min(p, rest)), (p + 1, rest)):
                y = min(y, rest)
                if y > x and not same(lo + x, lo + x + d, y - x):
                    good = False
                    break
            if good:
                return True
        return False

    divisors = {}
    answers = []
    for l, r in orders:
        m = r - l + 1
        if m not in divisors:
            low = [d for d in range(1, int(m**0.5) + 1) if m % d == 0]
            divisors[m] = sorted(set(low + [m // d for d in low]))
        for d in divisors[m]:  # viz: try
            if d == m or fits(l - 1, m, d):
                answers.append(d)  # viz: found
                break
    return answers


def main():
    data = sys.stdin.read().split()
    s = data[2]
    q = int(data[1])
    orders = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(q)]
    print("\n".join(map(str, smallest_blocks(s, orders))))


main()
