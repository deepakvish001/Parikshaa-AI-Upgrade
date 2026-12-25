import sys


def main():
    data = sys.stdin.read().split()
    n, T, d = int(data[0]), int(data[1]), int(data[2])
    times = list(zip(map(int, data[3::2]), map(int, data[4::2])))
    best, at = n + 1, 0
    for s in [0] + sorted(right + 1 for _, right in times):
        if s + d > T:
            break
        hit = 0
        for left, right in times:
            if left < s + d and right >= s:
                hit += 1
        if hit < best:
            best, at = hit, s
    print(best, at)


main()
