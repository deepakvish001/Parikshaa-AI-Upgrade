import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, b = next(data), next(data)
    stock = [0] + [next(data) for _ in range(n)]
    out = []
    for _ in range(b):
        end, k = next(data), next(data)
        lines = [(next(data), next(data), next(data)) for _ in range(k)]
        left = list(stock)
        taken = {1: [], 2: []}
        good = True
        for who, item, qty in lines:
            if left[item] < qty:
                good = False
                break
            left[item] -= qty
            taken[who].append((item, qty))
        if good and end != 3:
            for who in (1, 2) if end == 1 else (1,):
                for item, qty in taken[who]:
                    stock[item] -= qty
        word = "ok" if good and end != 3 else "failed"
        out.append(f"{word} {sum(stock)}")
    out.append(" ".join(map(str, stock[1:])))
    print("\n".join(out))


main()
