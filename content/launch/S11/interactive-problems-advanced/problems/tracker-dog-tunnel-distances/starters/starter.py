import sys


UP = [0, 0]
STATE = [0, 0, 1]


def ask(v):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    a, b, steps = v, STATE[2], 0
    while a != b:
        if a > b:
            a = UP[a]
        else:
            b = UP[b]
        steps += 1
    return steps


def find_room(n, parent):
    # TODO: your code here
    return 1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    STATE[2] = int(data[1])
    UP.extend(int(x) for x in data[2:n + 1])
    STATE[1] = n.bit_length()
    print(find_room(n, UP[:n + 1]))


main()
