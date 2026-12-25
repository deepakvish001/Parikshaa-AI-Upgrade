import sys


def strike_choices(diary, record):
    # Return how many positions of diary can be struck out.
    m, n = len(diary), len(record)
    need = [n + 1] * (m + 1)
    need[0] = 0
    k = 0
    for j in range(n):
        if k < m and record[j] == diary[k]:
            k += 1
            need[k] = j + 1
    start = [-1] * (m + 1)
    start[m] = n
    k = m - 1
    for j in range(n - 1, -1, -1):
        if k >= 0 and record[j] == diary[k]:
            start[k] = j
            k -= 1
    total = 0
    for i in range(m):
        if need[i] <= start[i + 1] and (i == 0 or diary[i] != diary[i - 1]):
            total += 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    m = data[0]
    print(strike_choices(data[2:2 + m], data[2 + m:]))


main()
