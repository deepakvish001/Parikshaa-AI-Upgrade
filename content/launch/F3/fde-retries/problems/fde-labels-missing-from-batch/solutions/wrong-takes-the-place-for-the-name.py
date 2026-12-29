import sys
import json


class Courier:
    """The courier's side: it follows the notes of the case and mixes the order of the results."""

    def __init__(self, case):
        self.size, self.parts, self.calls = case["size"], case["parts"], case["calls"]
        self.sent, self.asked = [], {}

    def labels(self, group):
        if not 1 <= len(group) <= self.size:
            sys.exit("a call with %d references, 1 to %d are allowed" % (len(group), self.size))
        if len(self.sent) >= 5000:
            sys.exit("more than 5000 calls: does your loop end?")
        self.sent.append(list(group))
        whole = self.calls.get(str(len(self.sent)))
        if whole is not None:
            return {"status": whole}
        results = []
        for ref in group:
            k = self.asked.get(ref, 0)
            self.asked[ref] = k + 1
            plan = self.parts.get(ref, [])
            status = plan[k] if k < len(plan) else 200
            if status == 200:
                results.append({"ref": ref, "status": 200, "label": "L-" + ref})
            elif status is not None:
                results.append({"ref": ref, "status": status})
        return {"status": 200, "results": results[1:][::-1] + results[:1]}


def get_labels(courier, refs, size, rounds):
    again = {None, 0, 429, 500, 502, 503, 504}
    labels, failed = {}, {}
    pending = list(dict.fromkeys(refs))
    for _ in range(rounds):
        still = []
        for i in range(0, len(pending), size):
            group = pending[i:i + size]
            answer = courier.labels(group)
            parts = dict(zip(group, answer.get("results", [])))
            for r, p in parts.items():
                if p["status"] == 200:
                    p["label"] = "L-" + r
            for ref in group:
                part = parts.get(ref, {}) if answer["status"] == 200 else answer
                status = part.get("status")
                if status == 200:
                    labels[ref] = part["label"]
                    failed.pop(ref, None)
                    continue
                failed[ref] = status
                if status in again:
                    still.append(ref)
        pending = still
    return {"labels": labels, "failed": failed}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        courier = Courier(case)
        result = get_labels(courier, case["refs"], case["size"], case["rounds"])
        print(json.dumps({"result": result, "sent": courier.sent}, sort_keys=True))


main()
