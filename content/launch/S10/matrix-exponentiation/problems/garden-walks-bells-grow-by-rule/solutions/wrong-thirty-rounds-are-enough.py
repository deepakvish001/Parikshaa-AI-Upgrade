import sys
from operator import mul

P = 10**9 + 7


def bell_walks(words, gates, queries):
    # words[k]: word of kind k. gates[k][i][j]: path i+1 -> j+1. Return a count per (L, v).
    m = len(gates[0])
    kids = [[ord(ch) - 65 for ch in word] for word in words]
    size = [[1] * len(words)]
    blocks = [gates]
    while size[-1][0] < 10**18 and len(size) <= 30:
        sizes, level = [], []
        for word in kids:
            total = 0
            product = None
            for x in word:
                total += size[-1][x]
                if product is None:
                    product = blocks[-1][x]
                else:
                    cols = list(zip(*blocks[-1][x]))
                    product = [[sum(map(mul, row, col)) % P for col in cols] for row in product]
            sizes.append(total)
            level.append(product)
        size.append(sizes)
        blocks.append(level)
    answer = []
    for rem, v in queries:
        walks = [1] + [0] * (m - 1)
        c = 0
        for d in range(len(size) - 2, -1, -1):
            for x in kids[c]:
                if size[d][x] <= rem:
                    rem -= size[d][x]
                    walks = [sum(map(mul, walks, col)) % P for col in zip(*blocks[d][x])]  # viz: take
                else:
                    c = x
                    break
        answer.append(walks[v - 1])
    return answer


def main():
    data = sys.stdin.read().split()
    m, s, q = int(data[0]), int(data[1]), int(data[2])
    words = data[3:3 + s]
    rows = data[3 + s:3 + s + s * m]
    gates = [[[int(ch) for ch in row] for row in rows[k * m:(k + 1) * m]] for k in range(s)]
    rest = data[3 + s + s * m:]
    queries = [(int(rest[2 * i]), int(rest[2 * i + 1])) for i in range(q)]
    print(*bell_walks(words, gates, queries), sep="\n")


main()
