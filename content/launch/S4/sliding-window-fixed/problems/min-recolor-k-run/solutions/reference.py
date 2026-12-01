import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = list(data[2].decode())
    # Count the white planks in the first window, planks 0 .. k - 1 (0-based).
    w = 0
    for i in range(k):
        if s[i] == "W":
            w += 1
    best = w  # viz: first
    # Slide: at index i, plank i comes in and plank i - k goes out. The window is now i - k + 1 .. i.
    for i in range(k, n):
        w += (s[i] == "W") - (s[i - k] == "W")  # viz: slide
        if w < best:
            best = w  # viz: better
    sys.stdout.write(f"{best}\n")


main()
