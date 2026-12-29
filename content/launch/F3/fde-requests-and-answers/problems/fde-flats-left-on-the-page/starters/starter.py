import json


def page_after(old, status, body):
    # TODO: decide what the page shows now
    return 0


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        page, shown = case["old"], []
        for answer in case["answers"]:
            page = page_after(page, answer["status"], answer["body"])
            shown.append(page)
        print(json.dumps({"shown": shown}, sort_keys=True))


main()
