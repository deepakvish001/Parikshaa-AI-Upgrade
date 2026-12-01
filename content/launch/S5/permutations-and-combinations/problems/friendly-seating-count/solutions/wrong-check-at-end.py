import sys

sys.setrecursionlimit(10000)


# Slow: builds every one of the n! seatings and checks the neighbours only when the row
# is full. Correct, but for n = 11 that is 39,916,800 full rows, however few are friendly.
def count_seatings(h, d, used, row):
    n = len(h)
    if len(row) == n:
        for j in range(n - 1):
            if abs(h[row[j]] - h[row[j + 1]]) > d:
                return 0
        return 1
    total = 0
    for i in range(n):
        if not used[i]:
            used[i] = True
            row.append(i)
            total += count_seatings(h, d, used, row)
            row.pop()
            used[i] = False
    return total


data = sys.stdin.buffer.read().split()
n, d = int(data[0]), int(data[1])
h = [int(x) for x in data[2:2 + n]]
print(count_seatings(h, d, [False] * n, []))
