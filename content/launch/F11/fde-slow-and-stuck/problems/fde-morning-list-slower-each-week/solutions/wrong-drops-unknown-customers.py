import json


class Stop(Exception):
    """A rule of the customer desk was broken."""


class Desk:
    """The customer desk: it answers from the case and counts the calls."""

    def __init__(self, customers, most, allowed):
        self.known = {c[0]: {"id": c[0], "name": c[1], "phone": c[2]} for c in customers}
        self.most, self.allowed, self.calls = most, allowed, 0

    def customers(self, ids):
        self.calls += 1
        if self.calls > self.allowed:
            raise Stop(f"more than {self.allowed} calls")
        if not 1 <= len(ids) <= self.most:
            raise Stop(f"{len(ids)} ids in one call")
        return [dict(self.known[i]) for i in sorted(set(ids) & set(self.known))]


def morning_list(orders, desk, most):
    ids = list({o["customer"] for o in orders if o["customer"] is not None})
    known = {}
    for i in range(0, len(ids), most):
        for c in desk.customers(ids[i:i + most]):
            known[c["id"]] = c
    rows = []
    for o in orders:
        if o["customer"] is not None and o["customer"] not in known:
            continue
        c = known.get(o["customer"], {"name": "not found", "phone": None})
        if o["customer"] is None:
            c = {"name": "counter sale", "phone": None}
        rows.append({"no": o["no"], "name": c["name"], "phone": c["phone"]})
    return rows


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        named = {o["customer"] for o in case["orders"]} - {None}
        desk = Desk(case["customers"], case["most"], -(-len(named) // case["most"]))
        try:
            answer = {"rows": morning_list(case["orders"], desk, case["most"])}
        except Stop as why:
            answer = {"stopped": str(why)}
        print(json.dumps(answer, sort_keys=True))


main()
