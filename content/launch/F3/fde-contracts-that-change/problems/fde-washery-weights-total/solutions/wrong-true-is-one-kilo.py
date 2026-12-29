import json


def read_kg(value):
    if isinstance(value, int):
        return int(value)
    if isinstance(value, str):
        digits = value.strip().replace(",", "")
        if digits and all(c in "0123456789" for c in digits):
            return int(digits)
    return None


def weigh(wagons, limit):
    total, over, unread = 0, [], []
    for wagon in wagons:
        kg = read_kg(wagon.get("kg"))
        if kg is None:
            unread.append(wagon["no"])
            continue
        total += kg
        if kg > limit:
            over.append(wagon["no"])
    return {"total": total, "over": over, "unread": unread}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        result = weigh(case["wagons"], case["limit"])
        result["over"] = sorted(result["over"])
        result["unread"] = sorted(result["unread"])
        print(json.dumps(result, sort_keys=True))


main()
