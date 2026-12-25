import sys


def least_movement(low, high):
    # low[i], high[i] is the allowed range of aircraft i, in order.
    bottom, top = low[0], high[0]
    power = 0
    for i in range(len(low)):
        l, r = low[i], high[i]
        if l > top:
            power += l - top
            bottom = top = l
        elif r < bottom:
            power += bottom - r
            bottom = top = r
        else:
            bottom, top = max(bottom, l), min(top, r)  # viz: cut
        seen = power  # viz: air
    return power


def main():
    data = sys.stdin.read().split()
    low = [int(x) for x in data[1::2]]
    high = [int(x) for x in data[2::2]]
    print(least_movement(low, high))


main()
