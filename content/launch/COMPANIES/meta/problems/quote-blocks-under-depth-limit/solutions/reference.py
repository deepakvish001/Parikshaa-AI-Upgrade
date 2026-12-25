import sys


def fewest_deletes(s, k):
    open_blocks = 0
    removed = 0
    for i in range(len(s)):
        c = s[i]  # viz: look
        if c == "(":
            if open_blocks < k:
                open_blocks += 1
            else:
                removed += 1
        elif c == ")":
            if open_blocks > 0:
                open_blocks -= 1
            else:
                removed += 1
    return removed + open_blocks


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    print(fewest_deletes(data[2], k))


main()
