import sys


def ride_one(w, k, lr, keep, steps):
    path = [float(w)]
    speed = 0.0
    for _ in range(steps):
        slope = k * path[-1]
        speed = keep * speed + slope
        path.append(path[-1] - lr * speed)
    return path


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        d, steps, lr, keep = lines[at].split()
        start = [float(x) for x in lines[at + 1].split()]
        steep = [float(x) for x in lines[at + 2].split()]
        at += 3
        columns = [ride_one(w, k, float(lr), float(keep), int(steps)) for w, k in zip(start, steep)]
        for j in range(int(steps) + 1):
            print(" ".join("%.6f" % c[j] for c in columns))


main()
