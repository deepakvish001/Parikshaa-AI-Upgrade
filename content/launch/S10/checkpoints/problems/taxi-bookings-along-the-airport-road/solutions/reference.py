import sys


def best_earnings(rides):
    # rides[i] = (s, p, e, q, f). Return the largest total fare.
    marks = []
    for i, (s, p, e, q, f) in enumerate(rides):
        marks.append((s - p, s + p, 1, i))
        marks.append((e - q, e + q, 0, i))
    marks.sort()
    keys = sorted({e + q for s, p, e, q, f in rides})
    size = len(keys)
    tree = [0] * (size + 1)
    total = [0] * len(rides)
    answer = 0
    for first, second, is_start, i in marks:
        if is_start:
            at = bisect_right(keys, second)
            best = 0
            while at > 0:
                if tree[at] > best:
                    best = tree[at]
                at &= at - 1
            total[i] = best + rides[i][4]  # viz: start
        else:
            at = bisect_left(keys, second) + 1
            while at <= size:
                if total[i] > tree[at]:
                    tree[at] = total[i]
                at += at & -at
            answer = max(answer, total[i])  # viz: end
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_earnings([tuple(data[1 + 5 * i:6 + 5 * i]) for i in range(data[0])]))


from bisect import bisect_left, bisect_right

main()
