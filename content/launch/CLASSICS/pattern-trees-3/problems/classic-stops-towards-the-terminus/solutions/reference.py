import sys


def kth_stop(n, up, queries):
    # up[i] is the next station after i (0 = none). queries holds pairs (v, k).
    table = [up]
    for j in range(1, n.bit_length()):
        prev = table[-1]
        table.append([prev[x] for x in prev])
    answers = []
    for v, k in queries:
        if k >= n:
            answers.append(-1)
            continue
        j = 0
        while k:
            if k & 1:
                v = table[j][v]  # viz: jump
            k >>= 1
            j += 1
        answers.append(v if v else -1)
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    up = [0] + [int(x) for x in data[2:n + 2]]
    rest = data[n + 2:]
    queries = [(int(rest[2 * i]), int(rest[2 * i + 1])) for i in range(q)]
    print("\n".join(map(str, kth_stop(n, up, queries))))


main()
