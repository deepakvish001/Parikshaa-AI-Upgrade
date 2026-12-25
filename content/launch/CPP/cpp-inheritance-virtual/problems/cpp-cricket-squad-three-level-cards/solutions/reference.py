import sys
d = list(map(int, sys.stdin.read().split()))
pos = 1
squad = []

def leave(card):
    level, ident, total = card
    if level == 3:
        print("AllRounder leaves", ident)
    if level >= 2:
        print("Bowler leaves", ident)
    print("Player leaves", ident, total)

for _ in range(d[0]):
    kind = d[pos]
    pos += 1
    if kind == 1:
        squad.append([d[pos], d[pos + 1], 0])
        pos += 2
        print("cards", len(squad))
        continue
    k = d[pos]
    pos += 1
    runs = wickets = 0
    if kind == 2:
        runs, wickets = d[pos], d[pos + 1]
        pos += 2
    if not 1 <= k <= len(squad):
        print("no card")
        continue
    card = squad[k - 1]
    if kind == 2:
        got = runs
        if card[0] >= 2:
            got += 25 * wickets
        if card[0] == 3 and runs >= 30 and wickets >= 2:
            got += 15
        card[2] += got
        print("points", got)
        if got >= 50:
            print(card[1], "fifty")
            if card[0] == 3:
                print(card[1], "both ways")
    elif kind == 3:
        leave(squad.pop(k - 1))
        print("cards", len(squad))
    else:
        print(["bat", "bowl", "all+bowl"][card[0] - 1], card[2])
while squad:
    leave(squad.pop())
print("cards", 0)
