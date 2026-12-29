import json


def cost(messages):
    """How many tokens these messages need."""
    return sum(3 + (len(m["content"]) + 3) // 4 for m in messages)


def fit(system, turns, limit, cost):
    # TODO: keep as much of the end of the chat as fits, and carry the facts
    return None


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(fit(case["system"], case["turns"], case["limit"], cost), sort_keys=True))


main()
