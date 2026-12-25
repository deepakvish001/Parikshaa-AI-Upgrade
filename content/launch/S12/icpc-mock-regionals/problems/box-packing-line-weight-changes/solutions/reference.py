import sys


def run_packer(C, w, queries):
    # queries are (kind, a, b); parts are numbered from 1
    n = len(w)
    size = 1
    while size < n:
        size *= 2
    states = range(C + 1)
    boxes = [[0] * (C + 1) for _ in range(2 * size)]
    after = [list(states) for _ in range(2 * size)]

    def leaf(i, x):
        for s in states:
            if s and s + x <= C:
                boxes[i][s], after[i][s] = 0, s + x
            else:
                boxes[i][s], after[i][s] = 1, x

    def pull(i):
        lb, la = boxes[2 * i], after[2 * i]
        rb, ra = boxes[2 * i + 1], after[2 * i + 1]
        boxes[i] = [lb[s] + rb[la[s]] for s in states]
        after[i] = [ra[la[s]] for s in states]

    for i in range(n):
        leaf(size + i, w[i])
    for i in range(size - 1, 0, -1):
        pull(i)
    answer = []
    for kind, a, b in queries:
        if kind == 1:  # viz: query
            leaf(size + a - 1, b)
            i = (size + a - 1) // 2
            while i:
                pull(i)
                i //= 2
            continue
        low = size + a - 1
        high = size + (b if kind == 2 else n)
        left, right = [], []
        while low < high:
            if low & 1:
                left.append(low)
                low += 1
            if high & 1:
                high -= 1
                right.append(high)
            low //= 2
            high //= 2
        used, s = 0, 0
        found = -1
        for node in left + right[::-1]:
            if kind == 3 and used + boxes[node][s] >= b:
                while node < size:
                    node *= 2
                    if used + boxes[node][s] < b:
                        used += boxes[node][s]
                        s = after[node][s]
                        node += 1
                found = node - size + 1
                break
            used += boxes[node][s]
            s = after[node][s]
        answer.append(used if kind == 2 else found)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, C = data[:3]
    w = data[3:3 + n]
    body = data[3 + n:3 + n + 3 * q]
    print(*run_packer(C, w, list(zip(body[0::3], body[1::3], body[2::3]))))


main()
