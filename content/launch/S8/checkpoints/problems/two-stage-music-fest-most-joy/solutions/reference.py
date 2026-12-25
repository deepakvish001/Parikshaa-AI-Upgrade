import sys


def best_joy(shows, w):
    # shows is a list of (stage, start, end, joy). Return the largest total joy.
    ends = [[], []]
    top = [[0], [0]]
    acts = sorted(shows, key=lambda x: x[2])
    for i, (stage, start, end, joy) in enumerate(acts):
        mine = stage - 1
        same = top[mine][bisect.bisect_right(ends[mine], start)]
        other = top[1 - mine][bisect.bisect_right(ends[1 - mine], start - w)]
        total = joy + max(same, other)  # viz: show
        ends[mine].append(end)
        top[mine].append(max(top[mine][-1], total))
    return max(top[0][-1], top[1][-1])


def main():
    data = list(map(int, sys.stdin.read().split()))
    shows = list(zip(data[2::4], data[3::4], data[4::4], data[5::4]))
    print(best_joy(shows, data[1]))


import bisect

main()
