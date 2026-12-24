import sys


def next_houses(n, left, right):
    # Return a list: the next house after house 1, house 2, ..., house n.
    after = [0] * (n + 1)
    stack = [1]
    previous = 0
    while stack:
        house = stack.pop()
        after[previous] = house  # viz: link
        previous = house
        if left[house]:
            stack.append(left[house])
        if right[house]:
            stack.append(right[house])
    return after[1:]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    left = [0] + data[1::2]
    right = [0] + data[2::2]
    print(*next_houses(n, left, right))


main()
