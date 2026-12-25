import sys


def parade_orders(floats, banned):
    # TODO: return the sorted list of allowed line-ups
    return []


def main():
    floats = sys.stdin.readline().strip()
    m = int(sys.stdin.readline())
    banned = {sys.stdin.readline().strip() for _ in range(m)}
    orders = parade_orders(floats, banned)
    print(len(orders))
    for line in orders:
        print(line)


main()
