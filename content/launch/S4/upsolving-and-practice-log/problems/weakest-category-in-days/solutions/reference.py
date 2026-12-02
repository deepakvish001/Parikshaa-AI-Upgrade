import sys

NAMES = ["misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"]


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    names = NAMES
    # pre[i][k] = how many of the entries 1..i have category k + 1; pre[0] is all zeros
    pre = [[0] * 6]
    cnts = [0] * 6   # the counts of the current question
    for i in range(1, n + 1):
        c = int(data[1 + i])
        row = pre[i - 1][:]
        row[c - 1] += 1
        pre.append(row)   # viz: entry
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        cnts = [pre[r][k] - pre[l - 1][k] for k in range(6)]
        best = 0
        for k in range(1, 6):
            if cnts[k] > cnts[best]:   # strict: a tie keeps the smaller category
                best = k
        out.append(names[best] + " " + str(cnts[best]))   # viz: query
    sys.stdout.write("\n".join(out) + "\n")


main()
