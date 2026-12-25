import sys


def longest_waits(q, t, k):
    # t[i] and k[i] describe change i. Return the list of q answers.
    minutes = sorted(set(t))
    place = {x: i for i, x in enumerate(minutes)}
    size = 1
    while size < len(minutes):
        size *= 2
    gap = [0] * size
    last = 0
    for i, x in enumerate(minutes):
        gap[i] = x - last - 1
        last = x
    total = [0] * (2 * size)
    pre = [0] * (2 * size)
    suf = [0] * (2 * size)
    best = [0] * (2 * size)
    for i in range(len(minutes)):
        total[size + i] = -1 - gap[i]
    for v in range(size - 1, 0, -1):
        total[v] = total[2 * v] + total[2 * v + 1]
    count = [0] * size
    answers = []
    for step in range(q):
        i = place[t[step]]
        count[i] += k[step]
        v = size + i
        own = count[i] - 1
        total[v] = own - gap[i]
        pre[v] = max(0, own - gap[i])
        suf[v] = best[v] = max(0, own)
        v //= 2
        while v:
            a = 2 * v
            b = a + 1
            left_sum = total[a]
            right_sum = total[b]
            total[v] = left_sum + right_sum
            x = left_sum + pre[b]
            pre[v] = x if x > pre[a] else pre[a]
            x = right_sum + suf[a]
            suf[v] = x if x > suf[b] else suf[b]
            x = suf[a] + pre[b]
            y = best[a] if best[a] > best[b] else best[b]
            best[v] = x if x > y else y
            v //= 2
        answers.append(best[1])  # viz: ask
    return answers


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    q = data[0]
    print(*longest_waits(q, data[1::2], data[2::2]), sep="\n")


main()
