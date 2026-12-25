import sys


def best_score(k, point):
    # Return the largest score from tile 1 to tile n with one super jump.
    n = len(point)
    low = -(10**18)
    free = [low] * n
    used = [low] * n
    free[0] = point[0]
    free_q, used_q = [0], [0]
    f_head = u_head = 0
    top = point[0]
    for i in range(1, n):
        if f_head < len(free_q) and free_q[f_head] < i - k:
            f_head += 1
        if u_head < len(used_q) and used_q[u_head] < i - k:
            u_head += 1
        if f_head < len(free_q):
            free[i] = free[free_q[f_head]] + point[i]
        best = top
        if u_head < len(used_q):
            best = max(best, used[used_q[u_head]])
        used[i] = best + point[i]  # viz: tile
        top = max(top, free[i], used[i])
        while len(free_q) > f_head and free[free_q[-1]] <= free[i]:
            free_q.pop()
        free_q.append(i)
        while len(used_q) > u_head and used[used_q[-1]] <= used[i]:
            used_q.pop()
        used_q.append(i)
    return max(free[-1], used[-1])


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_score(data[1], data[2:]))


main()
