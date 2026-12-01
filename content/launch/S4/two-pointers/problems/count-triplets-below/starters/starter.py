import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    t = [int(v) for v in data[2:2 + n]]   # t[0..n-1], the time of each question
    count = 0
    # TODO: count the sets of 3 different questions whose total time is less than x
    sys.stdout.write(str(count) + "\n")


main()
