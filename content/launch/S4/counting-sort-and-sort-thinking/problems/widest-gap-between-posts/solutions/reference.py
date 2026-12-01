import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = sorted(int(x) for x in data[1:1 + n])
    # After sorting, neighbouring posts are p[i - 1] and p[i]. With 1 post there is no gap: 0.
    best = 0
    for i in range(1, n):
        gap = p[i] - p[i - 1]  # viz: gap
        if gap > best:
            best = gap  # viz: better
    sys.stdout.write(f"{best}\n")


main()
