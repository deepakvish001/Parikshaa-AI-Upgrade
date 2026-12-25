def main():
    data = iter(open(0).read().split())
    m, n, q = int(next(data)), int(next(data)), int(next(data))
    cards = [next(data) for _ in range(m)]
    boards = [[int(next(data)) - 1 for _ in range(n)] for _ in range(2)]
    for _ in range(q):
        kind = next(data)
        b = boards[int(next(data)) - 1]
        if kind == "1":
            x, y = int(next(data)) - 1, int(next(data)) - 1
            first, second = b[x], b[y]
            b[x] = second
            b[y] = first
        elif kind == "2":
            word = next(data)
            total = 0
            for card in b:
                if cards[card] == word:
                    total += 1
            print(total)
        else:
            print(cards[b[int(next(data)) - 1]])
    for b in boards:
        print(" ".join(cards[c] for c in b))


main()
