import sys


def fewest_coracles(weight, rows, limit):
    # rows[i] is 1 if person i can row. Return the number of coracles, or -1.
    rowers = sorted(w for w, r in zip(weight, rows) if r)
    others = sorted((w for w, r in zip(weight, rows) if not r), reverse=True)
    fit, j = [], 0
    for w in others:
        while j < len(rowers) and rowers[j] + w <= limit:
            fit.append(rowers[j])
            j += 1
        if not fit:
            return -1
        fit.pop()  # viz: carry
    left = fit + rowers[j:]
    low, high, pairs = 0, len(left) - 1, 0
    while low < high:
        if left[low] + left[high] <= limit:  # viz: pair
            pairs += 1
            low += 1
        high -= 1
    return len(weight) - len(others) - pairs


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    weight = [int(x) for x in data[2:2 + n]]
    rows = [int(x) for x in data[2 + n:]]
    print(fewest_coracles(weight, rows, limit))


main()
