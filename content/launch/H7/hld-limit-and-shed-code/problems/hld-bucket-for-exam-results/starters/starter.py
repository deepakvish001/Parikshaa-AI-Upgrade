class Buckets:
    def __init__(self, size, tokens, seconds):
        # TODO: the settings, and what you keep for each student
        pass

    def ask(self, user, now, cost):
        return 0


# ---- The program around your class. ----
def main():
    q = int(input())
    buckets = Buckets(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        _, now, user, cost = input().split()
        wait = buckets.ask(user, int(now), int(cost))
        print(user, "served" if wait == 0 else f"wait {wait}")


main()
