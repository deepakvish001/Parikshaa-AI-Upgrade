import sys
import numpy as np


def turn_about_pin(points, pin, stretch, degrees):
    a = np.deg2rad(degrees)
    R = np.array([[np.cos(a), -np.sin(a)], [np.sin(a), np.cos(a)]])
    # the program the office sent back
    moved = points - pin
    moved = moved + pin
    moved = moved @ R.T
    moved = moved * stretch
    return moved


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        head = np.array(data[at + 1:at + 6], dtype=np.float64)
        at += 6
        points = np.array(data[at:at + 2 * n], dtype=np.float64).reshape(n, 2)
        at += 2 * n
        pin, stretch = head[:2].copy(), head[2:4].copy()
        kept = points.copy()
        moved = turn_about_pin(points, pin, stretch, float(head[4]))
        if not (np.array_equal(points, kept) and np.array_equal(pin, head[:2]) and np.array_equal(stretch, head[2:4])):
            print("the inputs were changed")
        for x, y in np.round(moved, 6) + 0.0:
            print("%.6f %.6f" % (x, y))


main()
