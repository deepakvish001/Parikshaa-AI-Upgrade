import sys


def stretch_slopes(times, levels):
    slopes = []
    old_time, old_level = None, None
    for now, level in zip(times, levels):
        if old_time is not None:
            slopes.append((level - old_level) / (now - old_time))
        old_time, old_level = now, level
    return slopes


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        times = [float(x) for x in data[at:at + n]]
        at += n
        levels = [float(x) for x in data[at:at + n]]
        at += n
        print(" ".join("%.6f" % v for v in stretch_slopes(times, levels)))


main()
