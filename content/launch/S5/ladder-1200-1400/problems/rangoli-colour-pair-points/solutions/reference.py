import sys


def remove_pairs(s, a, b):
    # One left-to-right pass with a stack: whenever the top is a and the next dot is b, the pair
    # "ab" is removed. Returns the dots that are left and the number of pairs removed.
    stack = []
    removed = 0
    for c in s:
        if stack and stack[-1] == a and c == b:
            stack.pop()
            removed += 1  # viz: match
        else:
            stack.append(c)
    return stack, removed


def best_points(s, x, y):
    # Remove the pair that pays more first, then the other pair from what is left.
    if x >= y:
        rest, k1 = remove_pairs(s, "R", "G")
        _, k2 = remove_pairs(rest, "G", "R")
        total = k1 * x + k2 * y  # viz: total
    else:
        rest, k1 = remove_pairs(s, "G", "R")
        _, k2 = remove_pairs(rest, "R", "G")
        total = k1 * y + k2 * x  # viz: total
    return total


def main():
    data = sys.stdin.read().split()
    x, y = int(data[0]), int(data[1])
    s = data[2]
    print(best_points(s, x, y))


main()
