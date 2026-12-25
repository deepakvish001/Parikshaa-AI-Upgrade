import sys


def affordable_teams(volunteers, k, budget):
    # TODO: return the list of allowed teams
    return []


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
