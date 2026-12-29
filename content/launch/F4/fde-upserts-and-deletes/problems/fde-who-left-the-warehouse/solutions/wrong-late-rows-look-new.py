import json


def compare(table, listing):
    listed = set(listing["codes"])
    here = {row["code"]: row for row in table if row["site"] == listing["site"] and row["saved_at"] <= listing["made_at"]}
    answer = {"new": [code for code in listed if code not in here], "back": [], "gone": []}
    for code, row in here.items():
        if row["by_hand"] or row["saved_at"] > listing["made_at"]:
            continue
        if row["gone"] and code in listed:
            answer["back"].append(code)
        elif not row["gone"] and code not in listed:
            answer["gone"].append(code)
    return answer


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        answer = compare(case["table"], case["listing"])
        print(json.dumps({k: sorted(v) for k, v in answer.items()}, sort_keys=True))


main()
