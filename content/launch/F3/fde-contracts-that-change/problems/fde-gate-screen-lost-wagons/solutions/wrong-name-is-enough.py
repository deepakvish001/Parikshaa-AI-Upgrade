import json

# our name, the new name in the feed, the old name in the feed
FIELDS = [("wagon", "wagon_no", "wagon"), ("late", "late_min", "delay_min"), ("loaded", "is_loaded", "loaded")]


def read_wagon(record):
    ours, used = {}, []
    for name, new, old in FIELDS:
        value = record.get(new)
        if new not in record:
            value = record.get(old)
            if value is not None:
                used.append(old)
        ours[name] = value
    ours["old"] = used
    return ours


def main():
    for _ in range(int(input())):
        ours = read_wagon(json.loads(input()))
        ours["old"] = sorted(ours["old"])
        print(json.dumps(ours, sort_keys=True))


main()
