import json


def plan_minutes(jobs, per_minute):
    def price(job):
        if job["kind"] == "status":
            return 1
        if job["kind"] == "voice":
            return 5 * ((job["seconds"] + 29) // 30)
        text = job["text"]
        one, many = (160, 153) if text.isascii() else (70, 67)
        return 1 if len(text) <= one else (len(text) + many - 1) // many

    plan, minute, used = [], 1, 0
    for job in jobs:
        units = price(job)
        if units > per_minute:
            plan.append([units, None])
            continue
        if used + units > per_minute:
            minute, used = minute + 1, 0
        used += units
        plan.append([units, minute])
    return plan


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan_minutes(case["jobs"], case["per_minute"])))


main()
