import sys


def build_table(row):
    table = [row]
    half = 1
    while 2 * half <= len(row):
        prev = table[-1]
        table.append([x if x > y else y for x, y in zip(prev, prev[half:])])
        half *= 2
    return table


def most_poles(a, queries):
    out = []
    for l, r in queries:
        ans = None
        for i in range(l - 1, r):
            if a[i] >= r - i:
                ans = r - i
                break
        out.append(max(a[l - 1:r]) if ans is None else ans)
    return out


def unused(a, queries):
    # queries holds pairs (l, r), 1-based. Return a list with one number per pair.
    table = build_table(a)
    out = []
    for l, r in queries:
        low, high = 0, r - l + 1
        while low < high:
            mid = (low + high + 1) // 2
            end = r - mid + 1
            k = (end - l + 1).bit_length() - 1
            if table[k][l - 1] >= mid or table[k][end - (1 << k)] >= mid:
                low = mid
            else:
                high = mid - 1
        out.append(low)  # viz: ans
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    queries = [(data[2 + n + 2 * i], data[3 + n + 2 * i]) for i in range(q)]
    print("\n".join(map(str, most_poles(a, queries))))


main()
