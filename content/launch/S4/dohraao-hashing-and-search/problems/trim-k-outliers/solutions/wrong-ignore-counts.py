import sys


def main():
    data = sys.stdin.buffer.read().split()
    g, k = int(data[0]), int(data[1])
    # Mistake: treats every line as 1 reading, so it removes k lines instead of k readings
    v = sorted(int(data[2 + 2 * t]) for t in range(g))
    keep = max(1, g - k)
    print(min(v[i + keep - 1] - v[i] for i in range(g - keep + 1)))


main()
