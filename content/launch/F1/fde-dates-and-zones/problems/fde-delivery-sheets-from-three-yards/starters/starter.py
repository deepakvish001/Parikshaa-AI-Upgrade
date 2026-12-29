import json
from datetime import date


def read_column(sent_on, cells):
    # TODO: which order fits the whole sheet?
    return {"order": "broken", "dates": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_column(case["sent_on"], case["cells"]), sort_keys=True))


main()
