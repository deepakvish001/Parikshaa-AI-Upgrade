import sys


def longest_zigzag(n, left, right):
    # left[i] and right[i] are the junctions below i, 0 for none. Return the number of steps.
    came = [0] * (n + 1)
    run = [0] * (n + 1)
    order = [1]
    best = 0
    for node in order:
        for side, child in ((1, left[node]), (2, right[node])):
            if child:
                came[child] = side
                run[child] = 1 if came[node] == side else run[node] + 1  # viz: step
                best = max(best, run[child])
                order.append(child)
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    print(longest_zigzag(n, left, right))


main()
