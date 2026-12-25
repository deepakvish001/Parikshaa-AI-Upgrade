import sys


def one_tape(a, b):
    n, m = len(a), len(b)
    need = [[0] * (m + 1) for _ in range(n + 1)]
    need[n] = list(range(m, -1, -1))
    for i in range(n - 1, -1, -1):
        row, below, x = need[i], need[i + 1], a[i]
        row[m] = n - i
        for j in range(m - 1, -1, -1):
            if x == b[j]:
                row[j] = below[j + 1] + 1
            else:
                row[j] = (below[j] if below[j] < row[j + 1] else row[j + 1]) + 1
    tape = []
    i = j = 0
    while i < n and j < m:
        if a[i] == b[j]:
            letter = a[i]
        elif need[i + 1][j] < need[i][j + 1] or (need[i + 1][j] == need[i][j + 1] and a[i] < b[j]):
            letter = a[i]
        else:
            letter = b[j]
        tape.append(letter)  # viz: take
        if i < n and a[i] == letter:
            i += 1
            if j < m and b[j] == letter:
                j += 1
        else:
            j += 1
    return "".join(tape) + a[i:] + b[j:]


def main():
    a, b = sys.stdin.read().split()
    print(one_tape(a, b))


main()
