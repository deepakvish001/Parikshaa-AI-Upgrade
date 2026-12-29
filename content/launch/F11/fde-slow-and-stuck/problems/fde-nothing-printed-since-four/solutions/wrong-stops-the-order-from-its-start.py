import json


class Stop(Exception):
    """A rule of the press was broken."""


class Press:
    """The printing press; it knows the bad records and counts the calls."""

    def __init__(self, bad, busy, size):
        self.bad, self.busy, self.size = set(bad), set(busy), size
        self.all, self.calls, self.printed = 0, 0, []

    def take(self, records):
        self.all += 1
        if self.all > 20000:
            raise Stop("20000 calls and no end")
        if not 1 <= len(records) <= self.size:
            raise Stop(f"{len(records)} records in one call")
        if self.all in self.busy:
            return "busy"
        self.calls += 1
        if any(r["no"] in self.bad for r in records):
            return "bad"
        self.printed += [r["no"] for r in records]
        return "ok"


def empty_queue(queue, press, size):
    aside, held, stopped = [], [], set()

    def send(group):
        held.extend(r["no"] for r in group if r["order"] in stopped)
        group = [r for r in group if r["order"] not in stopped]
        if not group:
            return
        said = "busy"
        while said == "busy":
            said = press.take(group)
        if said == "bad" and len(group) == 1:
            aside.append(group[0]["no"])
            stopped.add(group[0]["order"])
        elif said == "bad":
            half = len(group) // 2
            orders = [r["order"] for r in group]
            if len(group) == 2 and orders[0] == orders[1]:
                aside.append(group[1]["no"])
                held.append(group[0]["no"])
                stopped.add(orders[0])
                return
            send(group[:half])
            send(group[half:])

    for i in range(0, len(queue), size):
        send(queue[i:i + size])
    return {"aside": aside, "held": held}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        size, press = case["size"], Press(case["bad"], case["busy"], case["size"])
        queue = [{"no": no, "order": order} for no, order in case["queue"]]
        spoilt = {order for no, order in case["queue"] if no in press.bad}
        allowed = -(-len(queue) // size) + 2 * (size.bit_length() - 1) * len(spoilt)
        try:
            said = empty_queue(queue, press, size)
            if press.calls > allowed:
                raise Stop(f"{press.calls} calls, {allowed} allowed")
            answer = {"printed": press.printed, "aside": sorted(said["aside"]), "held": sorted(said["held"])}
        except Stop as why:
            answer = {"stopped": str(why)}
        print(json.dumps(answer, sort_keys=True))


main()
