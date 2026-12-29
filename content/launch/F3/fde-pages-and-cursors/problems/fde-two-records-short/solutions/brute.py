import json

for _ in range(int(input())):
    case = json.loads(input())
    ticked = {row["no"] for row in case["copy"]}
    left = {kind: sorted(no for no in case[name] if no not in ticked) for kind, name in (("lost", "museum"), ("closed", "closed"))}
    print(json.dumps(left, sort_keys=True))
