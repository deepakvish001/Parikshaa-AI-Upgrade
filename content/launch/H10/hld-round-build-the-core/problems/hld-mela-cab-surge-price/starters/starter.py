import json


class Surge:
    def __init__(self, window, hold, step, cap, near):
        # TODO: the settings, and what must be remembered
        self.near = near

    def ping(self, now, at, cab, area):
        pass

    def ask(self, now, area, rider):
        return 100

    def tick(self, now):
        return {area: 100 for area in self.near}


# ---- The program around your class: it plays the riders and the slow network of the cabs. ----
def main():
    q = int(input())
    surge = Surge(**json.loads(input()))
    for _ in range(q - 1):
        kind, now, *w = input().split()
        if kind == "ping":
            surge.ping(int(now), int(w[0]), w[1], None if w[2] == "-" else w[2])
        elif kind == "ask":
            print(w[1], surge.ask(int(now), w[0], w[1]))
        else:
            prices = surge.tick(int(now))
            print("tick", now, *(f"{area}={prices[area]}" for area in sorted(prices)))


main()
