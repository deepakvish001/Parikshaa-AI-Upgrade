import sys


def ropes_seen(n, left, right):
    # Return the ropes tied when platform 1, 2, ..., n is first reached.
    up = [0] * (n + 1)
    for p in range(1, n + 1):
        if left[p]:
            up[left[p]] = p
        if right[p]:
            up[right[p]] = p
    result = []
    for p in range(1, n + 1):
        total = 0
        while p != 1:
            total += left[up[p]] == p
            p = up[p]
        result.append(total)
    return result
    seen = [0] * (n + 1)
    at = 1
    ropes = 0
    while at:
        if not left[at]:
            seen[at] = ropes  # viz: leaf
            at = way[at]
            continue
        q = left[at]
        while way[q] and way[q] != at:
            q = way[q]
        if not way[q]:
            seen[at] = ropes
            way[q] = at
            ropes += 1  # viz: tie
            at = left[at]
        else:
            way[q] = 0
            ropes -= 1
            at = way[at]
    return seen[1:]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    left = [0] + data[1::2]
    right = [0] + data[2::2]
    print(*ropes_seen(n, left, right))


main()
