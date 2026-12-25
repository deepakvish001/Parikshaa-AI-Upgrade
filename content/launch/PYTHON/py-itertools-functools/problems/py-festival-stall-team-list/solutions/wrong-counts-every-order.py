import sys


from itertools import combinations


def affordable_teams(volunteers, k, budget):
    teams = []
    from itertools import permutations
    for group in permutations(volunteers, k):
        if sum(cost for _, cost in group) <= budget:
            teams.append(tuple(name for name, _ in group))
    return teams


def main():
    n, k, budget = map(int, sys.stdin.readline().split())
    volunteers = []
    for _ in range(n):
        name, cost = sys.stdin.readline().split()
        volunteers.append((name, int(cost)))
    teams = affordable_teams(volunteers, k, budget)
    print(len(teams))
    for team in teams:
        print(*team)


main()
