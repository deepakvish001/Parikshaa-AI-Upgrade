import json


class Surge:
    def __init__(self, window, hold, step, cap, near):
        self.window, self.hold, self.step, self.cap, self.near = window, hold, step, cap, near
        self.price = {area: 100 for area in near}
        self.cabs = {}        # cab: (at, area)
        self.asked = {}       # (area, rider): last time
        self.promised = {}    # (area, rider): (time, percent)

    def ping(self, now, at, cab, area):
        if cab not in self.cabs or at >= self.cabs[cab][0]:
            self.cabs[cab] = (at, area)

    def ask(self, now, area, rider):
        who = (area, rider)
        self.asked[who] = now
        if who not in self.promised or now >= self.promised[who][0] + self.hold:
            self.promised[who] = (now, self.price[area])
        self.promised[who] = (now, self.promised[who][1])
        return self.promised[who][1]

    def mix(self, places):
        """Counts by area, its own twice and each neighbour's once."""
        own = {area: 0 for area in self.near}
        for area in places:
            own[area] += 1
        return {area: 2 * own[area] + sum(own[b] for b in self.near[area]) for area in own}

    def tick(self, now):
        old = now - self.window
        demand = self.mix(area for (area, _), t in self.asked.items() if t > old)
        supply = self.mix(area for at, area in self.cabs.values() if at > old and area is not None)
        for area in self.near:
            target = 100
            if demand[area] > supply[area]:
                target = self.cap
                if supply[area]:
                    target = min(target, 100 * demand[area] // supply[area])
            distance = target - self.price[area]
            move = min(self.step, (abs(distance) + 1) // 2)
            self.price[area] += move if distance > 0 else -move
        return dict(self.price)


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
