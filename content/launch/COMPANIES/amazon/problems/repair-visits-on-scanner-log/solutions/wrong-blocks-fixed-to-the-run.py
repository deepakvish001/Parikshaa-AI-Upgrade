import sys


def longest_stretch(log, m, k):
    # log is a string of '0' and '1'. Return the longest length that needs at most k visits.
    n = len(log)
    run_end = [0] * n
    for i in range(n - 1, -1, -1):
        if log[i] == "1":
            run_end[i] = run_end[i + 1] if i + 1 < n and log[i + 1] == "1" else i
    left = visits = run_start = best = 0
    for right in range(n):
        if log[right] == "1":
            if right == 0 or log[right - 1] != "1":
                run_start = right
            if (right - run_start) % m == 0:
                visits += 1
        while visits > k:
            if log[left] == "1" and (left == 0 or log[left - 1] != "1" or (run_end[left] - left + 1) % m == 0):
                visits -= 1
            left += 1
        best = max(best, right - left + 1)  # viz: grow
    return best


def main():
    data = sys.stdin.read().split()
    print(longest_stretch(data[2], int(data[0]), int(data[1])))


main()
