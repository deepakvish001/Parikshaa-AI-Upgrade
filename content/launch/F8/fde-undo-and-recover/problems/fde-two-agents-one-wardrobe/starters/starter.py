import json


class Claims:
    def __init__(self, lasts):
        self.lasts = lasts
        def take(self, order, agent, now):
            # TODO: a number, or None if another agent has the order
            return 1
        def save(self, order, number, now):
            # TODO: may this number still write?
            return True
        def leave(self, order, number):
            pass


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
