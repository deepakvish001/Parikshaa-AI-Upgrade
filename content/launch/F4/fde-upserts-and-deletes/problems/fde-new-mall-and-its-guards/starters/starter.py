import json

POINTS_TO = {"client": [], "site": ["client"], "worker": ["boss"], "shift": ["site", "worker"]}


def parents(row):
    """The ids of the rows that must be in the database before this one."""
    return [row[field] for field in POINTS_TO[row["table"]] if row[field] is not None]


class Refused(Exception):
    pass


class Database:
    """The customer's side: it guards the links between the rows."""

    def __init__(self, rows):
        self.rows = {row["id"]: parents(row) for row in rows}
        self.refused = None

    def refuse(self, id):
        self.refused = self.refused or id
        raise Refused(id)

    def has(self, id):
        return id in self.rows

    def children(self, id):
        return [other for other, links in self.rows.items() if id in links]

    def save(self, row):
        if not all(self.has(p) for p in parents(row)):
            self.refuse(row["id"])
        self.rows[row["id"]] = parents(row)

    def delete(self, id):
        if not self.has(id) or self.children(id):
            self.refuse(id)
        del self.rows[id]


def load(db, save, delete):
    # TODO: save and delete in an order that is never refused
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        db = Database(case["rows"])
        try:
            held = load(db, case["save"], case["delete"])
        except Refused:
            held = []
        if db.refused is not None:
            print(json.dumps({"refused": db.refused}))
        else:
            print(json.dumps({"held": sorted(held), "rows": db.rows}, sort_keys=True))


main()
