import sys


def split_by_sign(v, pos, neg):
    # Add each value of v to the end of pos (> 0) or neg (< 0). A 0 is a draw: it goes in neither.
    for i in range(len(v)):
        x = v[i]
        if x > 0:
            pos.append(x)  # viz: win
        elif x < 0:
            neg.append(x)  # viz: loss
        else:
            continue  # viz: draw


def line_of(w):
    # The text of one output line: the values with single spaces, or EMPTY.
    if len(w) == 0:
        return "EMPTY"
    return " ".join(map(str, w))


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(t) for t in data[1:1 + n]]
    pos = []
    neg = []
    split_by_sign(v, pos, neg)
    sys.stdout.write(line_of(pos) + "\n" + line_of(neg) + "\n")


main()
