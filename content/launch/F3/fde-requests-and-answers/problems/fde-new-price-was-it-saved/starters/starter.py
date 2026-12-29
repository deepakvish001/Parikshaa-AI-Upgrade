import json


def after_save(flat, change, status, body):
    # TODO: which record does the screen show now?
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
