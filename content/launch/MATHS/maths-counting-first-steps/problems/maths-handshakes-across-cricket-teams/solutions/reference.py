import sys


def handshakes(size, u):
    # size is the list of team sizes, u is the number of umpires. Return the number of handshakes.
    total = 0
    seen = 0
    for i, s in enumerate(size):
        total += s * seen  # viz: team
        seen += s
    return total + u * seen


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(handshakes(data[2:], data[1]))


main()
