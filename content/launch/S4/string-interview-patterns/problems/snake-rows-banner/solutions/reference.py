import sys


def snake(k, s):
    n = len(s)
    if k == 1 or k >= n:
        return s                  # 1 row, or a row for every character: the order does not change
    rows = [[] for _ in range(k)]  # only k < n rows here, never 10^6 empty ones
    r, step = 0, 1                # start on the top row, moving down
    for ch in s:
        rows[r].append(ch)  # viz: place
        if r == 0:
            step = 1
        elif r == k - 1:
            step = -1
        r += step
    out = []
    for row in rows:
        out.append("".join(row))  # viz: row
    return "".join(out)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    res = []
    for i in range(t):
        k, s = int(data[1 + 2 * i]), data[2 + 2 * i]
        res.append(snake(k, s))
    sys.stdout.write("\n".join(res) + "\n")


main()
