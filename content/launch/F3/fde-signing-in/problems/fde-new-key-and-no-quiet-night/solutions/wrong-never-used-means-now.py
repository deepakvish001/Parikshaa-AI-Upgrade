import sys
import json


class Service:
    """The ledger service: it knows the keys and who called when."""

    def __init__(self, case):
        self.day, self.log, self.stopped, self.days = case["today"], [], 0, 0
        self.live = {k["id"]: dict(k) for k in case["keys"]}
        self.top = max(int(k) for k in (key[1:] for key in self.live))

    def keys(self):
        return [dict(self.live[k]) for k in sorted(self.live)]

    def create(self):
        if len(self.live) > 1:
            del self.live[min(self.live, key=lambda k: self.live[k]["made"])]
        self.top += 1
        key = "K%d" % self.top
        self.live[key] = {"id": key, "made": self.day, "last_used": None}
        self.log.append("create " + key)
        return key

    def revoke(self, key_id):
        self.log.append("revoke " + key_id)
        self.live.pop(key_id, None)

    def call(self, key_id):
        if key_id not in self.live:
            self.stopped += 1
            return 401
        self.live[key_id]["last_used"] = self.day
        return 200


class Office:
    """The firm's programs, those on the list and the others."""

    def __init__(self, case, service):
        self.case, self.service = case, service
        self.on_list = {p["name"]: dict(p) for p in case["programs"]}
        self.old_keys = {p["name"]: p["key"] for p in case["programs"]}

    def today(self):
        return self.service.day

    def programs(self):
        return [{"name": p["name"], "key": p["key"]} for p in self.on_list.values()]

    def set_key(self, name, key_id):
        self.service.log.append("set %s %s" % (name, key_id))
        self.on_list[name]["key"] = key_id

    def try_call(self, name):
        self.service.log.append("try " + name)
        p = self.on_list[name]
        if p["key"] != self.old_keys[name] and p["with_new"] != 200:
            return p["with_new"]
        return self.service.call(p["key"])

    def next_day(self):
        self.service.days += 1
        if self.service.days > 5000:
            sys.exit("more than 5000 days: does your loop end?")
        self.work()

    def work(self):
        self.service.day += 1
        gone = self.service.day - self.case["today"]
        for p in list(self.on_list.values()) + self.case["others"]:
            if gone >= p["next"] and (gone - p["next"]) % p["every"] == 0:
                self.service.call(p["key"])


def change_key(service, office, quiet, nights):
    if len(service.keys()) == 1:
        service.create()
    old, new = [k["id"] for k in sorted(service.keys(), key=lambda k: k["made"])]
    set_back = False
    for p in office.programs():
        if p["key"] != old:
            continue
        office.set_key(p["name"], new)
        if office.try_call(p["name"]) != 200:
            office.set_key(p["name"], old)
            set_back = True
    if set_back:
        return "not moved"
    for left in range(nights, -1, -1):
        key = next(k for k in service.keys() if k["id"] == old)
        last = office.today() - (nights - left) if key["last_used"] is None else key["last_used"]
        if office.today() - last >= quiet:
            service.revoke(old)
            return "done"
        if left:
            office.next_day()
    return "still used"


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        service = Service(case)
        office = Office(case, service)
        result = change_key(service, office, case["quiet"], case["nights"])
        days, keys = service.days, sorted(service.live)
        for _ in range(40):
            office.work()
        print(json.dumps({"result": result, "log": service.log, "days": days, "keys": keys, "stopped": service.stopped}, sort_keys=True))


main()
