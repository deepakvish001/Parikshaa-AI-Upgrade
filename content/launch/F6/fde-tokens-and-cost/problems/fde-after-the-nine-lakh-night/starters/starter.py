import json


class SpendGuard:
    def __init__(self, soft, hard, tell):
        self.soft, self.hard, self.tell = soft, hard, tell


    def allow(self, day, worst):
        # TODO: your code here
        return True

    def spent(self, day, cost):
        # TODO: your code here
        pass


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        told, allowed = [], []
        guard = SpendGuard(case["soft"], case["hard"], lambda kind, day, total: told.append([kind, day, total]))
        for kind, day, amount in case["events"]:
            if kind == "ask":
                allowed.append(guard.allow(day, amount))
            else:
                guard.spent(day, amount)
        print(json.dumps({"allowed": allowed, "told": told}, sort_keys=True))


main()
