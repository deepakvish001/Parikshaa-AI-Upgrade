def cut_jobs(jobs, size, overlap):
    every = [(job["job"], k + 1, step) for job in jobs for k, step in enumerate(job["steps"])]
    parts = []
    for start in range(0, len(every), size - overlap):
        piece = every[start:start + size]
        parts.append({"job": piece[0][0], "from": piece[0][1], "steps": [x[2] for x in piece]})
        if start + size >= len(every):
            break
    return parts


import json
for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(cut_jobs(case["jobs"], case["size"], case["overlap"]), sort_keys=True))
