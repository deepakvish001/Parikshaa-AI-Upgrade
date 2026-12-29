import json


def safe_order(steps):
    # TODO: steps that cannot be taken back wait as long as they can
    return {"order": [s["name"] for s in steps], "watch": [], "stuck": []}


def main():
    for _ in range(int(input())):
        print(json.dumps(safe_order(json.loads(input())), sort_keys=True))


main()
