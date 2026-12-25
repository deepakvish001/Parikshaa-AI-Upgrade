import copy


class Player:
    def __init__(self):
        self.name = input()
        self.innings = [int(x) for x in input().split()[1:]]
        self.kit = {}
        for part in input().split()[1:]:
            item, count = part.split(":")
            self.kit[item] = int(count)


players = [Player()]
for _ in range(int(input())):
    w = input().split()
    p = players[int(w[1])]
    if w[0] == "copy":
        players.append(copy.deepcopy(p))
    elif w[0] == "bat":
        p.innings.append(int(w[2]))
    elif w[0] == "fix":
        p.innings[int(w[2])] = int(w[3])
    elif w[0] == "gear":
        p.kit[w[2]] = int(w[3])
    elif w[0] == "drop":
        p.kit.pop(w[2], None)
    elif w[0] == "call":
        p.name = w[2]
    else:
        kit = ",".join(f"{k}={v}" for k, v in p.kit.items()) or "-"
        print(p.name, sum(p.innings), max(p.innings, default=0), "#" + p.name, "name,total,innings,label,kit,best", kit)
