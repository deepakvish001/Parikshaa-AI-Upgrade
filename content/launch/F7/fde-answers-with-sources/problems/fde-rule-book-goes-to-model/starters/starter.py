import json


def number_sources(question, passages, limit):
    # TODO: clean, take, number
    return {"prompt": None, "sources": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(number_sources(case["question"], case["passages"], case["limit"]), sort_keys=True))


main()
