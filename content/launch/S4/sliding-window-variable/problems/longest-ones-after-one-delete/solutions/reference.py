import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()
    # The window s[left..right] holds at most 1 missed day ('0').
    # Striking out 1 day of the window leaves right - left practice days in a row.
    best = 0
    zeros = 0
    left = 0
    for right in range(n):
        if s[right] == "0":
            zeros += 1
        while zeros > 1:
            if s[left] == "0":
                zeros -= 1   # viz: drop
            left += 1
        best = max(best, right - left)   # viz: grow
    print(best)


main()
