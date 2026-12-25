import sys


def main():
    data = sys.stdin.read().split()
    n, q, board = int(data[0]), int(data[1]), int(data[2])
    marks = [int(v) for v in data[3:3 + n]]
    pos = 3 + n
    cuts = []
    for _ in range(q):
        op = data[pos]
        pos += 1
        if op == "M":
            cuts.append(board)
            continue
        v = int(data[pos])
        pos += 1
        if op == "B":
            board = v
        else:
            c = cuts[v - 1]
            print(sum(1 for m in marks if m > c))


main()
