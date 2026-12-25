import json


def main():
    book = json.loads(input())
    parts = input().split()[1:]
    refs = {}

    def walk(x, path):
        refs[path] = x
        items = x.items() if isinstance(x, dict) else enumerate(x)
        for key, v in items:
            if isinstance(v, (dict, list)):
                walk(v, str(key) if path == "." else path + "." + str(key))

    walk(book, ".")
    frozen = set(id(refs[p]) for p in parts)

    def lock(x):
        frozen.add(id(x))
        items = x.items() if isinstance(x, dict) else enumerate(x)
        for key, v in items:
            if key != "draft" and isinstance(v, (dict, list)):
                lock(v)

    lock(book)
    for _ in range(int(input())):
        w = input().split()
        head, _, key = w[1].rpartition(".")
        x = refs.get(head or ".")
        if isinstance(x, list):
            ok = w[0] == "set" and key.isdigit() and int(key) < len(x)
            key = int(key) if ok else key
        else:
            ok = x is not None and (w[0] == "set" or key in x)
        if not ok:
            print("missing")
        elif id(x) in frozen:
            print("locked")
        else:
            if w[0] == "set":
                x[key] = int(w[2])
            else:
                del x[key]
            print("written")
    print(json.dumps(book, separators=(",", ":")))


main()
