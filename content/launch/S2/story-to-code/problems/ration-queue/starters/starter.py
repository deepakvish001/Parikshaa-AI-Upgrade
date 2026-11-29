import sys


def finish_times(arrive, s):
    # Return a list with the time each person leaves the counter, in queue order.
    n = len(arrive)
    finish = [0] * n
    # TODO: your code here
    return finish


def longest_wait(arrive, finish, s):
    # Return the longest time anyone stood in the queue before being served.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = int(data[1])
    arrive = [int(x) for x in data[2:2 + n]]
    finish = finish_times(arrive, s)
    sys.stdout.write(" ".join(map(str, finish)) + "\n")
    sys.stdout.write(str(longest_wait(arrive, finish, s)) + "\n")


main()
