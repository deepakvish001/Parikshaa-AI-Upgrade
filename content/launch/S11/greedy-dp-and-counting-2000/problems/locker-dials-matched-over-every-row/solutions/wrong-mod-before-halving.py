import sys


def total_turns(a):
    n = len(a)
    low, high = min(a), max(a)
    lengths = n * (n + 1) * (n + 2) // 6
    far = 0
    for t in range(low, high):
        seen = [0] * (2 * n + 1)
        at = n
        seen[at] = 1
        below = above = dist = 0
        for x in a:
            here = seen[at]
            if x > t:
                dist += below + here - above
                below += here
                at += 1
                above -= seen[at]
            else:
                dist += above + here - below
                above += here
                at -= 1
                below -= seen[at]
            seen[at] += 1
            far += dist  # viz: walk
    return ((high - low) * lengths % 1000000007 - far % 1000000007) % 1000000007 // 2


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(total_turns(data[1:1 + data[0]]))


main()
