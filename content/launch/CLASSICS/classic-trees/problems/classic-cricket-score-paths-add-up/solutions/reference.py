import sys


def count_paths(val, left, right, k):
    # Lists use places 1..n. Return the number of downward paths with total k.
    seen = {0: 1}
    found = 0
    stack = [(1, 0)]
    while stack:
        v, s = stack.pop()
        if v < 0:
            seen[s] -= 1
            continue
        s += val[v]
        found += seen.get(s - k, 0)  # viz: visit
        seen[s] = seen.get(s, 0) + 1
        stack.append((-v, s))
        if right[v]:
            stack.append((right[v], s))
        if left[v]:
            stack.append((left[v], s))
    return found


def main():
    data = list(map(int, sys.stdin.read().split()))
    k = data[1]
    val = [0] + data[2::3]
    left = [0] + data[3::3]
    right = [0] + data[4::3]
    print(count_paths(val, left, right, k))


main()
