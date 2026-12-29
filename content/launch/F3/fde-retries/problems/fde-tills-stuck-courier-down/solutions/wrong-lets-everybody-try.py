import heapq
import json


class Breaker:
    def __init__(self, limit, rest):
        self.limit, self.rest = limit, rest
        self.state, self.failures = "closed", 0
        self.opened_at, self.openings = 0, 0
        self.age = {}

    def ask(self, now, call):
        if self.state == "half-open":
            self.age[call] = self.openings
            return True
        if self.state == "open":
            if now < self.opened_at + self.rest:
                return False
            self.state = "half-open"
        self.age[call] = self.openings
        return True

    def result(self, now, call, status):
        if self.age.pop(call) != self.openings:
            return
        if status != 0 and status < 500:
            self.state, self.failures = "closed", 0
            return
        self.failures += 1
        if self.state == "half-open" or self.failures >= self.limit:
            self.state, self.failures = "open", 0
            self.opened_at = now
            self.openings += 1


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
