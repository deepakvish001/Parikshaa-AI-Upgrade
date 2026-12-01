import sys


# Ignores the yellow and blue dots, so it pairs dots that a Y or a B keeps apart.
def remove_pairs(s, a, b):
    # One left-to-right pass with a stack: whenever the top is a and the next dot is b, the pair
    # "ab" is removed. Returns the dots that are left and the number of pairs removed.
    stack = []
    removed = 0
    for c in s:
        if c not in "RG":
            continue  # skips the other colours, as if they were not there
        if stack and stack[-1] == a and c == b:
            stack.pop()
            removed += 1
        else:
            stack.append(c)
    return stack, removed


def best_points(s, x, y):
    # Remove the pair that pays more first, then the other pair from what is left.
    if x >= y:
        rest, k1 = remove_pairs(s, "R", "G")
        _, k2 = remove_pairs(rest, "G", "R")
        total = k1 * x + k2 * y
    else:
        rest, k1 = remove_pairs(s, "G", "R")
        _, k2 = remove_pairs(rest, "R", "G")
        total = k1 * y + k2 * x
    return total


def main():
    data = sys.stdin.read().split()
    x, y = int(data[0]), int(data[1])
    s = data[2]
    print(best_points(s, x, y))


main()
