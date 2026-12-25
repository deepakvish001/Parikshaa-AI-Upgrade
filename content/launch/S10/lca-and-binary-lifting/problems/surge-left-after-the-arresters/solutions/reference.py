import sys


def surge_left(n, parent, rating, strikes):
    # rating[i] is the arrester on pole i. strikes holds (u, w). Return a list of numbers.
    levels = n.bit_length()
    up = [[0, 0] + parent[2:]]
    low = [[0] + rating[1:]]
    for k in range(1, levels):
        jump, small = up[-1], low[-1]
        up.append([jump[p] for p in jump])
        low.append([a if a < small[p] else small[p] for a, p in zip(small, jump)])
    answers = []
    for u, w in strikes:
        x = u
        while w:
            for k in range(levels - 1, -1, -1):
                if low[k][x] > w:
                    x = up[k][x]
            if not x:
                break
            w %= rating[x]  # viz: act
            x = up[0][x]
        answers.append(w)  # viz: end
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    at = n + 1 if n > 1 else 2
    rating = [0] + data[at:at + n]
    at += n
    rest = data[at:]
    strikes = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, surge_left(n, parent, rating, strikes))))


main()
