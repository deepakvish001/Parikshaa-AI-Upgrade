import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    need = [0] + [int(x) for x in data[2:2 + m]]
    book = [int(x) for x in data[2 + m:]]
    where = [[] for _ in range(m + 1)]
    on_cart = [True] * n
    for i, s in enumerate(book):
        where[s].append(i)
        if len(where[s]) == need[s]:
            # lifts the set even when other books lie between its books
            for j in where[s]:
                on_cart[j] = False
            where[s] = []
    left = [book[i] for i in range(n) if on_cart[i]]
    print(len(left))
    if left:
        print(*left)


main()
