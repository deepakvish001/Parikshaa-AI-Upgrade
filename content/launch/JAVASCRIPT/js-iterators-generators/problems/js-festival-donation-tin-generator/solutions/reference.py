import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, q = data[0], data[1]
    goals = data[2:2 + m]
    gifts = [[] for _ in range(m)]
    totals = [0] * m
    full = [False] * m
    out = []
    pos = 2 + m
    for _ in range(q):
        i, x = data[pos] - 1, data[pos + 1]
        pos += 2
        if full[i]:
            out.append("closed")
            continue
        if x:
            gifts[i].append(x)
            totals[i] += x
        elif gifts[i]:
            totals[i] -= gifts[i].pop()
        if totals[i] >= goals[i]:
            full[i] = True
            out.append("full %d" % len(gifts[i]))
        else:
            out.append(str(totals[i]))
    print("\n".join(out))


main()
