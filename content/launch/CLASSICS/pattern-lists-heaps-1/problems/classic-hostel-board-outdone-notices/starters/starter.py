import sys


def drop_outdone(head, nxt, val):
    # nxt[i] is the node after node i, 0 means none. Return the first node that stays.
    # TODO: your code here
    return head


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val = [0] + [int(x) for x in data[1:n + 1]]
    nxt = [0] + list(range(2, n + 1)) + [0]
    at = drop_outdone(1, nxt, val)
    out = []
    while at and len(out) < n:
        out.append(val[at])
        at = nxt[at]
    print(*out)


main()
