import json


def tidy_headers(pairs):
    groups = {}
    for name, value in pairs:
        groups.setdefault(name, []).append(value.strip(" \t"))
    out = {}
    for name, values in groups.items():
        name = name.lower()
        if name == "set-cookie":
            out[name] = values
        elif name in ("content-type", "content-length", "retry-after"):
            out[name] = values[0]
        else:
            out[name] = ", ".join(values)
    return out


def main():
    for _ in range(int(input())):
        print(json.dumps(tidy_headers(json.loads(input())["headers"]), sort_keys=True))


main()
