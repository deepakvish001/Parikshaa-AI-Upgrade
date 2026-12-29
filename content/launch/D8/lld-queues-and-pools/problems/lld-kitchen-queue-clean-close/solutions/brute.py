import sys


rows = sys.stdin.read().split("\n")
q, limit = map(int, rows[0].split())
orders, asleep, closed = [], [], False


def attempt(call):
    """What the call answers now, or None when it has to sleep."""
    number, kind, order = call
    if kind == "put":
        if closed:
            return "refused"
        if len(orders) == limit:
            return None
        orders.append(order)
        return "in"
    if orders:
        return orders.pop(0)
    return "none" if closed else None


for number in range(1, q + 1):
    kind, *order = rows[number].split()
    said = []
    if kind == "close":
        closed = True
        said.append(f"{number}:closed")
    else:
        asleep.insert(0, (number, kind, order and order[0]))
    changed = True
    while changed:
        changed = False
        for call in list(asleep):
            answer = attempt(call)
            if answer is not None:
                said.append(f"{call[0]}:{answer}")
                asleep.remove(call)
                changed = True
    if asleep and asleep[0][0] == number:
        asleep.append(asleep.pop(0))
    print(" ".join(said) or "-")
