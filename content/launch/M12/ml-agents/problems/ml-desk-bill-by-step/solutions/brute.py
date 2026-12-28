import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, tools, start, block, p_in, p_cache, p_out = data[at:at + 7]
        at += 7
        out, res, tool = data[at:at + n], data[at + n:at + 2 * n], data[at + 2 * n:at + 3 * n]
        at += 3 * n
        steps, owed = [], {}
        for k in range(n):
            read = start
            for j in range(k):
                read += out[j] + res[j]
            cached = 0
            if k > 0:
                before = read - out[k - 1] - res[k - 1]
                while cached + block <= before:
                    cached += block
            bill = (read - cached) * p_in + cached * p_cache + out[k] * p_out
            steps.append(bill)
            owed[tool[k]] = owed.get(tool[k], 0) + bill
        print(" ".join("%.6f" % (b / 1000000) for b in steps))
        print(" ".join("%.6f" % (owed.get(j, 0) / 1000000) for j in range(tools)))


main()
