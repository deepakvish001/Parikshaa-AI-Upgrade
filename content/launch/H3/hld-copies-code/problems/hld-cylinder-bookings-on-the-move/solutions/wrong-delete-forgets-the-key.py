class NewServer:
    def __init__(self, start):
        self.start = start
        self.news = {}          # key -> (number, value); value None is a delete
        self.arrived = set()    # numbers brought by change()

    def keep(self, number, key, value):
        if key not in self.news or number > self.news[key][0]:
            self.news[key] = (number, value)
            if value is None:
                del self.news[key]

    def page(self, rows):
        for key, number, value in rows:
            self.keep(number, key, value)

    def change(self, number, key, value):
        self.arrived.add(number)
        self.keep(number, key, value)

    def missing(self, last):
        return [n for n in range(self.start + 1, last + 1) if n not in self.arrived]

    def rows(self):
        return [(key, value) for key, (_, value) in sorted(self.news.items()) if value is not None]


# ---- The program around your class. ----
def main():
    q = int(input())
    old, log = {}, []                   # the old server: key -> (number, value), and all changes
    new, moved = None, False
    pages, landed, cursor, ended = [], set(), 0, False
    for _ in range(q):
        w = input().split()
        if w[0] in ("put", "del"):
            key, value = int(w[1]), int(w[2]) if w[0] == "put" else None
            log.append((key, value))
            if moved:
                new.change(len(log), key, value)
            elif value is None:
                old.pop(key, None)
            else:
                old[key] = (len(log), value)
        elif w[0] == "start":
            new = NewServer(len(log))
        elif w[0] == "read":
            keys = sorted(k for k in old if k > cursor)[:int(w[1])]
            pages.append([(k, *old[k]) for k in keys])
            if keys:
                cursor = keys[-1]
            if len(keys) < int(w[1]):
                ended = True
        elif w[0] == "land":
            landed.add(int(w[1]))
            new.page(list(pages[int(w[1]) - 1]))
        elif w[0] == "send":
            new.change(int(w[1]), *log[int(w[1]) - 1])
        elif w[0] == "switch":
            if not ended or len(landed) < len(pages):
                print("copy not done")
                continue
            gone = new.missing(len(log))
            moved = not gone
            print("switched" if moved else "missing " + " ".join(map(str, gone)))
        else:
            rows = new.rows() if moved else [(k, old[k][1]) for k in sorted(old)]
            print(" ".join(f"{k}={v}" for k, v in rows) or "-")


main()
