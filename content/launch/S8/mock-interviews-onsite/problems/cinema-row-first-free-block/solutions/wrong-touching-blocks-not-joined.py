import sys
from bisect import insort


def seat_desk(n, ops):
    # Keeps a sorted list of free blocks, but joins only blocks that overlap, not ones that touch.
    free, answers = [[1, n]], []
    for kind, x, k in ops:
        if kind == "B":
            seat = 0
            for i, (s, e) in enumerate(free):
                if e - s + 1 >= k:
                    seat = s
                    if e - s + 1 == k:
                        free.pop(i)
                    else:
                        free[i] = [s + k, e]
                    break
            answers.append(seat)
        else:
            s, e = x, x + k - 1
            rest = []
            for a, b in free:
                if b < s or a > e:
                    rest.append([a, b])
                else:
                    s, e = min(s, a), max(e, b)
            insort(rest, [s, e])
            free = rest
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    ops, i = [], 2
    for _ in range(q):
        if data[i] == "B":
            ops.append(("B", 0, int(data[i + 1])))
            i += 2
        else:
            ops.append(("L", int(data[i + 1]), int(data[i + 2])))
            i += 3
    print(*seat_desk(n, ops))


main()
