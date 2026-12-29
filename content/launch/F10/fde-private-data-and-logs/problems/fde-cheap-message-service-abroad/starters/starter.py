import json


def pick_service(fields, services, kinds, allowed, home):
    # TODO: the cheapest service whose every place is allowed
    return {"service": None, "why_not": {}}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        out = pick_service(c["fields"], c["services"], c["kinds"], c["allowed"], c["home"])
        print(json.dumps(out, sort_keys=True))


main()
