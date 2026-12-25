import sys


def main():
    words = sys.stdin.read().split()
    for i in range(int(words[0])):
        a = words[1 + 2 * i].lower()
        b = words[2 + 2 * i].lower()
        same = 0
        for x, y in zip(a, b):
            if x != y:
                break
            same += 1
        order = (a > b) - (a < b)
        print(order, same)


main()
