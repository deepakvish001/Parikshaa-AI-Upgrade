import json


class Claims:
    def __init__(self, lasts):
        self.lasts = lasts
        self.newest = {}

    def take(self, order, agent, now):
        c = self.newest.get(order)
        if c and not c["left"] and now < c["end"]:
            if c["agent"] != agent:
                return None
        else:
            c = {"number": c["number"] + 1 if c else 1, "agent": agent, "left": False}
            self.newest[order] = c
        c["end"] = now + self.lasts
        return c["number"]

    def save(self, order, number, now):
        c = self.newest.get(order)
        if c is None or c["number"] != number or c["left"] or now >= c["end"]:
            return False
        c["end"] = now + self.lasts
        return True

    def leave(self, order, number):
        c = self.newest.get(order)
        if c and c["number"] == number:
            c["left"] = True


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        claims, out = Claims(case["lasts"]), []
        for what, order, *rest in case["events"]:
            if what == "take":
                out.append(claims.take(order, rest[0], rest[1]))
            elif what == "save":
                out.append(claims.save(order, rest[0], rest[1]))
            else:
                claims.leave(order, rest[0])
        print(json.dumps(out, sort_keys=True))


main()
