import sys


def fewest_photo_days(stays):
    # Sort by the last day; on the same last day, the later first day (shorter stay) first.
    order = sorted(stays, key=lambda s: (s[1], -s[0]))
    p1 = p2 = -1  # the two latest photo days chosen so far, p1 < p2
    days = 0
    for a, b in order:
        if a <= p1:
            have = 2  # viz: skip
        elif a <= p2:
            # Only p2 is inside: add the last day b.
            p1, p2 = p2, b
            days += 1  # viz: one
        else:
            # No photo day inside: add the last two days b - 1 and b.
            p1, p2 = b - 1, b
            days += 2  # viz: two
    return days


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    stays = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    print(fewest_photo_days(stays))


main()
