import sys


P = 998244353


def extra_brews(k, c, n, d):
    # Return the number of lists with exactly d extra brews, modulo P.
    # state: places h[0] < ... < h[c-1]; a cheapest set has at least i + 1 kinds among the first h[i]
    first = tuple(range(1, c + 1))
    number = {first: 0}
    states = [first]
    moves = []
    for h in states:
        out = {}
        for j in range(1, k + 1):
            if j > h[-1]:
                to = (1,) + tuple([x + 1 for x in h[1:]])
            else:
                i = 0
                while h[i] < j:
                    i += 1
                to = (1,) + tuple([x + 1 for x in h[:i]]) + h[i + 1:]
            if to not in number:
                number[to] = len(states)
                states.append(to)
            key = (number[to], c < j <= h[-1])
            out[key] = out.get(key, 0) + 1
        moves.append(list(out.items()))  # viz: state
    # one big integer holds the counts for 0, 1, ..., d extra brews, in slots of 4 * n bits (k^n < 2^(4n))
    slot = 4 * n
    keep = (1 << slot * (d + 1)) - 1
    now = [0] * len(states)
    now[0] = 1
    for guest in range(n):
        after = [0] * len(states)
        for s, lists in enumerate(now):
            if lists:
                for (to, extra), times in moves[s]:
                    after[to] += (lists << slot) * times if extra else lists * times
        now = [x & keep for x in after]  # viz: guest
    return (sum(now) >> slot * d) % P


def main():
    k, c, n, d = [int(x) for x in sys.stdin.read().split()]
    print(extra_brews(k, c, n, d))


main()
