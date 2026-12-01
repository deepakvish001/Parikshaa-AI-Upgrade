import sys


def split_by_sign(v, pos, neg):
    # Add each value of v to the end of pos (> 0) or neg (< 0). A 0 goes in neither.
    # TODO: your code here
    pass


def line_of(w):
    # Return the text of one output line: the values with single spaces, or EMPTY.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(t) for t in data[1:1 + n]]
    pos = []
    neg = []
    split_by_sign(v, pos, neg)
    sys.stdout.write(line_of(pos) + "\n" + line_of(neg) + "\n")


main()
