import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    digit = [""] + data[1:n + 1]
    rest = data[n + 1:]
    above = {}
    ends = []
    for i in range(1, n + 1):
        kids = [int(rest[2 * i - 2]), int(rest[2 * i - 1])]
        for k in kids:
            if k:
                above[k] = i
        if kids == [0, 0]:
            ends.append(i)
    total = 0
    for end in ends:
        at, word = end, ""
        while at:
            word = digit[at] + word
            at = above.get(at, 0)
        total += int(word)
    print(total % 1000000007)


main()
