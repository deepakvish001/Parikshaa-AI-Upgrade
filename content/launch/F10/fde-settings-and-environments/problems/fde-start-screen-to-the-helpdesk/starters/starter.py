import json
from urllib.parse import quote


def hide_secrets(settings, lines):
    # TODO: put *** in the place of every secret, in both of its forms
    return list(lines)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(hide_secrets(case["settings"], case["lines"])))


main()
