import json


def field_report(fields, resumes):
    # TODO: count right, wrong, missing and invented for every field
    return {"fields": {}, "check_first": None}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(field_report(case["fields"], case["resumes"]), sort_keys=True))


main()
