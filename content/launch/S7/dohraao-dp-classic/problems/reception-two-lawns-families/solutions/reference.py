import sys


def seat_guests(A, B, s):
    far = 10**9
    fam = [[far] * (B + 1) for _ in range(A + 1)]
    fam[0][0] = 0
    for x in s:
        for a in range(A, -1, -1):
            row = fam[a]
            if a >= x:
                prev = fam[a - x]
            for b in range(B, -1, -1):
                if a >= x and prev[b] + 1 < row[b]:
                    row[b] = prev[b] + 1
                if b >= x and row[b - x] + 1 < row[b]:
                    row[b] = row[b - x] + 1
        people, count = max((a + b, -fam[a][b]) for a in range(A + 1) for b in range(B + 1) if fam[a][b] < far)  # viz: family
    return people, -count


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, A, B = data[:3]
    print(*seat_guests(A, B, data[3:]))


main()
