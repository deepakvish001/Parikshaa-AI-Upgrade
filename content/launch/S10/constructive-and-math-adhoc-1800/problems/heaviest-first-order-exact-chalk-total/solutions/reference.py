import sys


def heaviest_order(n, total):
    # Return the list of stones in order, or [-1].
    if total < n or total > n * (n + 1) // 2:
        return [-1]
    need = total - n
    lo = 1
    hi = n
    order = []
    for left in range(n, 1, -1):
        run = lo - 1
        most = (left - 1) * run + (left - 1) * (left - 2) // 2
        extra = need - most
        if extra <= 0:
            order.append(hi)  # viz: heavy
            hi -= 1
            need -= run
        elif extra < left - 1:
            pick = hi - extra
            order.append(pick)  # viz: middle
            for stone in range(lo, hi + 1):
                if stone != pick:
                    order.append(stone)  # viz: rest
            return order
        else:
            order.append(lo)  # viz: light
            lo += 1
            need -= run + 1
    order.append(lo)
    return order


def main():
    data = sys.stdin.read().split()
    print(*heaviest_order(int(data[0]), int(data[1])))


main()
