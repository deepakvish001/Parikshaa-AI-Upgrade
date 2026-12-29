import json


def log_steps(agent, events):
    # TODO: whose right is it, now?
    return [{"verdict": "run", "asked_by": "agent", "name": "agent"} for e in events if e["do"] == "step"]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        log = log_steps(case["agent"], case["events"])
        for row in log:
            if "whom" in row:
                row["whom"] = sorted(row["whom"])
        print(json.dumps(log, sort_keys=True))


main()
