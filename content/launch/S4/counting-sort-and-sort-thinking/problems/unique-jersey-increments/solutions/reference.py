import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = sorted(int(t) for t in data[1:1 + n])   # requested rooms, smallest first
    need = 0    # the smallest room the next student may get (every room below it is taken)
    moves = 0   # pushes so far
    for i in range(n):
        target = max(a[i], need)   # the student's own room, or the first free room above
        moves += target - a[i]
        need = target + 1   # viz: room
    print(moves)


main()
