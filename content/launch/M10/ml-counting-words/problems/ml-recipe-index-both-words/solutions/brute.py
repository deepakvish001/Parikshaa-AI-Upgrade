import sys


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, n_words, q = map(int, rows[at].split())
        at += 1
        book = []
        for _ in range(n):
            book.append(rows[at].split()[1:])
            at += 1
        for _ in range(q):
            parts = rows[at].split()
            at += 1
            ban, need = parts[0], parts[2:]
            order = []
            for w in need:
                size = sum(1 for page in book if w in page)
                if (size, int(w)) not in order:
                    order.append((size, int(w)))
            order.sort()
            names = [str(w) for _, w in order]
            looks = 0
            for k in range(1, len(names)):
                for page in book:
                    if all(w in page for w in names[:k]):
                        looks += 1
            found = [d for d, page in enumerate(book) if all(w in page for w in need) and ban not in page]
            print(looks, len(found), *found)


main()
