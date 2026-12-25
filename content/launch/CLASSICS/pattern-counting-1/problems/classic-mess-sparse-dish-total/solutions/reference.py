import sys


def sparse_dot(a_dish, a_value, b_dish, b_value):
    # Return the sum of a * b over all dishes. Dishes not listed are 0.
    if len(a_dish) > len(b_dish):
        a_dish, a_value, b_dish, b_value = b_dish, b_value, a_dish, a_value
    other = dict(zip(b_dish, b_value))
    total = 0
    for i, dish in enumerate(a_dish):
        value = a_value[i]
        total += value * other.get(dish, 0)  # viz: look
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    p = data[1]
    cut = 3 + 2 * p
    end = cut + 2 * data[2]
    print(sparse_dot(data[3:cut:2], data[4:cut:2], data[cut:end:2], data[cut + 1:end:2]))


main()
