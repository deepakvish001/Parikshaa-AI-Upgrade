import json


def weigh(wagons, limit):
    # TODO: read each weight, whatever its type
    total = sum(w["kg"] for w in wagons)
    return {"total": total, "over": [], "unread": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        result = weigh(case["wagons"], case["limit"])
        result["over"] = sorted(result["over"])
        result["unread"] = sorted(result["unread"])
        print(json.dumps(result, sort_keys=True))


main()
