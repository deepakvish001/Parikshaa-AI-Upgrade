import json


def pieces(job):
    if job["kind"] == "status":
        return ["?"]
    if job["kind"] == "voice":
        return [s for s in range(job["seconds"]) if s % 30 == 0 for _ in range(5)]
    text, parts = job["text"], []
    one, many = (160, 153) if max(map(ord, text)) <= 127 else (70, 67)
    if len(text) <= one:
        return [text]
    while text:
        parts.append(text[:many])
        text = text[many:]
    return parts


for _ in range(int(input())):
    case = json.loads(input())
    minutes, out = [[]], []
    for job in case["jobs"]:
        p = pieces(job)
        if len(p) > case["per_minute"]:
            out.append([len(p), None])
            continue
        if len(minutes[-1] + p) > case["per_minute"]:
            minutes.append([])
        minutes[-1] += p
        out.append([len(p), len(minutes)])
    print(json.dumps(out))
