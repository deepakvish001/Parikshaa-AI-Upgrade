import sys


def least_loss(d, t, w):
    # Return the smallest total loss with at most one boat on the side crane.
    boats = sorted(zip(t, w), key=lambda b: b[0] / b[1])
    later = sum(w)
    clock = total = 0
    best = -10**30
    for i, (need, rate) in enumerate(boats):
        clock += need
        later -= rate
        total += rate * clock
        gain = rate * clock + need * later - rate * (need + d)  # viz: boat
        if gain > best:
            best = gain  # viz: better
    return total - best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(least_loss(data[1], data[2::2], data[3::2]))


main()
