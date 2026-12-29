class Phone:
    def __init__(self, me, p):
        self.me, self.p = me, p
        self.versions = []

    def edit(self, dish):
        counts = [0] * self.p
        for _, known in self.versions:
            counts = [max(a, b) for a, b in zip(counts, known)]
        counts[self.me] += 1
        self.versions = [(dish, counts)]

    def older(self, a, b):
        return a != b and all(x <= y for x, y in zip(a, b))

    def receive(self, versions):
        both = list(self.versions)
        for version in versions:
            if version not in both:
                both.append(version)
        fresh = [v for v in versions if not any(self.older(v[1], other[1]) for other in both)]
        self.versions = fresh or self.versions

    def held(self):
        return self.versions


# ---- The program around your class. ----
def main():
    q = int(input())
    p = int(input())
    phones = [Phone(i, p) for i in range(p)]
    messages = {}
    for _ in range(q - 1):
        kind, i, word = input().split()
        phone = phones[int(i)]
        if kind == "send":
            messages[word] = [(dish, list(counts)) for dish, counts in phone.held()]
            continue
        if kind == "edit":
            phone.edit(word)
        else:
            phone.receive([(dish, list(counts)) for dish, counts in messages[word]])
        rows = sorted((list(counts), dish) for dish, counts in phone.held())
        print(i, " | ".join(dish + " " + ",".join(map(str, counts)) for counts, dish in rows) or "nothing")


main()
