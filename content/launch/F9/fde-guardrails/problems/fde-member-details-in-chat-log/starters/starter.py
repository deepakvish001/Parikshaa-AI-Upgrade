import json
import re


def hide_details(text):
    # TODO: hide emails, phones and PANs
    return text


def main():
    for _ in range(int(input())):
        print(json.dumps({"text": hide_details(json.loads(input())["text"])}, sort_keys=True))


main()
