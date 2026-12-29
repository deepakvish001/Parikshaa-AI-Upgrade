import json


def settle(papers, ranks):
    newest = {}
    for paper in papers:
        old = newest.get(paper["kind"])
        if old is None or paper["revision"] > old["revision"]:
            newest[paper["kind"]] = paper

    def says(kind, field):
        paper = newest.get(kind)
        if paper is None:
            return set()
        for older in sorted((p for p in papers if p["kind"] == kind), key=lambda p: -p["revision"]):
            paper = older
            if any(found.get(field) is not None for found in older["readers"]):
                break
        values = {found.get(field) for found in paper["readers"]} - {None}
        return {v for v in values if " " + v + " " in " " + paper["text"] + " "}

    result = {}
    for field, rank in ranks.items():
        heard = [(kind, says(kind, field)) for kind in rank]
        heard = [(kind, values) for kind, values in heard if values]
        answer = {"value": None, "from": None, "against": []}
        if heard:
            answer["from"], first = heard[0]
            if len(first) == 1:
                answer["value"] = min(first)
                answer["against"] = [kind for kind, values in heard[1:] if values != first]
        result[field] = answer
    return result


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(settle(case["papers"], case["ranks"]), sort_keys=True))


main()
