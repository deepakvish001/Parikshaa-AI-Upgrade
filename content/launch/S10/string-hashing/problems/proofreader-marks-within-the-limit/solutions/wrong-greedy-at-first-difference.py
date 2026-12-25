import sys


def main():
    data = sys.stdin.read().split()
    k, s, t = int(data[0]), data[1], data[2]
    n, m = len(s), len(t)

    def run(i, j):
        got = 0
        while i + got < n and j + got < m and s[i + got] == t[j + got] and got < 20:
            got += 1
        return got

    i = j = used = 0
    while i < n and j < m and used <= k:
        if s[i] == t[j]:
            i, j = i + 1, j + 1
            continue
        moves = [(run(i + 1, j + 1), 1, 1), (run(i + 1, j), 1, 0), (run(i, j + 1), 0, 1)]
        if i + 1 < n and j + 1 < m and s[i] == t[j + 1] and s[i + 1] == t[j]:
            moves.insert(0, (run(i + 2, j + 2) + 1, 2, 2))
        _, a, b = max(moves, key=lambda move: move[0])
        i, j, used = i + a, j + b, used + 1
    used += (n - i) + (m - j)
    print(used if used <= k else -1)
    return
    before, last = [], []
    for i in range(n + 1):
        row = [0] * (m + 1)
        for j in range(m + 1):
            if i == 0 or j == 0:
                row[j] = i + j
                continue
            best = last[j - 1] + (s[i - 1] != t[j - 1])
            best = min(best, last[j] + 1, row[j - 1] + 1)
            if i > 1 and j > 1 and s[i - 1] == t[j - 2] and s[i - 2] == t[j - 1]:
                best = min(best, before[j - 2] + 1)
            row[j] = best
        before, last = last, row
    print(last[m] if last[m] <= k else -1)


main()
