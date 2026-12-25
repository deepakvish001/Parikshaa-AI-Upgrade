import sys


def main():
    data = sys.stdin.read().split()
    row = []
    for i in range(int(data[0])):
        t, v = int(data[2 * i + 1]), int(data[2 * i + 2])
        if t == 1:
            row.append((v, i))
        elif t == 2:
            best = -1
            for p in range(len(row)):
                if row[p][0] == v and (best < 0 or row[p][1] > row[best][1]):
                    best = p
            if best >= 0:
                row[best] = row[-1]
                row.pop()
        else:
            print(row[v][0])


main()
