import sys


MOD = 998244353
NEVER = 9


def next_list(cost, j, taken):
    # cost[S] = how many pairs we lose if all border places of the set S must hold a trader who stays free.
    # Return the list after place (row, j) and how much the best number of pairs grows (0 or 1).
    here = 1 << j
    left = here >> 1
    new = []
    alone = max(S for S, x in enumerate(cost) if x == 0)
    if taken and left & alone:
        rest = (alone ^ left) & ~here
        return tuple(0 if S | rest == rest else NEVER for S in range(len(cost))), 1
    if taken and here & alone:
        rest = alone ^ here
        return tuple(0 if S | rest == rest else NEVER for S in range(len(cost))), 1
    if taken:
        return tuple(0 if S | alone | here == alone | here else NEVER for S in range(len(cost))), 0
    for S, plain in enumerate(cost):
        if S & here:
            new.append(cost[S ^ here] if taken else NEVER)
            continue
        if taken:
            if cost[S | here] < NEVER:
                plain = min(plain, cost[S | here] - 1)  # a pair with the trader above
            if left and not S & left and cost[S | left] < NEVER:
                plain = min(plain, cost[S | left] - 1)  # a pair with the trader to the left
        new.append(plain)
    grow = -new[0]
    if grow:
        new = [x + grow if x < NEVER else x for x in new]
    return tuple(new), grow


def expected_pairs(r, c, open):
    # Return the expected number of pairs modulo 998244353.
    # number all lists that can appear before column j, and write down their moves
    number = [{} for _ in range(c)]
    order = [[] for _ in range(c)]
    first = (0,) + (NEVER,) * ((1 << c) - 1)
    number[0][first] = 0
    order[0].append(first)
    moves = [[] for _ in range(c)]
    changed = True
    while changed:
        changed = False
        for j in range(c):
            after = (j + 1) % c
            while len(moves[j]) < len(order[j]):
                changed = True
                cost = order[j][len(moves[j])]
                move = []
                for taken in (True, False):
                    new, grow = next_list(cost, j, taken)
                    if new not in number[after]:
                        number[after][new] = len(order[after])
                        order[after].append(new)
                    move += [number[after][new], grow]
                moves[j].append(move)

    inverse = pow(100, MOD - 2, MOD)
    chance = {0: 1}
    answer = 0
    for i in range(r):
        for j in range(c):
            yes = open[i][j] * inverse % MOD
            no = (1 - yes) % MOD
            following = {}
            for state, p in chance.items():
                a, grow, b, _ = moves[j][state]
                if yes:
                    x = p * yes % MOD
                    following[a] = following.get(a, 0) + x
                    if grow:
                        answer += x
                if no:
                    following[b] = following.get(b, 0) + p * no % MOD
            chance = {state: p % MOD for state, p in following.items()}  # viz: place
    return answer % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[:2]
    print(expected_pairs(r, c, [data[2 + i * c:2 + i * c + c] for i in range(r)]))


main()
