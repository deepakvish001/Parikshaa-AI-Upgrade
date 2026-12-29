import json

for _ in range(int(input())):
    case = json.loads(input())
    jobs = [(j["at"] + (case["patience"] if j["kind"] == "notice" else 0), i, j["at"], j["id"]) for i, j in enumerate(case["jobs"])]
    out, now = [], 0
    while jobs:
        while True:
            used = sum(1 for s, _ in out if s // 60 == now // 60)
            free = case["limit"] - used
            here = [j for j in jobs if j[2] <= now]
            front = sorted(j for j in here if j[0] <= now)
            back = sorted((j for j in here if j[0] > now), key=lambda j: j[1])
            need = 1 if now % 60 + case["late"] >= 60 else case["kept"] + 1
            if front and free >= 1:
                pick = front[0]
            elif not front and back and free >= need:
                pick = back[0]
            else:
                break
            jobs.remove(pick)
            out.append([now, pick[3]])
        now += 1
    print(json.dumps(out))
