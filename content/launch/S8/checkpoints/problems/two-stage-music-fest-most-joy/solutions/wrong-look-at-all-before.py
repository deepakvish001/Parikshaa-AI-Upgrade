import sys


def best_joy(shows, w):
    # shows is a list of (stage, start, end, joy). Return the largest total joy.
    done = []
    for stage, start, end, joy in sorted(shows, key=lambda x: x[2]):
        best = 0
        for other_stage, other_end, value in done:
            if other_end + (0 if other_stage == stage else w) <= start and value > best:
                best = value
        done.append((stage, end, best + joy))
    return max(value for _, _, value in done)


def main():
    data = list(map(int, sys.stdin.read().split()))
    shows = list(zip(data[2::4], data[3::4], data[4::4], data[5::4]))
    print(best_joy(shows, data[1]))


import bisect

main()
