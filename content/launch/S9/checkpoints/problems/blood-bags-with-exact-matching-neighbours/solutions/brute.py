import sys


def main():
    data = sys.stdin.read().split()
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    left = [int(x) for x in data[3:3 + k]]
    row = []

    def go(matches):
        if matches > m or matches + (n - len(row)) < m:
            return False
        if len(row) == n:
            return True
        for g in range(k):
            if left[g]:
                same = 1 if row and row[-1] == g + 1 else 0
                left[g] -= 1
                row.append(g + 1)
                if go(matches + same):
                    return True
                row.pop()
                left[g] += 1
        return False

    print(*row) if go(0) else print(-1)


main()
