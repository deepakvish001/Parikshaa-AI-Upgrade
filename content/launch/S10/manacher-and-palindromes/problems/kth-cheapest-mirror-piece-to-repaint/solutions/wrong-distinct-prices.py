import sys


def kth_cheapest(s, price, k):
    # Return the k-th smallest price of a mirror piece, or -1.
    pre = [0]
    for ch in s:
        pre.append(pre[-1] + price[ord(ch) - 97])
    t = "#" + "#".join(s) + "#"
    size = len(t)
    d = [0] * size
    center = right = 0
    for c in range(size):
        r = min(right - c, d[2 * center - c]) if c < right else 0
        while c - r - 1 >= 0 and c + r + 1 < size and t[c - r - 1] == t[c + r + 1]:
            r += 1
        d[c] = r
        if c + r > right:
            center, right = c, c + r
    # first end, last end + 1, and price of the start plus price of the end
    spans = []
    total = 0
    for c in range(size):
        first, last = c // 2 + 1, (c + d[c]) // 2
        if first <= last:
            spans.append((first, last + 1, pre[c - last] + pre[last]))
            total += last - first + 1
    seen = sorted({pre[e] - pre[c - e] for c in range(size) for e in range(c // 2 + 1, (c + d[c]) // 2 + 1)}) if total < 5000 else None
    if seen is not None:
        return seen[k - 1] if k <= len(seen) else -1
    if total < k:
        return -1
    low, high = 1, pre[-1]
    while low < high:
        mid = (low + high) // 2
        cheap = 0
        for first, stop, both in spans:
            cheap += bisect_right(pre, (mid + both) // 2, first, stop) - first
        if cheap >= k:  # viz: half
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = sys.stdin.read().split()
    price = [int(x) for x in data[1:27]]
    print(kth_cheapest(data[0], price, int(data[27])))


from bisect import bisect_right

main()
