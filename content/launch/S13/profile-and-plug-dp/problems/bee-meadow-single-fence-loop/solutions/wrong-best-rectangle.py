import sys


def best_loop(n, m, w, value):
    # Return the largest profit.
    # two bits for each open end on the border: 0 none, 1 left end of a piece, 2 right end
    top = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n):
        for j in range(m):
            top[i + 1][j + 1] = top[i][j + 1] + top[i + 1][j] - top[i][j] + value[i][j]
    return max(
        top[c][d] - top[a][d] - top[c][b] + top[a][b] - 2 * w * (c - a + d - b)
        for a in range(n) for c in range(a + 1, n + 1) for b in range(m) for d in range(b + 1, m + 1)
    )
    ends = 0x55555
    answer = -10 ** 18
    best = {0: 0}
    for i in range(n + 1):
        for j in range(m + 1):
            here, there = 2 * j, 2 * j + 2
            before = (4 << here) - 1
            cell = value[i][j] if i < n and j < m else 0
            go_down, go_right = i < n, j < m
            after = {}
            for state, profit in best.items():
                left, up = state >> here & 3, state >> there & 3
                rest = state & ~(15 << here)
                options = []
                if left == 0 and up == 0:
                    options.append((rest, profit))
                    if go_down and go_right:
                        options.append((rest | 1 << here | 2 << there, profit - 2 * w))
                elif left == 0 or up == 0:
                    end = left or up
                    if go_down:
                        options.append((rest | end << here, profit - w))
                    if go_right:
                        options.append((rest | end << there, profit - w))
                elif left == 1 and up == 2:
                    if rest == 0:
                        answer = max(answer, profit)
                elif left == 2 and up == 1:
                    options.append((rest, profit))
                else:
                    # two left ends or two right ends: the partner of the inner one changes its side
                    turn = 2 if left == 1 else -2
                    at = there if left == 1 else here
                    open_pieces = 1
                    while open_pieces:
                        at += turn
                        end = rest >> at & 3
                        if end:
                            open_pieces += 1 if end == left else -1
                    options.append((rest ^ 3 << at, profit))
                for to, total in options:
                    down = to & before
                    if ((down | down >> 1) & ends).bit_count() & 1:
                        total += cell
                    if to not in after or total > after[to]:
                        after[to] = total
            best = after  # viz: point
        best = {state << 2: profit for state, profit in best.items()}
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, w = data[:3]
    value = [data[3 + i * m:3 + i * m + m] for i in range(n)]
    print(best_loop(n, m, w, value))


main()
