import sys


def main():
    tokens = sys.stdin.read().split()
    n = int(tokens[0])
    stops = tokens[2:2 + n]
    pressed = [0] * n
    for word in tokens[2 + n:]:
        k = int(word) - 1
        pressed[k] += 1
        print(k + 1, stops[k], pressed[k])


main()
