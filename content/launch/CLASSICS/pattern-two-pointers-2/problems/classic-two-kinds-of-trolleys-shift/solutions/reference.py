import sys


def can_shift(before, after):
    n = len(before)
    i = j = 0
    while True:
        while i < n and before[i] == "_":
            i += 1
        while j < n and after[j] == "_":
            j += 1
        if i == n or j == n:
            return i == n and j == n
        kind = before[i]
        if kind != after[j] or (kind == "L" and i < j) or (kind == "R" and i > j):
            return False
        i, j = i + 1, j + 1  # viz: match


def main():
    data = sys.stdin.read().split()
    for k in range(int(data[0])):
        print("YES" if can_shift(data[2 * k + 1], data[2 * k + 2]) else "NO")


main()
