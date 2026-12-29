import json


def find_slip(invoice):
    # TODO: does it add up, and if not, which single digit repairs it?
    return {"ok": True, "fixes": []}


def main():
    for _ in range(int(input())):
        answer = find_slip(json.loads(input()))
        answer["fixes"].sort(key=lambda f: (f["line"], f["field"]))
        print(json.dumps(answer, sort_keys=True))


main()
