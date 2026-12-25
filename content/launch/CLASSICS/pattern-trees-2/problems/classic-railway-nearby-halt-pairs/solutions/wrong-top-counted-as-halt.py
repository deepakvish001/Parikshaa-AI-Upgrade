import sys


def leaf_pairs(n, d, left, right):
    # left[i] and right[i] are the next stations of station i, 0 for none. Return the number of close pairs.
    far = [[0] * d for _ in range(n + 1)]
    pairs = 0
    for node in range(n, 0, -1):
        if not left[node] and not right[node]:
            far[node][0] = 1  # viz: halt
            continue
        one, two = far[left[node]], far[right[node]]
        for k in range(d - 1):
            far[node][k + 1] = one[k] + two[k]
        found = 0
        for a in range(d - 1):
            for b in range(d - 1 - a):
                found += one[a] * two[b]
        pairs += found  # viz: join
    if n > 1 and (not left[1]) != (not right[1]):
        below = far[left[1] or right[1]]
        pairs += sum(below[:d])
    return pairs


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    left = [0] + data[2::2]
    right = [0] + data[3::2]
    print(leaf_pairs(n, d, left, right))


main()
