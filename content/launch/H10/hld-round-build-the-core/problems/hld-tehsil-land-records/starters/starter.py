class Down(Exception):
    pass


class Records:
    def __init__(self, nodes, copies, place):
        self.nodes, self.copies, self.place = nodes, copies, place

    def read(self, doc):
        # TODO
        return None

    def save(self, doc, text, last):
        return "unavailable"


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
