import json
import re

WORDS = {"true": True, "yes": True, "on": True, "1": True, "false": False, "no": False, "off": False, "0": False}


def one(rule, text):
    kind = rule["type"]
    if kind == "whole":
        if not re.fullmatch(r" *-?[0-9]+ *", text):
            return "not_whole", None
        v = int(text)
        return (None, v) if sorted([rule["min"], v, rule["max"]])[1] == v else ("out_of_range", None)
    if kind == "yesno":
        v = WORDS.get(text.strip(" ").casefold())
        return ("not_yesno", None) if v is None else (None, v)
    if kind == "choice":
        v = text.strip(" ")
        return (None, v) if rule["among"].count(v) else ("not_allowed", None)
    return None, re.findall(r"[^ ,](?:[^,]*[^ ,])?", text)


for _ in range(int(input())):
    case = json.loads(input())
    values, troubles = {}, []
    for rule in case["rules"]:
        if rule["name"] in case["env"]:
            what, v = one(rule, case["env"][rule["name"]])
            if what:
                troubles.append({"name": rule["name"], "what": what})
            else:
                values[rule["name"]] = v
    print(json.dumps({"values": values, "troubles": troubles}, sort_keys=True))
