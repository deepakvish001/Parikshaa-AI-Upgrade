import json

# our name, the new name in the feed, the old name in the feed
FIELDS = [("wagon", "wagon_no", "wagon"), ("late", "late_min", "delay_min"), ("loaded", "is_loaded", "loaded")]


def read_wagon(record):
    # TODO: read the new name, and the old one only if needed
    return {"wagon": record.get("wagon"), "late": record.get("delay_min"), "loaded": record.get("loaded"), "old": []}


def main():
    for _ in range(int(input())):
        ours = read_wagon(json.loads(input()))
        ours["old"] = sorted(ours["old"])
        print(json.dumps(ours, sort_keys=True))


main()
