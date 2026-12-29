import heapq
import json


class Breaker:
    def __init__(self, limit, rest):
        self.limit, self.rest = limit, rest
        self.state = "closed"

    def ask(self, now, call):
        return True  # TODO: refuse while the breaker is open

    def result(self, now, call, status):
        pass  # TODO: learn from it, unless it is old news


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        breaker = Breaker(case["limit"], case["rest"])
        running, refused, waited = [], [], 0
        for call, (at, takes, status) in enumerate(case["calls"]):
            while running and running[0][0] <= at:
                breaker.result(*heapq.heappop(running))
            if breaker.ask(at, call):
                heapq.heappush(running, (at + takes, call, status))
                waited += takes
            else:
                refused.append(call)
        print(json.dumps({"refused": refused, "waited": waited}, sort_keys=True))


main()
