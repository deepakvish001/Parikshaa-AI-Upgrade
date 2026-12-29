class Profile:
    def __init__(self, name, age, city):
        self.name, self.age, self.city = name, age, city


class Rule:
    def problem(self, profile):
        raise NotImplementedError


class ProfileStore:
    def put(self, profile):
        raise NotImplementedError


class NameRule(Rule):
    def __init__(self, least, most):
        pass  # TODO

    def problem(self, profile):
        return ""


class AgeRule(Rule):
    def __init__(self, least):
        pass

    def problem(self, profile):
        return ""


class ProfileService:
    # The old service: its rules are written inside save.
    def __init__(self, rules, store):
        self._store = store

    def check(self, profile):
        return []

    def save(self, profile):
        if len(profile.name) < 4:
            return ["short-name"]
        if len(profile.name) > 12:
            return ["long-name"]
        if profile.age < 21:
            return ["too-young"]
        self._store.put(profile)
        return []


# ---- The program around your classes. ----
class CityRule(Rule):
    def __init__(self, city):
        self.city = city

    def problem(self, profile):
        return "" if profile.city == self.city else "wrong-city"


class CountingStore(ProfileStore):
    def __init__(self):
        self.puts, self.last = 0, "-"

    def put(self, profile):
        self.puts += 1
        self.last = profile.name


def main():
    store = CountingStore()
    rules = []
    service = ProfileService(rules, store)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "name":
            rules.append(NameRule(int(a[0]), int(a[1])))
        elif name == "age":
            rules.append(AgeRule(int(a[0])))
        elif name == "city":
            rules.append(CityRule(a[0]))
        elif name == "clear":
            rules.clear()
        elif name == "open":
            service = ProfileService(rules, store)
        elif name == "stored":
            print(store.puts, store.last)
        else:
            profile = Profile(a[0], int(a[1]), a[2])
            problems = service.check(profile) if name == "check" else service.save(profile)
            print(" ".join(problems) or "ok")


main()
