import sys


def split_by_sign(v, pos, neg):
    for x in v:
        if x > 0:
            pos.append(x)
        elif x < 0:
            neg.append(x)


# Wrong: joins the list without checking if it is empty, so an empty list prints
# an empty line instead of EMPTY.
def line_of(w):
    return " ".join(map(str, w))


data = sys.stdin.buffer.read().split()
n = int(data[0])
v = [int(t) for t in data[1:1 + n]]
pos, neg = [], []
split_by_sign(v, pos, neg)
print(line_of(pos))
print(line_of(neg))
