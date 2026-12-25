import sys


def main():
    data = sys.stdin.read().split()
    s, t, g = data[0], data[1], int(data[2])
    answer = 0
    for i in range(len(s) + 1):
        for j in range(len(t) - g + 1):
            x = 0
            while x < i and x < j and s[i - 1 - x] == t[j - 1 - x]:
                x += 1
            y = 0
            while i + y < len(s) and j + g + y < len(t) and s[i + y] == t[j + g + y]:
                y += 1
            answer = max(answer, x + y)
    print(answer)


main()
