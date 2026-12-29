import json

for _ in range(int(input())):
    case = json.loads(input())
    after = {}
    for address, answer in case["pages"].items():
        ways = {link["rel"]: link["href"] for link in answer.get("links", [])}
        after[address] = ways.get("next")
    chain = [case["start"]]
    while after[chain[-1]] is not None:
        chain.append(after[chain[-1]])
    photos = sum((case["pages"][a]["photos"] for a in chain), [])
    print(json.dumps({"asked": chain, "photos": photos}, sort_keys=True))
