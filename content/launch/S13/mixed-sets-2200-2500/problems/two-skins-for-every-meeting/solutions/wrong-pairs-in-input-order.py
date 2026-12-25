import sys


def split_skins(n, s):
    # Return (even splits, list of n strings), or None when no book fits.
    order = sorted(range(n), key=lambda i: s[i])
    run = 0
    for k, i in enumerate(order, 1):
        run += s[i]
        if run < k * (k - 1):
            return None
    if run != n * (n - 1):
        return None
    wins = [x // 2 for x in s]
    odd = [i for i in range(n) if s[i] % 2 == 1]
    pairs = list(zip(odd[0::2], odd[1::2]))
    for low, high in pairs:
        wins[high] += 1
    book = [["0"] * n for _ in range(n)]
    left = order
    while left:
        left.sort(key=lambda i: wins[i])
        p = left.pop()  # viz: seat
        book[p][p] = "."
        take = wins[p]
        for q in left[:take]:
            book[p][q] = "2"
        for q in left[take:]:
            book[q][p] = "2"
            wins[q] -= 1
    for low, high in pairs:
        if book[low][high] == "2":
            for z in range(n):
                if book[high][z] == "2" and book[z][low] == "2":
                    book[high][z], book[z][high] = "0", "2"
                    book[z][low], book[low][z] = "0", "2"
                    break
        book[low][high] = book[high][low] = "1"
    return len(pairs), ["".join(row) for row in book]


def main():
    data = list(map(int, sys.stdin.read().split()))
    found = split_skins(data[0], data[1:])
    if found is None:
        print(-1)
    else:
        print(found[0])
        print("\n".join(found[1]))


main()
