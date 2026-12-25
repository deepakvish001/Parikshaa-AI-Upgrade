import sys


def finish_minute(w, r, t, d):
    # Hot water for w minutes, none for r minutes, repeating from minute 0. Return when the bath ends, or -1.
    if d > w:
        return -1
    passed = t % (w + r)  # viz: place
    if passed + d <= w:
        return t + d
    return t - passed + w + r + d


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(finish_minute(*data[1 + 4 * i : 5 + 4 * i]))


main()
