import sys


def rank_dishes(n, m, voters, ballots):
    # ballots[t] is the list of dishes of ballot t (0-based). Return the dishes, best first.
    current = {}
    count = [[0, 0, 0] for _ in range(m + 1)]
    when = [0] * (m + 1)
    for t in range(n):
        old = current.get(voters[t], [])
        new = ballots[t]
        before = {d: list(count[d]) for d in old + new}
        for place, d in enumerate(old):
            count[d][place] -= 1
        for place, d in enumerate(new):
            count[d][place] += 1
        current[voters[t]] = new  # viz: ballot
        for d in before:
            if count[d] != before[d]:
                when[d] = t + 1  # viz: stamp
    return sorted(range(1, m + 1), key=lambda d: (-3 * count[d][0] - 2 * count[d][1] - count[d][2], when[d], d))


def main():
    lines = sys.stdin.read().split("\n")
    n, m = map(int, lines[0].split())
    voters = []
    ballots = []
    for t in range(1, n + 1):
        part = [int(x) for x in lines[t].split()]
        voters.append(part[0])
        ballots.append(part[2:])
    print(*rank_dishes(n, m, voters, ballots))


main()
