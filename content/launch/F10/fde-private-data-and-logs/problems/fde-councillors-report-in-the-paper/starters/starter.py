import json


def who_read(patient, since, until, reports, events):
    # TODO: everybody who saw a report of this patient
    return {"readers": [], "refused": []}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        out = who_read(c["patient"], c["since"], c["until"], c["reports"], c["events"])
        print(json.dumps(out, sort_keys=True))


main()
