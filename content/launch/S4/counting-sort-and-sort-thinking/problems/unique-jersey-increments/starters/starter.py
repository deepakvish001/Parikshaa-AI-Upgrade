import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]   # requested rooms
    moves = 0
    # TODO: the fewest pushes so that no 2 students share a room
    print(moves)


main()
