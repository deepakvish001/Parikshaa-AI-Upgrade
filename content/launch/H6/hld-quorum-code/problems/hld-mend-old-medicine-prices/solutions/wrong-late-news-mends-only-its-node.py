class Reader:
    def __init__(self, r, answer, mend):
        self.r, self.answer, self.mend = r, answer, mend
        self.held = {}  # rid -> {node: the version it holds}
        self.best = {}  # rid -> (version, price)

    def start(self, rid):
        self.held[rid] = {}
        self.best[rid] = (0, 0)

    def reply(self, rid, node, version, price):
        held = self.held[rid]
        held[node] = version
        self.best[rid] = max(self.best[rid], (version, price))
        if len(held) < self.r:
            return
        top, top_price = self.best[rid]
        if len(held) == self.r:
            self.answer(rid, top, top_price)
        for other in (sorted(held) if len(held) == self.r else [node]):
            if held[other] < top:
                self.mend(rid, other, top, top_price)
                held[other] = top

    def close(self, rid):
        if len(self.held[rid]) < self.r:
            self.answer(rid, None, None)
        del self.held[rid], self.best[rid]


# ---- The program around your class. ----
def answer(rid, version, price):
    print(rid, "failed" if version is None else f"answer {price} v{version}")


def mend(rid, node, version, price):
    print(rid, "mend", node, "to", price, f"v{version}")


def main():
    q = int(input())
    reader = Reader(int(input()), answer, mend)
    for _ in range(q - 1):
        kind, rid, *rest = input().split()
        if kind == "start":
            reader.start(rid)
        elif kind == "close":
            reader.close(rid)
        else:
            reader.reply(rid, *[int(x) for x in rest])


main()
