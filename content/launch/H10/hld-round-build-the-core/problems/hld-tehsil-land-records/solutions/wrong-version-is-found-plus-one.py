class Down(Exception):
    pass


class Records:
    def __init__(self, nodes, copies, place):
        self.nodes, self.copies, self.place = nodes, copies, place
        self.most = copies // 2 + 1
        self.number = 0

    def homes(self, doc):
        first = self.place(doc)
        return [self.nodes[(first + i) % len(self.nodes)] for i in range(self.copies)]

    def put_all(self, homes, doc, version, text):
        """Puts to every one of these homes and counts those that confirmed."""
        sure = 0
        for home in homes:
            try:
                home.put(doc, version, text)
                sure += 1
            except Down:
                pass
        return sure

    def read(self, doc):
        answers = []
        for home in self.homes(doc):
            try:
                answers.append((home, home.get(doc) or (0, None)))
            except Down:
                pass
        if len(answers) < self.most:
            return None
        version, text = max((found for _, found in answers), key=lambda found: found[0])
        if version == 0:
            return 0, None
        behind = [home for home, found in answers if found[0] < version]
        sure = len(answers) - len(behind) + self.put_all(behind, doc, version, text)
        return (version, text) if sure >= self.most else None

    def save(self, doc, text, last):
        found = self.read(doc)
        if found is None:
            return "unavailable"
        if found[0] != last:
            return f"conflict {found[0]}"
        self.number = found[0] + 1
        sure = self.put_all(self.homes(doc), doc, self.number, text)
        return f"{'saved' if sure >= self.most else 'unsure'} {self.number}"


# ---- The program around your class: it plays the nodes, their deaths and the clerks. ----
class Node:
    def __init__(self):
        self.disk, self.dead, self.fate = {}, False, None

    def get(self, doc):
        if self.dead:
            raise Down()
        return self.disk.get(doc)

    def put(self, doc, version, text):
        if self.dead:
            raise Down()
        if self.fate != "before":
            self.disk[doc] = (version, text)
        if self.fate:
            self.dead, self.fate = True, None
            raise Down()


def main():
    q = int(input())
    count, copies = map(int, input().split())
    nodes = [Node() for _ in range(count)]
    records = Records(nodes[:], copies, lambda doc: sum(map(ord, doc)) % count)
    heard = {}
    for _ in range(q - 1):
        kind, *w = input().split()
        if kind == "read":
            found = records.read(w[1])
            if found is not None:
                heard[w[0], w[1]] = found[0]
            print(w[1], "unavailable" if found is None else f"{found[0]} {found[1] or '-'}")
        elif kind == "save":
            answer = records.save(w[1], None if w[2] == "-" else w[2], heard.get((w[0], w[1]), 0))
            if answer.split()[0] in ("saved", "conflict"):
                heard[w[0], w[1]] = int(answer.split()[1])
            print(w[1], answer)
        elif kind == "look":
            for i, node in enumerate(nodes):
                print(i, "dead" if node.dead else "alive", *(f"{d}={v[0]}" for d, v in sorted(node.disk.items())))
        elif kind == "die":
            nodes[int(w[0])].dead = True
        elif kind == "back":
            nodes[int(w[0])].dead, nodes[int(w[0])].fate = False, None
        else:
            nodes[int(w[0])].fate = kind


main()
