from collections import deque


class RetryBudget:
    def __init__(self, percent, spare, window):
        # TODO: the settings, and what you must remember
        pass

    def first(self, now):
        pass

    def may_retry(self, now):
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
