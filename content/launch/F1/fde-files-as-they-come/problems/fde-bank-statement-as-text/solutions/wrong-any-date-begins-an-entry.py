import json
import re


def read_statement(text):
    begins = re.compile(r"(\d\d/\d\d/\d{4}) (?:(.*) )?([\d,]+\.\d\d (?:CR|DR))")
    page = re.compile(r"Page \d+ of \d+")
    entries = []
    for line in text.split("\n"):
        line = " ".join(line.split())
        if line.startswith("***"):
            break
        if line in ("", "Date Particulars Amount") or page.fullmatch(line):
            continue
        entry = begins.fullmatch(line)
        if entry:
            entries.append({"date": entry[1], "text": entry[2] or "", "amount": entry[3]})
        elif re.match(r"\d\d/\d\d/\d{4}", line):
            entries.append({"date": line[:10], "text": line[10:].strip(), "amount": ""})
        elif entries:
            entries[-1]["text"] = (entries[-1]["text"] + " " + line).strip()
    return entries


def main():
    for _ in range(int(input())):
        print(json.dumps(read_statement(json.loads(input())["text"]), sort_keys=True))


main()
