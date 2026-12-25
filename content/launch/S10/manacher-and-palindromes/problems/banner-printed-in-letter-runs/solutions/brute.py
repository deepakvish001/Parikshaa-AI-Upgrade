import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    text = "".join(data[1 + 2 * i] * int(data[2 + 2 * i]) for i in range(m))
    total = 0
    longest = 0
    for left in range(len(text)):
        for right in range(left + 1, len(text) + 1):
            part = text[left:right]
            if part == part[::-1]:
                total += 1
                longest = max(longest, len(part))
    print(total, longest)


main()
