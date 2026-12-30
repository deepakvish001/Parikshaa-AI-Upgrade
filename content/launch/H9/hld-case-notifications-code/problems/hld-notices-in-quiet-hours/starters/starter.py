class Desk:
    def __init__(self, cap, life, send):
        # TODO: keep the settings and what the desk must remember
        pass

    def choose(self, user, on, start, end):
        pass

    def take(self, now, id, user, kind):
        return True

    def run(self, now, room):
        return []


# ---- The program around your class. ----
def main():
    q = int(input())
    cap, life = map(int, input().split())
    broken, out = set(), []

    def send(provider, id):
        if provider in broken:
            return False
        out.append(f"{id} sent {provider}")
        return True

    desk = Desk(cap, life, send)
    for _ in range(q - 1):
        word, *rest = input().split()
        if word == "choose":
            user, on, start, end = rest
            desk.choose(user, on == "on", int(start), int(end))
        elif word == "take":
            now, id, user, kind = rest
            out.append(id + (" queued" if desk.take(int(now), id, user, kind) else " repeat"))
        elif word == "run":
            out.append("run " + rest[0])
            for id, reason in desk.run(int(rest[0]), int(rest[1])):
                out.append(f"{id} dropped {reason}")
        elif word == "down":
            broken.add(rest[0])
        else:
            broken.discard(rest[0])
    print("\n".join(out))


main()
