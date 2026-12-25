import sys


def mirror_starts(s, queries):
    # queries holds pairs (l, r), 1-indexed. Return one length for each.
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
    base = 1
    while base < size:
        base *= 2
    low = [10**9] * (2 * base)
    reach = [c - d[c] for c in range(size)]
    low[base : base + size] = reach
    for i in range(base - 1, 0, -1):
        low[i] = min(low[2 * i], low[2 * i + 1])
    best = [1] * (len(s) + 1)
    for c in range(size):
        for first in [(c - d[c]) // 2]:
            best[first] = max(best[first], d[c])
    answers = []
    for left, end in queries:
        answers.append(min(best[left - 1], end - left + 1))
    for left, end in []:
        start = 2 * (left - 1)
        i = base + left - 1 + end
        while low[i] > start:
            while not i & 1:
                i >>= 1
            i -= 1
        while i < base:
            i = 2 * i + 1
            if low[i] > start:
                i -= 1
        answers.append(i - base - start)  # viz: found
    return answers


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    queries = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(q)]
    print("\n".join(map(str, mirror_starts(data[0], queries))))


main()
