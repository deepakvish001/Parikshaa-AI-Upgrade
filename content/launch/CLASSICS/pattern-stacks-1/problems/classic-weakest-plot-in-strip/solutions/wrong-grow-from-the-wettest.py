import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    row = [int(x) for x in data[1:n + 1]]
    left = right = row.index(max(row))
    low = row[left]
    score = [low]
    while len(score) < n:
        a = row[left - 1] if left > 0 else -1
        b = row[right + 1] if right < n - 1 else -1
        if a >= b:
            left -= 1
            low = min(low, a)
        else:
            right += 1
            low = min(low, b)
        score.append(low)
    print(*score)


main()
