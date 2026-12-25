import sys


def fence_cost(n, m, k, estate, right, down):
    # Return the smallest total price, or -1.
    # a state is (label, size) for each column; full shares and rocks are (0, 0)
    memo = [{} for _ in range(m)]
    rock_memo = [{} for _ in range(m)]

    def clean(row):
        name, out = {}, []
        for label, size in row:
            if label == 0 or size == k:
                out.append((0, 0))
            else:
                out.append((name.setdefault(label, len(name) + 1), size))
        return tuple(out)

    def alone(state, j):
        return state[j][0] and sum(1 for label, _ in state if label == state[j][0]) == 1

    def rock(state, j):
        if alone(state, j):
            return []
        return [(clean(state[:j] + ((0, 0),) + state[j + 1:]), 0, 0)]

    def bed(state, j):
        # all (next state, fence on the left?, fence above?)
        out = []
        up, up_size = state[j]
        left, left_size = state[j - 1] if j else (0, 0)
        leaves = alone(state, j)
        if not leaves:
            out.append((clean(state[:j] + ((9, 1),) + state[j + 1:]), 1, 1))
        options = []
        if up and up == left:
            options.append(((up,), up_size + 1, 0, 0))
        else:
            if up:
                options.append(((up,), up_size + 1, 1, 0))
            if left and not leaves:
                options.append(((left,), left_size + 1, 0, 1))
            if up and left:
                options.append(((up, left), up_size + left_size + 1, 0, 0))
        for labels, size, fence_left, fence_up in options:
            if size <= k:
                row = [(9, size) if x[0] in labels else x for x in state]
                row[j] = (9, size)
                out.append((clean(row), fence_left, fence_up))
        return out

    best = {((0, 0),) * m: 0}
    for i in range(n):
        for j in range(m):
            known = memo[j] if estate[i][j] == "." else rock_memo[j]
            moves = bed if estate[i][j] == "." else rock
            a = right[i][j - 1] if j and estate[i][j - 1] == "." else 0
            b = down[i - 1][j] if i and estate[i - 1][j] == "." else 0
            after = {}
            for state, price in best.items():
                if state not in known:
                    known[state] = moves(state, j)
                for to, fence_left, fence_up in known[state]:
                    p = price + a * fence_left + b * fence_up
                    if to not in after or p < after[to]:
                        after[to] = p
            best = after  # viz: cell
    return best.get(((0, 0),) * m, -1)


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    estate = data[3:3 + n]
    rest = iter(map(int, data[3 + n:]))
    right = [[next(rest) for _ in range(m - 1)] for _ in range(n)]
    down = [[next(rest) for _ in range(m)] for _ in range(n - 1)]
    print(fence_cost(n, m, k, estate, right, down))


main()
