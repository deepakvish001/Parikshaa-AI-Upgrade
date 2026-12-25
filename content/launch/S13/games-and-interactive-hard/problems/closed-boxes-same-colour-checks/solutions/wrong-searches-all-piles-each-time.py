import sys


hidden = ""
limit = 0
asked = 0


def ask(i, j):
    global asked
    asked += 1
    if asked > limit:
        print("Too many questions")
        sys.exit(0)
    return hidden[i - 1] == hidden[j - 1]


def majority_box(n, q):
    # Return a box of the more frequent colour, or 0. Use ask(i, j) at most q times.
    piles = [(box, 1) for box in range(1, n + 1)]
    while True:
        often = {}
        for _, size in piles:
            often[size] = often.get(size, 0) + 1
        double = [size for size in often if often[size] > 1]
        if not double:
            break
        size = min(double)
        a, b = [i for i in range(len(piles)) if piles[i][1] == size][:2]
        first, second = piles[a][0], piles[b][0]
        piles = [piles[i] for i in range(len(piles)) if i != a and i != b]
        if ask(first, second):
            piles.append((first, 2 * size))
    return max(piles, key=lambda p: p[1])[0] if piles else 0


def main():
    global hidden, limit
    data = sys.stdin.read().split()
    n, limit, hidden = int(data[0]), int(data[1]), data[2]
    print(majority_box(n, limit))


main()
