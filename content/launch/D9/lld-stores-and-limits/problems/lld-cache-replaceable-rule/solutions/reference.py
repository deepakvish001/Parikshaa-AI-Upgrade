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
    def __init__(self):
        self._row = {}  # a dict keeps the order in which keys came

    def added(self, key):
        self._row[key] = True

    def used(self, key):
        pass

    def removed(self, key):
        del self._row[key]

    def choose(self):
        return next(iter(self._row))


class LeastRecent(EvictionRule):
    def __init__(self):
        self._row = {}

    def added(self, key):
        self._row[key] = True

    def used(self, key):
        del self._row[key]
        self._row[key] = True

    def removed(self, key):
        del self._row[key]

    def choose(self):
        return next(iter(self._row))


class LeastUsed(EvictionRule):
    def __init__(self):
        self._moment = 0
        self._uses = {}
        self._last = {}

    def added(self, key):
        self._uses[key] = 0
        self.used(key)

    def used(self, key):
        self._moment += 1
        self._uses[key] += 1
        self._last[key] = self._moment

    def removed(self, key):
        del self._uses[key]
        del self._last[key]

    def choose(self):
        return min(self._last, key=lambda key: (self._uses[key], self._last[key]))


class Cache:
    def __init__(self, capacity, rule):
        self._capacity = capacity
        self._rule = rule
        self._values = {}

    def get(self, key):
        if key not in self._values:
            return ""
        self._rule.used(key)
        return self._values[key]

    def put(self, key, value):
        if key in self._values:
            self._values[key] = value
            self._rule.used(key)
            return ""
        left = self._evict() if len(self._values) >= self._capacity else ""
        self._values[key] = value
        self._rule.added(key)
        return left

    def remove(self, key):
        if key not in self._values:
            return False
        self._drop(key)
        return True

    def keys(self):
        return list(self._values)

    def resize(self, capacity):
        self._capacity = capacity
        left = []
        while len(self._values) > capacity:
            left.append(self._evict())
        return left

    def set_rule(self, rule):
        self._rule = rule
        for key in self._values:
            rule.added(key)

    def _evict(self):
        key = self._rule.choose()
        self._drop(key)
        return key

    def _drop(self, key):
        del self._values[key]
        self._rule.removed(key)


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
