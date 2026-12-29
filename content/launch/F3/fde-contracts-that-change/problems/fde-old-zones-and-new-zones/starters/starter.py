import json


def to_ours(record):
    # TODO: one form out of two versions
    return {"wagon": record["wagon"], "status": record.get("state"), "km_left": record.get("km_left"), "eta": record.get("eta"), "sealed": record.get("seal")}


def main():
    for _ in range(int(input())):
        print(json.dumps(to_ours(json.loads(input())), sort_keys=True))


main()
