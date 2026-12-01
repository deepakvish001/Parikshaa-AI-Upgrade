import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k, t = int(data[0]), int(data[1]), int(data[2])
    r = [int(x) for x in data[3:3 + n]]
    # Average >= t is the same as total >= t * k, with no division. Up to 2 * 10^14.
    need = t * k
    total = sum(r[:k])  # the first window, hours 1..k (0-based 0..k-1)
    heavy = 1 if total >= need else 0  # viz: first
    # Slide: reading i comes in, reading i - k leaves (0-based). The last window ends at i = n - 1.
    for i in range(k, n):
        total += r[i] - r[i - k]  # viz: slide
        if total >= need:
            heavy += 1  # viz: heavy
    sys.stdout.write(f"{heavy}\n")


main()
