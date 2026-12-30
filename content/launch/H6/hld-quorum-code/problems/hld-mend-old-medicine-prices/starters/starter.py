class Reader:
    def __init__(self, r, answer, mend):
        # TODO: keep what you need
        pass

    def start(self, rid):
        pass

    def reply(self, rid, node, version, price):
        pass

    def close(self, rid):
        pass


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
