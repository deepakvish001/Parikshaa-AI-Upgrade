from functools import lru_cache


@lru_cache(maxsize=None)
def score(user, server):
    h = 0
    for character in user + "/" + server:
        h = (h + ord(character)) ** 2 % 1000003
    return h


def place(user, servers):
    order = sorted(servers)
    order.sort(key=lambda server: score(user, server), reverse=True)
    return order[0] if order else "none"


users, servers = [], []
for _ in range(int(input())):
    word, name = input().split()
    if word == "visit":
        if name not in users:
            users.append(name)
        print(place(name, servers))
        continue
    after = [s for s in servers if s != name] + ([name] if word == "up" else [])
    moved = [u for u in users if place(u, servers) != place(u, after)]
    servers = after
    print("moved", *(moved or ["nobody"]))
