import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    b = [int(x) for x in data[1:1 + n]]
    cnt = {}   # change -> how many neighbour pairs have it
    for i in range(n - 1):
        d = b[i + 1] - b[i]
        cnt[d] = cnt.get(d, 0) + 1   # viz: diff
    best, best_cnt = 0, 0
    for d, c in cnt.items():
        if c > best_cnt or (c == best_cnt and d < best):
            best, best_cnt = d, c   # viz: best
    print(best, best_cnt)


main()
