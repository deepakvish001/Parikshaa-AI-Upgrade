import sys
import math


def compare_rates(orders_a, shown_a, orders_b, shown_b):
    people = shown_a + shown_b
    yes = orders_a + orders_b
    no = people - yes
    if yes == 0 or no == 0:
        return 0.0, 1.0
    gap = orders_b * shown_a - orders_a * shown_b
    square = gap * gap * people / (yes * no * shown_a * shown_b)
    z = math.sqrt(square)
    left = 0.5 * (1 + math.erf(-z / math.sqrt(2)))
    return (z if gap >= 0 else -z), 2 * left


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for i in range(data[0]):
        z, p = compare_rates(*data[1 + 4 * i:5 + 4 * i])
        print("%.9f %.9f" % (z, p))


main()
