import sys


def final_score(events):
    home, away = 7, 7
    ours, theirs = 0, 0
    for e in events:
        if e == "W":
            away -= 1
            ours += 1  # viz: win
            home = min(7, home + 1)
            if away == 0:
                ours += 2
                away = 7
        else:
            home -= 1
            theirs += 1  # viz: lose
            away = min(7, away + 1)
            if home == 0:
                theirs += 2
                home = 7
    return ours, theirs


def main():
    print(*final_score(sys.stdin.read().strip()))


main()
