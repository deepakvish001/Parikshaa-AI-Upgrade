import json


def health(machine, now, limits):
    def recent(at, limit):
        return at is not None and now - at <= limit

    if machine["set_up"]:
        alive = recent(machine["beat"], limits["beat"])
    else:
        alive = recent(machine["started"], limits["start"])
    waits_for = []
    for name in sorted(machine["links"]):
        link = machine["links"][name]
        if link["must"] and not recent(link["ok_at"], limits["link"]):
            waits_for.append(name)
    alive = alive and not waits_for
    ready = alive and machine["set_up"] and not machine["leaving"]
    return {"alive": alive, "ready": ready, "waits_for": waits_for}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(health(case["machine"], case["now"], case["limits"]), sort_keys=True))


main()
