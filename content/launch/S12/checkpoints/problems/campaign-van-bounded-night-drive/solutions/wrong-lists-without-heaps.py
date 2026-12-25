import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    days = [(d[1], d[2], 0, 0)] + [tuple(d[i:i + 4]) for i in range(3, len(d), 4)]
    left, right = [], []
    shift_left = shift_right = best = 0
    for place, weight, lo, hi in days:
        shift_left += lo
        shift_right += hi
        for side in (1, -1):
            rest, moved = weight, 0
            while rest:
                source = left if side == 1 else right
                if not source:
                    break
                key, have = max(source) if side == 1 else min(source)
                top = key + (shift_left if side == 1 else shift_right)
                if side * (top - place) <= 0:
                    break
                take = min(rest, have)
                source.remove((key, have))
                if take < have:
                    source.append((key, have - take))
                if side == 1:
                    right.append((top - shift_right, take))
                else:
                    left.append((top - shift_left, take))
                best += take * side * (top - place)
                moved += take
                rest -= take
            here_left, here_right = place - shift_left, place - shift_right
            if side == 1:
                if moved:
                    left.append((here_left, moved))
                if rest:
                    right.append((here_right, rest))
            else:
                if moved:
                    right.append((here_right, moved))
                if rest:
                    left.append((here_left, rest))
    print(best)


main()
