import json


def read_log(text):
    # TODO: save every whole record, and note the damaged lines
    return [], []


def main():
    for _ in range(int(input())):
        records, damaged = read_log(json.loads(input())["text"])
        print(json.dumps({"records": records, "damaged": damaged}, sort_keys=True))


main()
