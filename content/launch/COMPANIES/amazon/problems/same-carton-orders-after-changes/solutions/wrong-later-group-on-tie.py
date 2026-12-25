import sys


def packing_summary(orders):
    # orders[i] is a list of (item, qty). Return (cartons, biggest, first_order).
    count, first = {}, {}
    for number, lines in enumerate(orders, 1):
        total = {}
        for item, qty in lines:
            total[item] = total.get(item, 0) + qty
        key = " ".join(f"{item}x{total[item]}" for item in sorted(total) if total[item] > 0)
        if key:
            first.setdefault(key, number)
            count[key] = count.get(key, 0) + 1  # viz: pack
    biggest, start = 0, 0
    for key in count:
        if count[key] >= biggest:
            biggest, start = count[key], first[key]
    return len(count), biggest, start


def main():
    data = iter(map(int, sys.stdin.read().split()))
    orders = []
    for _ in range(next(data)):
        s = next(data)
        orders.append([(next(data), next(data)) for _ in range(s)])
    print(*packing_summary(orders))


main()
