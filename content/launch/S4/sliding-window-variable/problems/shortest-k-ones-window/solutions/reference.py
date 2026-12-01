import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    s = data[2]
    ones = 0  # lit lamps (1s) in the window s[l..r]
    l = 0
    best_len = n + 1  # n + 1 means "no stretch found yet"
    best_l = 0
    for r in range(n):
        if s[r] == "1":
            ones += 1
        while ones > k:  # 1 lit lamp too many: drop lamps from the left
            if s[l] == "1":
                ones -= 1
            l += 1
        while l <= r and s[l] == "0":  # a shortest stretch never starts with an unlit lamp
            l += 1
        if ones == k and s[r] == "1":
            length = r - l + 1  # viz: cand
            if length < best_len or (length == best_len and s[l:r + 1] < s[best_l:best_l + best_len]):
                best_len = length
                best_l = l  # viz: better
    if best_len > n:
        sys.stdout.write("NONE\n")
    else:
        sys.stdout.write(s[best_l:best_l + best_len] + "\n")


main()
