import sys


def lone_total(dish):
    # dish[i] is the dish in box i. Return the sum of the lone counts of all blocks.
    n = len(dish)
    since = {}
    odd = {}
    for i, d in enumerate(dish, 1):
        if d in since:  # viz: box
            odd[d] = odd.get(d, 0) + i - since.pop(d)
        else:
            since[d] = i
    for d, i in since.items():
        odd[d] = odd.get(d, 0) + n + 1 - i
    return sum(k * (n + 1 - k) for k in odd.values())


def main():
    data = sys.stdin.read().split()
    print(lone_total([int(x) for x in data[1:]]))


main()
