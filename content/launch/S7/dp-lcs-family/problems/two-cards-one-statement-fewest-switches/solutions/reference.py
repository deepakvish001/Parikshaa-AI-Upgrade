import sys


def fewest_switches(a, b, c):
    n, m = len(a), len(b)
    big = 10**9
    from_a = [big] * (m + 1)
    from_b = [big] * (m + 1)
    for i in range(n + 1):
        x = a[i - 1] if i else ""
        for j in range(m + 1):
            if i == 0 and j == 0:
                continue
            z = c[i + j - 1]
            new_a = big
            if x == z:
                p, q = from_a[j], from_b[j] + 1
                new_a = p if p < q else q
                if i == 1 and j == 0:
                    new_a = 0
            new_b = big
            if j and b[j - 1] == z:
                p, q = from_b[j - 1], from_a[j - 1] + 1
                new_b = p if p < q else q
                if i == 0 and j == 1:
                    new_b = 0
            from_a[j] = new_a
            from_b[j] = new_b
        best = min(from_a[m], from_b[m])  # viz: row
    return best if best < big else -1


def main():
    a, b, c = sys.stdin.read().split()
    print(fewest_switches(a, b, c))


main()
