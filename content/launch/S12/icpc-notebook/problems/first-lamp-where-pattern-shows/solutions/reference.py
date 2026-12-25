import sys


def lamps_needed(a, jobs):
    # a[0] is switch 1. jobs is a list of (l, x). Return a list of answers.
    n = len(a)
    at_l = [[] for _ in range(n + 1)]
    for k, (l, x) in enumerate(jobs):
        at_l[l].append(k)
    val = [0] * 30
    pos = [0] * 30
    answer = [0] * len(jobs)
    for l in range(n, 0, -1):
        v, p = a[l - 1], l
        while v:
            b = v.bit_length() - 1
            if val[b] == 0:
                val[b], pos[b] = v, p
                break
            if p < pos[b]:
                val[b], v = v, val[b]
                pos[b], p = p, pos[b]
            v ^= val[b]
        for k in at_l[l]:
            x = jobs[k][1]
            last = l - 1
            while x:
                b = x.bit_length() - 1
                if val[b] == 0:
                    break
                x ^= val[b]  # viz: use
                last = max(last, pos[b])
            answer[k] = -1 if x else last - l + 1
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    rest = data[2 + n:]
    jobs = [(rest[2 * k], rest[2 * k + 1]) for k in range(q)]
    for value in lamps_needed(a, jobs):
        print(value)


main()
