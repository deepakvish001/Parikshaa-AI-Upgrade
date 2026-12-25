import sys


def best_plans(n, ropes, up, worth):
    # up[i] for i = 2..n and worth[i] for i = 1..n (index 0 is not used). Return a list of n answers.
    below = [0] * (n + 1)  # best plan of v's own side with one rope less
    beyond = [0] * (n + 1)  # the same for the parent's side of v
    answer = worth
    for level in range(min(ropes, 16) + 1):
        total = worth[:]
        first = [0] * (n + 1)
        second = [0] * (n + 1)
        who = [0] * (n + 1)
        rich = [0] * (n + 1)
        now_below = [0] * (n + 1)
        now_beyond = [0] * (n + 1)
        for v in range(n, 0, -1):
            now = total[v] + first[v]
            now_below[v] = now  # viz: up
            p = up[v]
            extra = now - below[v]
            total[p] += below[v]
            if now > rich[p]:
                rich[p] = now
                second[p] = first[p]
                first[p] = extra
                who[p] = v
            elif extra > second[p]:
                second[p] = extra
        for v in range(2, n + 1):
            p = up[v]
            now = total[p] - below[v] + (second[p] if who[p] == v else first[p])
            now_beyond[v] = now
            extra = now - beyond[v]
            total[v] += beyond[v]
            if now > rich[v]:
                rich[v] = now
                second[v] = first[v]
                first[v] = extra
                who[v] = 0
            elif extra > second[v]:
                second[v] = extra
        below, beyond = now_below, now_beyond
        answer = [total[v] + first[v] for v in range(1, n + 1)]
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, ropes = data[0], data[1]
    worth = [0] + data[2:n + 2]
    up = [0, 0] + data[n + 2:]
    print(*best_plans(n, ropes, up, worth))


main()
