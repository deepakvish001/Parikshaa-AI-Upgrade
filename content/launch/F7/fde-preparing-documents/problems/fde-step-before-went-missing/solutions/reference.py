import json


def cut_jobs(jobs, size, overlap):
    parts = []
    for job in jobs:
        steps = job["steps"]
        for start in range(0, len(steps), size - overlap):
            parts.append({"job": job["job"], "from": start + 1, "steps": steps[start:start + size]})
            if start + size >= len(steps):
                break
    return parts


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(cut_jobs(case["jobs"], case["size"], case["overlap"]), sort_keys=True))


main()
