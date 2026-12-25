import sys


def count_places(s, p):
    # Return the number of starts where the piece equals p after at most one neighbour swap.
    def z_values(w):
        z = [0] * len(w)
        left = right = 0
        for i in range(1, len(w)):
            k = 0
            if i < right:
                k = min(right - i, z[i - left])
            while i + k < len(w) and w[k] == w[i + k]:
                k += 1
            z[i] = k
            if i + k > right:
                left, right = i, i + k
        return z

    n, m = len(s), len(p)
    front = z_values(p + "#" + s)
    back = z_values(p[::-1] + "#" + s[::-1])
    total = 0
    for i in range(n - m + 1):
        a = front[m + 1 + i]
        b = back[m + 1 + n - m - i]
        good = a == m
        if not good and a + 1 < m and b >= m - a - 2:
            good = s[i + a] == p[a + 1] and s[i + a + 1] == p[a]
        total += good  # viz: start
    return total


def main():
    data = sys.stdin.read().split()
    print(count_places(data[0], data[1]))


main()
