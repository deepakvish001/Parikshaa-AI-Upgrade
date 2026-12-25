import sys


def smallest_purse(need, change):
    # Return the smallest starting amount.
    gain = sorted(((a, c) for a, c in zip(need, change) if c >= 0), key=lambda j: -j[1])
    loss = sorted(((a, c) for a, c in zip(need, change) if c < 0), key=lambda j: -(j[0] + j[1]))
    have = start = 0
    jobs = gain + loss
    for i, (a, c) in enumerate(jobs):
        start = max(start, a - have)  # viz: job
        have += c
    return start


def main():
    data = sys.stdin.read().split()
    need = [int(x) for x in data[1::2]]
    change = [int(x) for x in data[2::2]]
    print(smallest_purse(need, change))


main()
