import json

NONE = object()


def after(name, ours, update):
    old = ours[name] if name in ours else NONE
    if name not in update:
        return old
    new = update[name]
    if new is None:
        return NONE
    if type(new) is str and new.replace(" ", "") == "":
        return old
    return new


for _ in range(int(input())):
    c = json.loads(input())
    ours, update = c["ours"], c["update"]
    names = sorted(list(ours) + [k for k in update if k not in list(ours)])
    record, changed, ask = {}, [], []
    for name in names:
        value = after(name, ours, update)
        if value is not NONE:
            record[name] = value
        if (name in ours) != (name in record) or (name in ours and ours[name] != record[name]):
            changed.append(name)
        elif name in ours and isinstance(update.get(name), str) and update[name].replace(" ", "") == "":
            ask.append(name)
    print(json.dumps({"record": record, "changed": changed, "ask": ask}, sort_keys=True))
