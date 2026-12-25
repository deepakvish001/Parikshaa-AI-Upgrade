import sys


LIMIT = 10**18
ROWS = 130


def kth_tickets(d, ks):
    # Return a list of strings: the k-th ticket for every k in ks.
    ways = [[1] * 10]
    for r in range(1, ROWS):
        last = ways[-1]
        ways.append([min(LIMIT, sum(last[e] for e in range(10) if abs(c - e) >= d)) for c in range(10)])
    answers = []
    for k in ks:
        k = float(k)
        length = 1
        while k > sum(ways[length - 1][1:]):
            k -= sum(ways[length - 1][1:])
            length += 1
        out = []
        for r in range(length - 1, -1, -1):
            for c in range(10):
                if (not out and c == 0) or (out and abs(c - out[-1]) < d):
                    continue
                if k > float(ways[r][c]):
                    k -= float(ways[r][c])
                else:
                    out.append(c)
                    break
        answers.append("".join(map(str, out)))
    return answers


def main():
    data = sys.stdin.read().split()
    d = int(data[0])
    ks = [int(x) for x in data[2:]]
    print("\n".join(kth_tickets(d, ks)))


main()
