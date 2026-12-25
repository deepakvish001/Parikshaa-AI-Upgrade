import sys

def main():
    it = iter(sys.stdin.read().split())
    q = int(next(it))
    room = {}
    for _ in range(q):
        op = next(it)
        if op in ("add", "change"):
            who = next(it)
            sev = int(next(it))
            if op == "add" or who in room:
                room[who] = sev
        elif op == "leave":
            room.pop(next(it), None)
        else:
            if op == "next":
                fit = list(room)
                want = max(room.values()) if room else 0
            else:
                s = int(next(it))
                fit = [w for w in room if room[w] >= s]
                want = min((room[w] for w in fit), default=0)
            picked = "none"
            for w in fit:
                if room[w] == want:
                    picked = w
                    break
            room.pop(picked, None)
            print(picked)

main()
