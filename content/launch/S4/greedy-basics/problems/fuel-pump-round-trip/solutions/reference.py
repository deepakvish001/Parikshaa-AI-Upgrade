import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = [int(x) for x in data[1:1 + n]]
    c = [int(x) for x in data[1 + n:1 + 2 * n]]
    # Pumps are 1-based: pump i gives g[i - 1] litres, the road to the next pump uses c[i - 1].
    start = 1  # the earliest start that has not failed yet
    tank = 0  # fuel left on arrival at the next pump, counted from start
    total = 0  # fuel given minus fuel used over the whole circle
    for i in range(1, n + 1):
        d = g[i - 1] - c[i - 1]
        total += d
        tank += d  # viz: drive
        if tank < 0:
            # The road after pump i cannot be driven from start, nor from any pump between start and i.
            start = i + 1
            tank = 0  # viz: reset
    sys.stdout.write(f"{start if total >= 0 else -1}\n")


main()
