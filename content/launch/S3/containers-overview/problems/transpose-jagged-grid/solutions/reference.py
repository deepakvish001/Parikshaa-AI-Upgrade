import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    r = int(data[0])
    pos = 1
    cols = []   # cols[j] collects the j-th item of every row, top to bottom
    for i in range(r):
        length = int(data[pos])
        pos += 1
        for j in range(length):
            x = int(data[pos])
            pos += 1
            if j == len(cols):
                cols.append([])   # viz: grow
            cols[j].append(x)   # viz: place
    for col in cols:
        out.append(" ".join(map(str, col)))   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
