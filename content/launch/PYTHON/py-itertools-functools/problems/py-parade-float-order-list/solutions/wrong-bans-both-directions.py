import sys


from itertools import permutations


def parade_orders(floats, banned):
    result = []
    for order in sorted(set(permutations(floats))):
        line = "".join(order)
        if all(a + b not in banned and b + a not in banned for a, b in zip(line, line[1:])):
            result.append(line)
    return result


def main():
    floats = sys.stdin.readline().strip()
    m = int(sys.stdin.readline())
    banned = {sys.stdin.readline().strip() for _ in range(m)}
    orders = parade_orders(floats, banned)
    print(len(orders))
    for line in orders:
        print(line)


main()
