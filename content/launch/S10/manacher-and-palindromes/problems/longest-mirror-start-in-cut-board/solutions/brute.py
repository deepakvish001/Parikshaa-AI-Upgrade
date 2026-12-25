import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    q = int(data[1])
    for i in range(q):
        left, right = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        for end in range(right, left - 1, -1):
            part = s[left - 1 : end]
            if part == part[::-1]:
                print(len(part))
                break


main()
