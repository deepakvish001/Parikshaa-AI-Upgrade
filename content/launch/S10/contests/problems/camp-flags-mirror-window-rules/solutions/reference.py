import sys


def fewest_repaints(s, k):
    n = len(s)
    even = any(x % 2 == 0 and x < n for x in k)
    odd = any(x % 2 == 1 and 3 <= x < n for x in k)
    full = n in k
    groups = {}
    for i in range(n):
        if even or (odd and full and n % 2 == 0):
            key = 0
        elif odd:
            key = i % 2
        elif full:
            key = min(i, n - 1 - i)
        else:
            key = i
        groups.setdefault(key, {})
        groups[key][s[i]] = groups[key].get(s[i], 0) + 1  # viz: put
    return sum(sum(g.values()) - max(g.values()) for g in groups.values())


def main():
    data = sys.stdin.read().split()
    s = data[2]
    k = [int(x) for x in data[3:]]
    print(fewest_repaints(s, k))


main()
