import json


class Memory:
    def __init__(self, habits, proof):
        self.habits, self.proof = set(habits), proof
        self.papers = {}
        self.fixes = {}

    def show(self, paper):
        self.papers[paper["id"]] = (paper["supplier"], dict(paper["fields"]))
        screen = {}
        for field, text in paper["fields"].items():
            mine = self.fixes.get((paper["id"], field))
            known = self.remembered(paper["supplier"], field, text)
            if mine is not None:
                screen[field] = {"value": mine[1], "by": "person"}
            elif known is not None:
                screen[field] = {"value": known, "by": "habit"}
            else:
                screen[field] = {"value": text, "by": "model"}
        return screen

    def fix(self, paper_id, field, value):
        supplier, fields = self.papers[paper_id]
        self.count = getattr(self, "count", 0) + 1
        old = self.fixes.pop((paper_id, field), None)
        if old is not None:
            self.fixes[paper_id, field, self.count] = old
        self.fixes[paper_id, field] = ((supplier, field, fields[field]), value)

    def remembered(self, supplier, field, text):
        if field not in self.habits or text is None:
            return None
        papers, last = {}, {}
        for when, (about, value) in enumerate(self.fixes.values()):
            if about == (supplier, field, text):
                papers[value] = papers.get(value, 0) + 1
                last[value] = when
        proven = [v for v in papers if papers[v] >= self.proof]
        return max(proven, key=lambda v: (papers[v], last[v]), default=None)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        memory = Memory(case["habits"], case["proof"])
        shown = []
        for event in case["events"]:
            if "show" in event:
                shown.append(memory.show(event["show"]))
            else:
                memory.fix(event["fix"]["id"], event["fix"]["field"], event["fix"]["value"])
        print(json.dumps(shown, sort_keys=True))


main()
