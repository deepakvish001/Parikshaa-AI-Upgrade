import sys


def big_hoards(rows, k):
    # rows is a list of n strings of . and o. Return the number of hoards with at least k coins.
    n, m = len(rows), len(rows[0])
    coin = [ch == "o" for row in rows for ch in row]
    answer = 0
    for start in range(n * m):
        if not coin[start]:
            continue
        coin[start] = False
        stack = [start]
        size = 0
        while stack:
            v = stack.pop()
            size += 1  # viz: dig
            r, c = divmod(v, m)
            for a in range(max(0, r - 1), min(n, r + 2)):
                for b in range(max(0, c - 1), min(m, c + 2)):
                    if coin[a * m + b]:
                        coin[a * m + b] = False
                        stack.append(a * m + b)
        if size >= k:
            answer += 1
    return answer


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[2])
    print(big_hoards(data[3:3 + n], k))


main()
