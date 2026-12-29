import json
import re


def hide_details(text):
    phone = r"(?<![0-9])(?:\+91[ -]?)?[6-9][0-9]{4}[ -]?[0-9]{2}([0-9]{3})(?![0-9])"
    text = re.sub(phone, r"[phone ..\1]", text)
    text = re.sub(r"[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+", "[email]", text)
    pan = r"(?<![A-Za-z0-9])[A-Za-z]{5}[0-9]{4}[A-Za-z](?![A-Za-z0-9])"
    return re.sub(pan, "[PAN]", text)


def main():
    for _ in range(int(input())):
        print(json.dumps({"text": hide_details(json.loads(input())["text"])}, sort_keys=True))


main()
