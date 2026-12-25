import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(v) for v in data[2 : 2 + n]]
    p = [-1] + [int(v) - 1 for v in data[2 + n :]]
    best = None
    for roles in product(range(3), repeat=n):
        rounds, total, taken, fine = 0, 0, set(), True
        for v, role in enumerate(roles):
            if role == 0:
                continue
            total += a[v]
            if role == 1:
                rounds += 1
                continue
            up = p[v]
            if up < 0 or roles[up] == 0 or up in taken:
                fine = False
                break
            taken.add(up)
        if fine and rounds == k and (best is None or total > best):
            best = total
    print(best)


from itertools import product

main()
