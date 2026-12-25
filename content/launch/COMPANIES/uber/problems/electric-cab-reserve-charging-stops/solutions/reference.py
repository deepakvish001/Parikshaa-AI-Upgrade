import sys


def run_shift(B, R, d):
    # Return (charging stops, rides done, charge left).
    charge, stops, done = B, 0, 0
    for i, x in enumerate(d):
        if x + R > B:
            continue  # viz: skip
        if charge - x < R:
            stops, charge = stops + 1, B  # viz: fill
        charge, done = charge - x, done + 1  # viz: ride
    return stops, done, charge


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, B, R = data[:3]
    print(*run_shift(B, R, data[3:]))


main()
