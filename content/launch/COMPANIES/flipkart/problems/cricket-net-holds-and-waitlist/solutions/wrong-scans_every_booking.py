import sys


def main():
    lines = sys.stdin.read().split("\n")
    c, h, q = map(int, lines[0].split())
    rows = []

    def find(x):
        for r in rows:
            if r["id"] == x:
                return r
        return None

    def start(r, at):
        r["state"] = "HELD"
        r["start"] = at
        r["seq"] = 1 + max([o["seq"] for o in rows], default=0)

    def taken():
        return sum(1 for r in rows if r["state"] in ("HELD", "PAID"))

    def refill(at):
        waiting = [r for r in rows if r["state"] == "WAITING"]
        if waiting and taken() < c:
            start(max(waiting, key=lambda r: r["pr"]), at)

    for i in range(1, q + 1):
        w = lines[i].split()
        cmd, t = w[0], int(w[1])
        while True:
            best = None
            for r in rows:
                if r["state"] == "HELD" and r["start"] + h <= t:
                    if best is None or (r["start"], r["seq"]) < (best["start"], best["seq"]):
                        best = r
            if best is None:
                break
            best["state"] = "EXPIRED"
            refill(best["start"] + h)
        if cmd == "REPORT":
            print(*[sum(1 for r in rows if r["state"] == s) for s in ("HELD", "PAID", "WAITING", "EXPIRED", "BUMPED")])
            continue
        x = int(w[2])
        r = find(x)
        if cmd == "BOOK":
            if r is not None:
                print("ERR DUPLICATE")
                continue
            pr = int(w[3])
            free = taken() < c
            lower = [o for o in rows if o["state"] == "HELD" and o["pr"] < pr]
            r = {"id": x, "pr": pr, "state": "WAITING", "start": 0, "seq": 0}
            rows.append(r)
            if free:
                start(r, t)
                print("HELD")
            elif lower:
                victim = min(lower, key=lambda o: (o["pr"], -o["seq"]))
                victim["state"] = "BUMPED"
                start(r, t)
                print("HELD BUMPED", victim["id"])
            else:
                print("WAITING")
        elif r is None:
            print("ERR NO_BOOKING")
        elif cmd == "STATUS":
            print(r["state"])
        elif cmd == "PAY":
            if r["state"] == "HELD":
                r["state"] = "PAID"
                print("OK")
            else:
                print("ERR NOT_HELD")
        elif r["state"] in ("HELD", "PAID", "WAITING"):
            r["state"] = "CANCELLED"
            refill(t)
            print("OK")
        else:
            print("ERR NOT_ACTIVE")


main()
