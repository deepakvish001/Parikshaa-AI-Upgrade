import sys


def fewest_moves(load):
    # load[i]: letters in bag i. Return the fewest moves, or -1.
    total = sum(load)
    if total % len(load):
        return -1
    target = total // len(load)
    running = 0
    best = 0
    for i, x in enumerate(load):
        running = 0
        for j in range(i + 1):
            running += load[j] - target
        best = max(best, abs(running), x - target)  # viz: bag
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(fewest_moves([int(x) for x in data[1:1 + n]]))


main()
