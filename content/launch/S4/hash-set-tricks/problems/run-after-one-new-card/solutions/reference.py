import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    have = set(int(v) for v in data[1:1 + n])   # repeats collapse into 1 entry
    end_len = {}   # last number of a chain -> its length
    starts = []    # (first number, length) of every chain
    for x in have:
        if x - 1 not in have:   # x starts a chain: walk up from here only
            y = x
            while y + 1 in have:
                y += 1
            length = y - x + 1
            end_len[y] = length   # viz: run
            starts.append((x, length))
    best = 0
    for x, length in starts:
        cand = length + 1   # buy the number just after this chain
        left = end_len.get(x - 2, 0)   # a chain that ends exactly 1 missing number before x
        if left > 0:
            cand = left + 1 + length   # buy x - 1 and join the 2 chains
        best = max(best, cand)   # viz: best
    print(best)


main()
