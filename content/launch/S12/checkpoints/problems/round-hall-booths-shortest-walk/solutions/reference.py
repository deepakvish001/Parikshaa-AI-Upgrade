import sys


def shortest_walks(n, c, a, changes):
    # a is the list of queues (index 0 is booth 1), changes holds pairs (j, x). Return the q answers.
    size = 1
    while size < n:
        size *= 2
    total = [0] * (2 * size)
    pre = [0] * (2 * size)
    suf = [0] * (2 * size)
    most = [0] * (2 * size)
    lpre = [0] * (2 * size)
    lsuf = [0] * (2 * size)
    least = [0] * (2 * size)

    def leaf(i, v):
        total[i] = v
        pre[i] = suf[i] = most[i] = v if v > 0 else 0
        lpre[i] = lsuf[i] = least[i] = v if v < 0 else 0

    def pull(i):
        l = 2 * i
        r = l + 1
        total[i] = total[l] + total[r]
        v = total[l] + pre[r]
        pre[i] = v if v > pre[l] else pre[l]
        v = total[r] + suf[l]
        suf[i] = v if v > suf[r] else suf[r]
        v = suf[l] + pre[r]
        best = most[l] if most[l] > most[r] else most[r]
        most[i] = v if v > best else best
        v = total[l] + lpre[r]
        lpre[i] = v if v < lpre[l] else lpre[l]
        v = total[r] + lsuf[l]
        lsuf[i] = v if v < lsuf[r] else lsuf[r]
        v = lsuf[l] + lpre[r]
        best = least[l] if least[l] < least[r] else least[r]
        least[i] = v if v < best else best

    for i in range(n):
        leaf(size + i, a[i] - c)
    for i in range(size - 1, 0, -1):
        pull(i)
    answers = []
    for j, x in changes:
        i = size + j - 1
        leaf(i, x - c)  # viz: set
        i //= 2
        while i:
            pull(i)
            i //= 2
        if total[1] > 0:
            answers.append(-1)  # viz: full
        else:
            block = max(most[1], total[1] - least[1])
            answers.append((block + c - 1) // c)  # viz: answer
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, c = data[:3]
    a = data[3:3 + n]
    rest = data[3 + n:]
    changes = list(zip(rest[::2], rest[1::2]))
    print("\n".join(map(str, shortest_walks(n, c, a, changes))))


main()
