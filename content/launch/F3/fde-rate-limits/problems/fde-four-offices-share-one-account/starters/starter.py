import json


class Sharer:
    # TODO: remember what waits and what each office has sent
    def __init__(self, limit, offices):
        self.offices = offices
    def minute(self, new):
        return {o["name"]: 0 for o in self.offices}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        sharer = Sharer(case["limit"], case["offices"])
        print(json.dumps([sharer.minute(new) for new in case["minutes"]], sort_keys=True))


main()
