def main():
    s, q = map(int, input().split())
    stock = [0] + list(map(int, input().split()))
    for _ in range(q):
        row = list(map(int, input().split()))
        at = 1
        targets = []
        for _ in range(row[0]):
            into, k = row[at], row[at + 1]
            sheds = row[at + 2:at + 2 + k]
            qty = row[at + 2 + k]
            at += k + 3
            for f in sheds:
                stock[f] -= qty
            stock[into] += qty * k
            targets.append(into)
        print(*[stock[t] for t in targets])


main()
