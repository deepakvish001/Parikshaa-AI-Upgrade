import sys


def all_moves(n, mustard, litchi):
    # Return the list of the best incomes for 0, 1, ..., n - 1 moves.
    def join(x, y):
        # both lists are concave: the best sum for every total index
        if not x or not y:
            return []
        gains = [q - p for p, q in zip(x, x[1:])] + [q - p for p, q in zip(y, y[1:])]
        gains.sort(reverse=True)
        out = [x[0] + y[0]]
        for gain in gains:
            out.append(out[-1] + gain)
        return out

    def better(x, y, shift):
        # the larger value at every index; y starts `shift` places later
        if shift:
            y = [-1] + y
        if len(x) < len(y):
            x, y = y, x
        return list(map(max, x, y)) + x[len(y):]

    def solve(l, r):
        # best[a][b][m]: first place a, last place b, and 2 * m moves (2 * m + 1 if a != b)
        if r - l == 1:
            return [[[mustard[l]], []], [[], [litchi[l]]]]
        mid = (l + r) // 2
        first, second = solve(l, mid), solve(mid, r)
        # after[c][b]: the second half, when the hives stood at place c just before it
        after = [[better(second[c][b], second[1 - c][b], c == b) for b in range(2)] for c in range(2)]
        best = [[better(join(first[a][b], after[b][b]), join(first[a][1 - b], after[1 - b][b]), a == b)
                 for b in range(2)] for a in range(2)]
        return best  # viz: cut

    at = [[mustard[0]], [litchi[0]]]
    for i in range(1, n):
        at = [[max(p, q) + add for p, q in zip(at[c] + [-10**12], [-10**12] + at[1 - c])]
              for c, add in ((0, mustard[i]), (1, litchi[i]))]
    return list(map(max, at[0], at[1]))
    best = solve(0, n)
    answer = []
    for k in range(n):
        odd = k % 2
        answer.append(max(best[a][a ^ odd][k // 2] for a in range(2) if k // 2 < len(best[a][a ^ odd])))
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    print(*all_moves(n, data[1:n + 1], data[n + 1:]))


main()
