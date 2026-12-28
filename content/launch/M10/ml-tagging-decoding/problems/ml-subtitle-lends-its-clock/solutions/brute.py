import sys


def lend_clock(script, heard, start, end, total):
    m, n = len(script), len(heard)
    known = {}

    def cost(i, j):
        if i == 0 or j == 0:
            return i + j
        if (i, j) not in known:
            differ = 0 if script[i - 1] == heard[j - 1] else 1
            known[i, j] = min(cost(i - 1, j - 1) + differ, cost(i - 1, j) + 1, cost(i, j - 1) + 1)
        return known[i, j]

    partner = {}
    i, j = m, n
    while i > 0 or j > 0:
        if i > 0 and j > 0 and cost(i, j) == cost(i - 1, j - 1) + (script[i - 1] != heard[j - 1]):
            partner[i - 1] = j - 1
            i, j = i - 1, j - 1
        elif i > 0 and cost(i, j) == cost(i - 1, j) + 1:
            i -= 1
        else:
            j -= 1
    begin, stop = [], []
    for w in range(m):
        if w in partner:
            begin.append(start[partner[w]])
            stop.append(end[partner[w]])
            continue
        a = w
        while a >= 0 and a not in partner:
            a -= 1
        b = w
        while b < m and b not in partner:
            b += 1
        low = end[partner[a]] if a >= 0 else 0.0
        high = start[partner[b]] if b < m else total
        k = b - a - 1
        begin.append(low + (high - low) * (w - a - 1) / k)
        stop.append(low + (high - low) * (w - a) / k)
    return cost(m, n), begin, stop


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, total = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        script = data[at:at + m]
        at += m
        heard = data[at:at + 3 * n:3]
        start = [float(x) for x in data[at + 1:at + 3 * n:3]]
        end = [float(x) for x in data[at + 2:at + 3 * n:3]]
        at += 3 * n
        c, begin, stop = lend_clock(script, heard, start, end, total)
        print(c)
        for a, b in zip(begin, stop):
            print("%.6f %.6f" % (a, b))


main()
