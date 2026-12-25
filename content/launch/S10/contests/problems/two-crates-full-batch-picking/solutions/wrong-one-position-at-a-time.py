import sys


def winning_moves(n, k, a, b):
    # a[i], b[i] are the crates of shelf i + 1. Return (count, shelf, m), or (0, 0, 0).
    shelves = []
    total = 0
    for i in range(n):
        big, small = max(a[i], b[i]), min(a[i], b[i])
        chain = []
        while small:
            chain.append(big // small)
            big, small = small, big % small
        value = 0
        base = 0
        for j in range(len(chain) - 1, -1, -1):
            q = chain[j]
            base = value
            line = [base]
            for step in range(1, q + 1):
                seen = set(line[max(0, step - k):step])
                x = 0
                while x in seen:
                    x += 1
                line.append(x)
            value = line[q]
        shelves.append((value, base, chain[0]))
        total ^= value
    count, shelf, move = 0, 0, 0
    if total:
        for i in range(n):
            value, base, q = shelves[i]
            want = value ^ total
            if want > k:
                continue
            place = 0 if want == base else (want + 1 if want < base else want)
            if place >= q:
                continue
            j = q - 1 - (q - 1 - place) % (k + 1)
            if q - j > k:
                continue
            if count == 0:
                shelf, move = i + 1, q - j
            count += 1
    return count, shelf, move


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    a = data[2:2 + 2 * n:2]
    b = data[3:3 + 2 * n:2]
    print(*winning_moves(n, k, a, b))


main()
