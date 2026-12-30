from collections import deque


class RetryBudget:
    def __init__(self, percent, spare, window):
        self.percent, self.spare, self.window = percent, spare, window
        self.calls = deque()
        self.used = deque()

    def first(self, now):
        self.calls.append(now)

    def may_retry(self, now):
        for times in (self.calls, self.used):
            while times and now - times[0] >= self.window:
                times.popleft()
        allowed = max(self.spare, len(self.calls) * self.percent // 100)
        if len(self.used) >= allowed:
            return False
        self.used.append(now)
        self.calls.append(now)
        return True


# ---- The program around your class. ----
def main():
    q = int(input())
    budget = RetryBudget(*[int(x) for x in input().split()])
    stopped = set()
    for _ in range(q - 1):
        kind, now, name = input().split()
        if kind == "pay":
            budget.first(int(now))
        elif name not in stopped:
            again = budget.may_retry(int(now))
            if not again:
                stopped.add(name)
            print(name, "retry" if again else "stop")


main()
