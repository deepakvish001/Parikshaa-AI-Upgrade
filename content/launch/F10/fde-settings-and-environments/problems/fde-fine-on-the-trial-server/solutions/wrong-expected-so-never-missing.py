import json


def compare(trial, live, may_differ, must_differ):
    def flat(section, before, out):
        for name, value in section.items():
            if isinstance(value, dict):
                flat(value, before + name + ".", out)
            else:
                out[before + name] = value
        return out

    def covered(path, entries):
        return any(path == e or path.startswith(e + ".") for e in entries)

    a, b, found = flat(trial, "", {}), flat(live, "", {}), []
    for path in set(a) | set(b):
        if covered(path, may_differ) and (path not in a or path not in b):
            what = None
        elif path not in b:
            what = "only_trial"
        elif path not in a:
            what = "only_live"
        elif json.dumps(a[path]) == json.dumps(b[path]):
            what = "same" if covered(path, must_differ) else None
        else:
            what = None if covered(path, may_differ) or covered(path, must_differ) else "differs"
        if what:
            found.append({"at": path, "what": what})
    return found


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        found = compare(case["trial"], case["live"], case["may_differ"], case["must_differ"])
        print(json.dumps(sorted(found, key=lambda f: (f["at"], f["what"])), sort_keys=True))


main()
