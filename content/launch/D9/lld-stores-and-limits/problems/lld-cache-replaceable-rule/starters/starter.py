class EvictionRule:
    def added(self, key):
        raise NotImplementedError

    def used(self, key):
        raise NotImplementedError

    def removed(self, key):
        raise NotImplementedError

    def choose(self):
        raise NotImplementedError


class OldestFirst(EvictionRule):
    def added(self, key):
        pass  # TODO

    def used(self, key):
        pass

    def removed(self, key):
        pass

    def choose(self):
        return ""


class LeastRecent(EvictionRule):
    def added(self, key):
        pass

    def used(self, key):
        pass

    def removed(self, key):
        pass

    def choose(self):
        return ""


class LeastUsed(EvictionRule):
    def added(self, key):
        pass

    def used(self, key):
        pass

    def removed(self, key):
        pass

    def choose(self):
        return ""


class Cache:
    def __init__(self, capacity, rule):
        pass

    def get(self, key):
        return ""

    def put(self, key, value):
        return ""

    def remove(self, key):
        return False

    def keys(self):
        return []

    def resize(self, capacity):
        return []

    def set_rule(self, rule):
        pass


# ---- The program around your classes. ----
class LongestName(EvictionRule):
    calls = []

    def __init__(self):
        self.known = set()

    def added(self, key):
        self.calls.append("+" + key)
        self.known.add(key)

    def used(self, key):
        self.calls.append("*" + key)

    def removed(self, key):
        self.calls.append("-" + key)
        self.known.discard(key)

    def choose(self):
        self.calls.append("?")
        return min(self.known, key=lambda key: (-len(key), key))


def main():
    kinds = {"oldest": OldestFirst, "recent": LeastRecent, "used": LeastUsed, "longest": LongestName}
    caches = {}
    for _ in range(int(input())):
        what, *w = input().split()
        cache = caches.get(w[0]) if w else None
        if what == "cache":
            caches[w[0]] = Cache(int(w[1]), kinds[w[2]]())
        elif what == "rule":
            cache.set_rule(kinds[w[1]]())
        elif what == "put":
            print(cache.put(w[1], w[2]) or "-")
        elif what == "get":
            print(cache.get(w[1]) or "none")
        elif what == "remove":
            print("yes" if cache.remove(w[1]) else "no")
        else:
            if what == "calls":
                words = LongestName.calls
            else:
                words = cache.keys() if what == "keys" else cache.resize(int(w[1]))
            print(" ".join(words) or "-")
            words.clear()


main()
