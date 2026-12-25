import sys


def most_boxes(d, w):
    # Return the largest number of boxes.
    n = len(w)
    left = [0]
    for x in w:
        left.append(left[-1] + x)
    right = [0]
    for x in reversed(w):
        right.append(right[-1] + x)
    best = 0
    j = 0
    for i in range(n + 1):
        while j < n and right[j + 1] <= left[i] + d:
            j += 1
        take = min(j, n - i)
        if right[take] >= left[i] - d:  # viz: meena
            best = max(best, i + take)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(most_boxes(data[1], data[2:]))


main()
