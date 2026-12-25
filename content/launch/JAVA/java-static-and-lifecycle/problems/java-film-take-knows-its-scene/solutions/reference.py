import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    titles = data[2:2 + n]
    totals = [0] * n
    takes = []
    pos = 2 + n
    out = []
    for _ in range(q):
        op = data[pos]
        if op == "S":
            i = int(data[pos + 1]) - 1
            totals[i] += 1
            takes.append((i, totals[i]))
            pos += 2
        elif op == "R":
            titles[int(data[pos + 1]) - 1] = data[pos + 2]
            pos += 3
        elif op == "P":
            i, num = takes[int(data[pos + 1]) - 1]
            out.append("%s-%d/%d" % (titles[i], num, totals[i]))
            pos += 2
        else:
            a = takes[int(data[pos + 1]) - 1][0]
            b = takes[int(data[pos + 2]) - 1][0]
            out.append("yes" if a == b else "no")
            pos += 3
    print("\n".join(out))


main()
