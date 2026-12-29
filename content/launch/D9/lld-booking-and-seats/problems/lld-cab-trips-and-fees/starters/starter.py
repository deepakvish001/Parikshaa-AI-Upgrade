class MatchRule:
    def score(self, distance, trips):
        raise NotImplementedError


class CabService:
    def __init__(self, rule):
        pass  # TODO

    def add_cab(self, cab, x, y):
        return False

    def request(self, rider, x, y, now):
        return 0

    def arrive(self, trip):
        return False

    def start(self, trip):
        return False

    def finish(self, trip, x, y):
        return 0

    def cancel(self, trip, now):
        return 0

    def give_up(self, trip, now):
        return False

    def show(self, trip):
        return ""

    def owes(self, rider):
        return 0


# ---- The program around your classes. ----
class Near(MatchRule):
    def score(self, distance, trips):
        return distance


class Fair(MatchRule):
    def __init__(self, k):
        self.k = k

    def score(self, distance, trips):
        return distance + self.k * trips


def main():
    services = [CabService(Near())]
    service = services[0]
    for _ in range(int(input())):
        name, *rest = input().split()
        a = [int(x) if x.isdigit() else x for x in rest]
        if name in ("near", "fair"):
            service = CabService(Near() if name == "near" else Fair(a[0]))
            services.append(service)
        elif name == "use":
            service = services[a[0] - 1]
        elif name in ("cab", "arrive", "start", "giveup"):
            call = {"cab": service.add_cab, "giveup": service.give_up}.get(name) or getattr(service, name)
            print("yes" if call(*a) else "no")
        else:
            print(getattr(service, name)(*a))


main()
