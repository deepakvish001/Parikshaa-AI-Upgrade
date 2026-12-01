import sys


def most_common_mark(marks):
    # Return (mark, count): the mark that appears most often, and how many times.
    # On a tie, return the smallest such mark.
    # TODO: your code here
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    marks = [int(x) for x in data[1:1 + n]]
    mark, count = most_common_mark(marks)
    sys.stdout.write(str(mark) + " " + str(count) + "\n")


main()
