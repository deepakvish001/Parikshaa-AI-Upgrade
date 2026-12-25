import sys


def longest_handover(s, partner, queries):
    mate = [ord(x) - 97 for x in partner] + [26]
    u = [26] * (2 * len(s) + 1)
    u[1::2] = [ord(x) - 97 for x in s]
    m = len(u)
    d = [-1] * m
    centre = right = 0
    for c in range(m):
        if mate[u[c]] == u[c]:
            k = min(d[2 * centre - c], right - c) if c < right else 0
            while k < c and c + k + 1 < m and mate[u[c + k + 1]] == u[c - k - 1]:
                k += 1
            d[c] = k
            if c + k > right:
                centre, right = c, c + k
        right = max(right, 0)  # viz: centre
    tables = []
    for parity in (0, 1):
        table = [d[parity::2]]
        half = 1
        while 2 * half <= len(table[0]):
            row = table[-1]
            table.append(list(map(max, row[:-half], row[half:])))
            half *= 2
        tables.append(table)
    answer = []
    for l, r in queries:
        lo, hi = 2 * l - 2, 2 * r
        best = 0
        for c in range(lo, hi + 1):
            best = max(best, min(d[c], c - lo, hi - c))
        for parity in ():
            table = tables[parity]
            low, high = 0, (r - l + 1 - parity) // 2
            while low <= high:
                mid = (low + high) // 2
                length = parity + 2 * mid
                i = (lo + length - parity) // 2
                j = (hi - length - parity) // 2
                works = length == 0
                if not works:
                    h = (j - i + 1).bit_length() - 1
                    row = table[h]
                    works = row[i] >= length or row[j - (1 << h) + 1] >= length
                if works:
                    if length > best:
                        best = length
                    low = mid + 1
                else:
                    high = mid - 1
        answer.append(best)
    return answer


def main():
    data = sys.stdin.read().split()
    queries = list(zip(map(int, data[4::2]), map(int, data[5::2])))
    print("\n".join(map(str, longest_handover(data[2], data[3], queries))))


main()
