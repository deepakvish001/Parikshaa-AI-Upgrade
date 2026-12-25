import sys


def longest_stretch(log, m, k):
    # log is a string of '0' and '1'. Return the longest length that needs at most k visits.
    n = len(log)
    run_end = [0] * n
    for i in range(n - 1, -1, -1):
        if log[i] == "1":
            run_end[i] = run_end[i + 1] if i + 1 < n and log[i + 1] == "1" else i
    best = 0
    for start in range(n):
        visits = length = 0
        for right in range(start, n):
            if log[right] == "1":
                if length % m == 0:
                    visits += 1
                length += 1
            else:
                length = 0
            if visits > k:
                break
            best = max(best, right - start + 1)
    return best


def main():
    data = sys.stdin.read().split()
    print(longest_stretch(data[2], int(data[0]), int(data[1])))


main()
