import sys


def gap_pairs(n, k, notes):
    # notes holds (a, b, d): a earns d more than b. Return one number per note.
    group = list(range(n + 1))
    wage = [0] * (n + 1)
    members = [[i] for i in range(n + 1)]
    seen = [{0: 1} for _ in range(n + 1)]
    total = 0
    done = []
    for a, b, d in notes:
        x, y = group[a], group[b]
        if x == y:
            if wage[a] - wage[b] != d:
                done.append(-1)  # viz: bad
                continue
        else:
            if len(members[x]) < len(members[y]):
                a, b, x, y, d = b, a, y, x, -d
            shift = wage[a] - d - wage[b]
            table = seen[x]
            moved = members[y]
            for w in moved:
                value = wage[w] + shift
                total += table.get(value - k, 0)
                if k:
                    total += table.get(value + k, 0)
            for w in moved:
                wage[w] += shift
                group[w] = x
                table[wage[w]] = table.get(wage[w], 0) + 1
            members[x] += moved
            members[y] = []
        done.append(total)  # viz: ok
    return done


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, k = data[:3]
    notes = [tuple(data[3 + 3 * i: 6 + 3 * i]) for i in range(q)]
    print(*gap_pairs(n, k, notes), sep="\n")


main()
