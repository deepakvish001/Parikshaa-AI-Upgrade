import sys


def cheapest_night(times, d, w):
    # times: list of "HH:MM" strings. Return the smallest bill.
    starts = []
    for text in times:
        starts.append((int(text[:2]) + 6) % 24 * 60 + int(text[3:]))  # viz: turn
    starts = starts
    bill = w + d
    for i in range(1, len(starts)):
        step = starts[i] - starts[i - 1]
        bill += min(step, d) + min(max(step - d, 0), w)  # viz: gap
    return bill


def main():
    data = sys.stdin.read().split()
    d, w = int(data[1]), int(data[2])
    print(cheapest_night(data[3:], d, w))


main()
