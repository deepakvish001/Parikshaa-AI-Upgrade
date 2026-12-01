import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    c = [int(x) for x in data[2:2 + n]]
    t = [int(x) for x in data[2 + n:2 + 2 * n]]
    # Customers in alert minutes are happy whatever Bholu does.
    base = 0
    for i in range(n):
        if t[i] == 0:
            base += c[i]
    # c[i] * t[i] is what minute i adds if the chai covers it: its customers only when it is sleepy.
    # win = rescued customers in the window of minutes i - k + 1 .. i (0-based). First window: 0 .. k - 1.
    win = 0
    for i in range(k):
        win += c[i] * t[i]
    best = win  # viz: first
    for i in range(k, n):
        # Slide by 1: minute i comes in, minute i - k goes out.
        win += c[i] * t[i] - c[i - k] * t[i - k]  # viz: slide
        if win > best:
            best = win  # viz: better
    sys.stdout.write(f"{base + best}\n")


main()
