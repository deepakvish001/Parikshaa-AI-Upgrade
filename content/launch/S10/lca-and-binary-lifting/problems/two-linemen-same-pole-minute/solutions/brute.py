import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]

    def route(s, t):
        head, tail = [s], [t]
        while head[-1] != tail[-1]:
            if head[-1] > tail[-1]:
                head.append(parent[head[-1]])
            else:
                tail.append(parent[tail[-1]])
        return head + tail[-2::-1]

    at = n + 1
    for _ in range(q):
        a, b, c, d, s = data[at:at + 5]
        at += 5
        one, two = route(a, b), route(c, d)
        answer = -1
        for minute in range(s, min(len(one), s + len(two))):
            if one[minute] == two[minute - s]:
                answer = minute
                break
        print(answer)


main()
