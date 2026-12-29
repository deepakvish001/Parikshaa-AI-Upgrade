import json


class Sharer:
    def __init__(self, limit, offices):
        self.limit = limit
        self.names = [o["name"] for o in offices]
        self.most = {o["name"]: o["most"] for o in offices}
        self.waiting = {name: 0 for name in self.names}
        self.sent = {name: 0 for name in self.names}

    def minute(self, new):
        for name, count in new.items():
            self.waiting[name] += count
        can = dict(self.waiting)
        given, left = dict(can), self.limit
        order = sorted(self.names, key=lambda name: can[name])
        for i, name in enumerate(order):
            others = len(order) - i
            if can[name] * others <= left:
                left -= can[name]
                continue
            level, extra = divmod(left, others)
            rest = [x for x in self.names if can[x] > level]
            rest.sort(key=lambda x: self.sent[x])
            for x in rest:
                given[x] = level
            for x in rest[:extra]:
                given[x] += 1
            break
        for name in self.names:
            given[name] = min(given[name], self.most[name])
            self.waiting[name] -= given[name]
            self.sent[name] += given[name]
        return given


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        sharer = Sharer(case["limit"], case["offices"])
        print(json.dumps([sharer.minute(new) for new in case["minutes"]], sort_keys=True))


main()
