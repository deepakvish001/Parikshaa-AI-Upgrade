import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    c = [int(x) for x in data[2:2 + n]]
    # The window of nights 1..k is the first one. Its total starts the answer.
    total = sum(c[:k])
    best = total
    start = 1  # viz: first
    # Slide right: night i + 1 (list index i) comes in, night i - k + 1 (index i - k) goes out.
    for i in range(k, n):
        total += c[i] - c[i - k]
        s = i - k + 2  # viz: slide
        if total < best:  # strictly smaller: on a tie the earlier start stays
            best = total
            start = s  # viz: better
    sys.stdout.write(f"{best} {start}\n")


main()
