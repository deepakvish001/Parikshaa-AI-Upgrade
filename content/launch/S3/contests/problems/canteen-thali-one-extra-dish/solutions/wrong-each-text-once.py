import sys


def extra_dish_pairs(n, k, slips):
    # slips holds n strings of length k. Return the number of pairs.
    count = {}
    for slip in slips:
        count[slip] = count.get(slip, 0) + 1
    total = 0
    for slip in slips:
        for i in range(k):
            if slip[i] != ".":
                smaller = slip[:i] + "." + slip[i + 1:]
                total += 1 if smaller in count else 0  # viz: look
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(extra_dish_pairs(n, k, data[2:2 + n]))


main()
