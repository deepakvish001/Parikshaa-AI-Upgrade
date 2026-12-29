import json

TABLE = {}
for sign in ("refused", 408, 429, 503):
    TABLE[(sign, True)] = TABLE[(sign, False)] = "again"
for sign in ("timeout", 500, 502, 504):
    TABLE[(sign, True)] = "again"
    TABLE[(sign, False)] = "check"


def verdict(call):
    sign = call["error"] if "error" in call else call["status"]
    harmless = call["method"] not in ("POST", "PATCH") or len(call.get("idem_key") or "") > 0
    return TABLE.get((sign, harmless), "fix")


for _ in range(int(input())):
    calls = json.loads(input())
    print(json.dumps({v: [c["id"] for c in calls if verdict(c) == v] for v in ("again", "check", "fix")}, sort_keys=True))
