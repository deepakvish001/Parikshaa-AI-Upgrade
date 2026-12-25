import sys


def main():
    data = sys.stdin.read().split()
    want = [int(data[0]), int(data[1]), int(data[2])]
    s = data[3]
    size = sum(want)
    total = 0
    have = [0, 0, 0]
    for i, ch in enumerate(s):
        have["BSR".index(ch)] += 1
        if i >= size:
            have["BSR".index(s[i - size])] -= 1
        if have == want:
            total += 1
    print(total)


main()
