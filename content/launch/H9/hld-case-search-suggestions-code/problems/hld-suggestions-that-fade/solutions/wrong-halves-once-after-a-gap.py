class Suggestions:
    def __init__(self, k, keep, period, spellings):
        self.k, self.keep, self.period = k, keep, period
        self.phrase_of = {s: phrase for phrase, all_of in spellings.items() for s in all_of}
        self.prefixes = {
            phrase: {s[:i] for s in all_of for i in range(1, len(s) + 1)}
            for phrase, all_of in spellings.items()
        }
        self.counts = {}  # phrase -> (count, the period in which it was right)
        self.blocked = set()
        self.lists = {}

    def count_at(self, phrase, today):
        """The count as it is today: halved once for each period since it was written down."""
        count, since = self.counts.get(phrase, (0, today))
        return count >> min(1, today - since)

    def searched(self, now, spelling):
        today = now // self.period
        phrase = self.phrase_of[spelling]
        self.counts[phrase] = (self.count_at(phrase, today) + 1, today)

    def block(self, phrase):
        self.blocked.add(phrase)

    def unblock(self, phrase):
        self.blocked.discard(phrase)

    def build(self, now):
        today = now // self.period
        ranked = []
        for phrase in self.counts:
            count = self.count_at(phrase, today)
            if count > 0 and phrase not in self.blocked:
                ranked.append((-count, phrase))
        self.lists = {}
        for _, phrase in sorted(ranked):
            for prefix in self.prefixes[phrase]:
                best = self.lists.setdefault(prefix, [])
                if len(best) < self.keep:
                    best.append(phrase)

    def suggest(self, prefix):
        ready = self.lists.get(prefix, [])
        return [phrase for phrase in ready if phrase not in self.blocked][:self.k]


# ---- The program around your class. ----
def main():
    q = int(input())
    k, keep, period, m = [int(x) for x in input().split()]
    spellings = {}
    for _ in range(m):
        words = input().split()
        spellings[words[0]] = words
    app = Suggestions(k, keep, period, spellings)
    for _ in range(q - 1 - m):
        kind, *rest = input().split()
        if kind == "search":
            app.searched(int(rest[0]), rest[1])
        elif kind == "block":
            app.block(rest[0])
        elif kind == "unblock":
            app.unblock(rest[0])
        elif kind == "build":
            app.build(int(rest[0]))
        else:
            print(" ".join(app.suggest(rest[0])) or "none")


main()
