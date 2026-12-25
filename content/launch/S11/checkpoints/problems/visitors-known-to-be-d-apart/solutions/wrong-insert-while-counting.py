import sys


def known_pairs(n, d, notes):
    # notes is a list of (u, v, w): time[u] - time[v] = w. Return the number of D-pairs after each note.
    group = list(range(n + 1))
    time = [0] * (n + 1)
    members = [[x] for x in range(n + 1)]
    count = [{0: 1} for _ in range(n + 1)]
    total = 0
    answer = []
    for u, v, w in notes:
        big, small = group[u], group[v]
        if big != small:
            shift = time[u] - w - time[v]
            if len(members[big]) < len(members[small]):
                big, small = small, big
                shift = -shift
            have = count[big]
            for x in members[small]:
                t = time[x] + shift
                total += have.get(t + d, 0)
                if d:
                    total += have.get(t - d, 0)
                have[t] = have.get(t, 0) + 1
            for x in members[small]:
                have[time[x] + shift] -= 1
            for x in members[small]:
                time[x] += shift
                group[x] = big
                have[time[x]] = have.get(time[x], 0) + 1  # viz: move
            members[big].extend(members[small])
            members[small] = []
            count[small] = {}
        answer.append(total)  # viz: note
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, d = data[0], data[1], data[2]
    notes = [(data[3 + 3 * k], data[4 + 3 * k], data[5 + 3 * k]) for k in range(m)]
    print("\n".join(map(str, known_pairs(n, d, notes))))


main()
