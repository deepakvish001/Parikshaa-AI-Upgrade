import json

NOT_DONE = {"refused", 408, 429, 503}
UNKNOWN = {"timeout", 500, 502, 504}
HARMLESS = {"GET", "PUT", "DELETE"}


def sort_failures(calls):
    out = {"again": [], "check": [], "fix": []}
    for call in calls:
        failure = call.get("error") or call["status"]
        if failure in NOT_DONE:
            group = "again"
        elif failure == "timeout" or failure >= 500:
            safe = call["method"] in HARMLESS or call.get("idem_key")
            group = "again" if safe else "check"
        else:
            group = "fix"
        out[group].append(call["id"])
    return out


def main():
    for _ in range(int(input())):
        print(json.dumps(sort_failures(json.loads(input())), sort_keys=True))


main()
