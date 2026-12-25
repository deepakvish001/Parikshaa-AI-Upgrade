import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    n, q = next(it), next(it)
    stock = {i: next(it) for i in range(1, n + 1)}
    for _ in range(q):
        k = next(it)
        lines = [(next(it), next(it)) for _ in range(k)]
        trial = dict(stock)
        taken = 0
        message = None
        for tray, qty in lines:
            if tray not in trial:
                message = f"REFUSED NO TRAY {tray}"
            elif qty <= 0:
                message = f"REFUSED BAD QTY {qty}"
            elif qty > trial[tray]:
                message = f"SHORT tray {tray} by {qty - trial[tray]}"
            if message:
                break
            trial[tray] -= qty
            taken += qty
        if message:
            print(f"{message}, back {taken}")
        else:
            stock = trial
            print(f"PACKED {taken}")
    print(*[stock[i] for i in range(1, n + 1)])


main()
