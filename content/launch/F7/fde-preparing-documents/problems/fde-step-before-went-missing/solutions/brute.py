import json

for _ in range(int(input())):
    case = json.loads(input())
    size, overlap, parts = case["size"], case["overlap"], []
    for job in case["jobs"]:
        open_part = None
        for number, step in enumerate(job["steps"], 1):
            if open_part is not None and len(open_part) == size:
                open_part = [x for k, x in enumerate(open_part) if k >= size - overlap]
                parts.append({"job": job["job"], "from": number - overlap, "steps": open_part})
            elif open_part is None:
                open_part = []
                parts.append({"job": job["job"], "from": 1, "steps": open_part})
            open_part.append(step)
    print(json.dumps(parts, sort_keys=True))
