import sys


def main():
    # Mistake: gives every grace mark to the median student, forgetting that the students above it
    # may then fall below it, so the median becomes someone else.
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = sorted(int(t) for t in data[2:2 + n])
    out = [str(a[n // 2] + int(data[2 + n + t])) for t in range(q)]
    print("\n".join(out))


main()
