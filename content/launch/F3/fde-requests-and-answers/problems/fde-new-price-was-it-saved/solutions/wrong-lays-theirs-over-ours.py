import json


def after_save(flat, change, status, body):
    if status == 200:
        return {**flat, **change, **json.loads(body)}
    if status == 204:
        return {**flat, **change}
    return flat


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        flat, screens = case["flat"], []
        for save in case["saves"]:
            flat = after_save(dict(flat), save["change"], save["status"], save["body"])
            screens.append(dict(flat))
        print(json.dumps({"screens": screens}, sort_keys=True))


main()
