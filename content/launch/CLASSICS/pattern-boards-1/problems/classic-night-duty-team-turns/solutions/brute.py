import itertools


def main():
    names = input().strip()
    k = int(input())
    calls = input().strip()
    teams = ["".join(t) for t in itertools.combinations(names, k)]
    at = 0
    for call in calls:
        if call == "H":
            print("yes" if at < len(teams) else "no")
        elif at < len(teams):
            print(teams[at])
            at += 1
        else:
            print("-")


main()
