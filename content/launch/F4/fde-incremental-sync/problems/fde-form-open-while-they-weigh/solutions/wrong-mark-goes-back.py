import sys
import json


class Log:
    def __init__(self, entries):
        self.entries, self.now, self.asked = entries, 0, 0

    def since(self, minute):
        self.asked += 1
        if self.asked > 100:
            sys.exit("more than 100 calls of since in one run: does your loop end?")
        return [{k: v for k, v in e.items() if k != "saved_at"} for e in self.entries if e["saved_at"] <= self.now and e["opened_at"] >= minute]


class Portal:
    def __init__(self, held):
        self.held, self.got, self.asked = held, [], 0

    def revs(self, lots):
        self.asked += 1
        if self.asked > 1:
            sys.exit("portal.revs was called more than once in a run")
        return {lot: self.held[lot] for lot in lots if lot in self.held}

    def put(self, entry):
        self.held[entry["lot"]] = entry["rev"]
        self.got.append([entry["lot"], entry["rev"], entry["bags"]])


def send_with_overlap(log, portal, mark, overlap):
    newest = {}
    entries = log.since(mark - overlap)
    mark = max([e["opened_at"] for e in entries], default=mark)
    for e in entries:
        if e["lot"] not in newest or e["rev"] > newest[e["lot"]]["rev"]:
            newest[e["lot"]] = e
    held = portal.revs(list(newest))
    for lot, e in newest.items():
        if e["rev"] > held.get(lot, 0):
            portal.put(e)
    return mark


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        log, portal, mark, out = Log(case["entries"]), Portal(case["portal"]), case["mark"], []
        for now in case["runs"]:
            log.now, log.asked, portal.asked, portal.got = now, 0, 0, []
            mark = send_with_overlap(log, portal, mark, case["overlap"])
            out.append({"put": sorted(portal.got), "mark": mark})
        print(json.dumps(out, sort_keys=True))


main()
