import sys


def least_effort(k, h):
    effort = [0] * len(h)
    for i in range(1, len(h)):
        effort[i] = min(effort[j] + abs(h[i] - h[j]) for j in range(max(0, i - k), i))  # viz: camp
    return effort[-1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(least_effort(data[1], data[2:]))


main()
