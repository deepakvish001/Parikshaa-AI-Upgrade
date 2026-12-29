import sys
import hashlib
import json


def mark(text):
    """The fingerprint of a text."""
    return hashlib.sha256(text.encode()).hexdigest()[:16]


class Index:
    """The search index: it keeps the rows and writes down what is done to them."""

    def __init__(self, parts):
        self.table = {p["id"]: [p["manual"], p["page"], mark(p["text"]), vector_of(p["text"])] for p in parts}
        self.log = {"put": [], "set_page": [], "deleted": []}

    def rows(self):
        return {i: {"manual": r[0], "page": r[1], "mark": r[2]} for i, r in self.table.items()}

    def put(self, id, manual, page, mark, vector):
        self.table[id] = [manual, page, mark, vector]
        self.log["put"].append(id)

    def set_page(self, id, page):
        self.table[id][1] = page
        self.log["set_page"].append(id)

    def delete(self, id):
        del self.table[id]
        self.log["deleted"].append(id)


def vector_of(text):
    return "%d:%s" % (len(text), text[-6:])


class Service:
    """The embedding service: it counts what you pay for."""

    def __init__(self, batch):
        self.batch, self.calls, self.texts = batch, 0, 0

    def embed(self, texts):
        if not 1 <= len(texts) <= self.batch:
            sys.exit("embed takes 1 to %d texts, not %d" % (self.batch, len(texts)))
        self.calls += 1
        self.texts += len(texts)
        return [vector_of(x) for x in texts]


def update_index(index, embed, tonight, batch):
    # TODO: pay only for what has changed, and delete only what is really gone
    return


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        index, service = Index(case["index"]), Service(case["batch"])
        update_index(index, service.embed, case["tonight"], case["batch"])
        out = {name: sorted(ids) for name, ids in index.log.items()}
        out.update(calls=service.calls, texts=service.texts, index={i: [r[0], r[1], r[3]] for i, r in index.table.items()})
        print(json.dumps(out, sort_keys=True))


main()
