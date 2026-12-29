import json


def apply_update(ours, update):
    # TODO: missing, None and blank are three different things
    return {"record": {**ours, **update}, "changed": list(update), "ask": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        result = apply_update(case["ours"], case["update"])
        result = {"record": result["record"], "changed": sorted(result["changed"]), "ask": sorted(result["ask"])}
        print(json.dumps(result, sort_keys=True))


main()
