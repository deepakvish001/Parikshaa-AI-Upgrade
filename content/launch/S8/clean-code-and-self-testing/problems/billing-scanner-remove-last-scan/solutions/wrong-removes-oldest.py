import sys


def bill_summary(ops, codes, prices):
    # ops[i] is "+" or "-"; prices[i] is 0 for "-". Return (amount, items, wrong removals).
    stacks = {}
    amount = items = wrong = 0
    for op, code, price in zip(ops, codes, prices):
        if op == "+":
            stacks.setdefault(code, []).append(price)
            amount += price  # viz: scan
            items += 1
            continue
        if not stacks.get(code):
            wrong += 1  # viz: bad
            continue
        gone = stacks[code].pop(0)
        amount -= gone  # viz: back
        items -= 1
    return amount, items, wrong


def main():
    data = sys.stdin.read().split()
    ops, codes, prices = [], [], []
    i = 1
    for _ in range(int(data[0])):
        ops.append(data[i])
        codes.append(int(data[i + 1]))
        if data[i] == "+":
            prices.append(int(data[i + 2]))
            i += 3
        else:
            prices.append(0)
            i += 2
    print(*bill_summary(ops, codes, prices))


main()
