import sys


def smallest_rotation(ring):
    if ring:
        return min(tuple(ring[s:] + ring[:s]) for s in range(len(ring)))
    n = len(ring)
    i, j, same = 0, 1, 0
    while i < n and j < n and same < n:
        a = ring[(i + same) % n]
        b = ring[(j + same) % n]
        if a == b:
            same += 1
            continue
        if a > b:
            i += same + 1
        else:
            j += same + 1
        if i == j:
            j += 1
        same = 0
    start = min(i, j)
    return tuple(ring[start:] + ring[:start])


def same_bangle(k, bangles):
    # k[i] is the bunch size of colour i (from 1); a bangle is a list of (colour, count). Return the answers.
    first = {}
    answer = []
    for runs in bangles:
        stack = []
        for colour, beads in runs:
            if stack and stack[-1][0] == colour:
                beads += stack.pop()[1]
            beads %= k[colour]
            if beads:
                stack.append((colour, beads))  # viz: push
        lo, hi = 0, len(stack) - 1
        while lo < hi and stack[lo][0] == stack[hi][0]:
            colour = stack[lo][0]
            beads = (stack[lo][1] + stack[hi][1]) % k[colour]
            hi -= 1
            if beads:
                stack[lo] = (colour, beads)
                break
            lo += 1
        ring = stack[lo:hi + 1]
        name = min(smallest_rotation(ring), smallest_rotation(ring[::-1]))
        answer.append(first.setdefault(name, len(answer) + 1))
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, c = data[0], data[1]
    k = [0] + data[2:2 + c]
    at = 2 + c
    bangles = []
    for _ in range(m):
        r = data[at]
        bangles.append([(data[i], data[i + 1]) for i in range(at + 1, at + 1 + 2 * r, 2)])
        at += 1 + 2 * r
    print(*same_bangle(k, bangles))


main()
