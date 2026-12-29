import json


def read_env(rules, env):
    values, troubles = {}, []
    for rule in rules:
        name, kind = rule["name"], rule["type"]
        if name not in env:
            continue
        text, what, value = env[name].strip(), None, None
        if kind == "whole":
            digits = text[1:] if text.startswith("-") else text
            if digits == "" or any(c not in "0123456789" for c in digits):
                what = "not_whole"
            else:
                value = int(text)
                if not rule["min"] <= value <= rule["max"]:
                    what = "out_of_range"
        elif kind == "yesno":
            word = text.lower()
            if word in ("true", "yes", "on", "1"):
                value = True
            elif word in ("false", "no", "off", "0"):
                value = False
            else:
                what = "not_yesno"
        elif kind == "choice":
            value = text
            if text.lower() not in [a.lower() for a in rule["among"]]:
                what = "not_allowed"
        else:
            value = [part.strip() for part in text.split(",") if part.strip()]
        if what:
            troubles.append({"name": name, "what": what})
        else:
            values[name] = value
    return {"values": values, "troubles": troubles}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_env(case["rules"], case["env"]), sort_keys=True))


main()
