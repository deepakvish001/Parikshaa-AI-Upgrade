class Store:
    def save(self, record):
        raise NotImplementedError

    def close(self, saved):
        raise NotImplementedError


class Importer:
    def __init__(self, store):
        self._store = store

    def run(self, rows):
        saved = 0
        for row in rows:
            record = self.parse(row)
            if record:
                record = self.change(record)
            if record:
                self._store.save(record)
                saved += 1
        self._store.close(saved)
        return saved

    def parse(self, row):
        raise NotImplementedError

    def change(self, record):
        return record


class PlainImporter(Importer):
    def parse(self, row):
        return row


class PairImporter(Importer):
    def parse(self, row):
        parts = row.split("=")
        return ":".join(parts) if len(parts) == 2 and all(parts) else ""

    def run(self, rows):
        records = [r for r in map(self.parse, rows) if r]
        for record in records:
            self._store.save(record)
        self._store.close(len(records))
        return len(records)


# ---- The program around your classes. ----
class Notebook(Store):
    def __init__(self):
        self.words = []

    def save(self, record):
        self.words.append(record)

    def close(self, saved):
        self.words.append(f"closed-{saved}")


class FirstImporter(Importer):
    def parse(self, row):
        return row[0]


class TaggedImporter(PairImporter):
    def change(self, record):
        return "vip-" + record


class OnceImporter(PlainImporter):
    def __init__(self, store):
        super().__init__(store)
        self.seen = set()

    def change(self, record):
        if record in self.seen:
            return ""
        self.seen.add(record)
        return record


def main():
    store = Notebook()
    kinds = {"plain": PlainImporter(store), "pair": PairImporter(store), "first": FirstImporter(store),
             "tagged": TaggedImporter(store), "once": OnceImporter(store)}
    for _ in range(int(input())):
        kind, _k, *rows = input().split()
        store.words = []
        saved = kinds[kind].run(rows)
        print(saved, *store.words)


main()
