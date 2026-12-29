import json


def read_log(text):
    reader = json.JSONDecoder()
    records, damaged = [], []
    for number, line in enumerate([x for x in text.split("\n") if x.strip()], 1):
        i, hurt = 0, False
        while i < len(line):
            thing, end = None, i + 1
            if line[i] == "{":
                try:
                    thing, end = reader.raw_decode(line, i)
                except ValueError:
                    pass
            if thing is not None and "id" in thing:
                records.append(thing)
            elif line[i] != " ":
                hurt = True
            i = end
        if hurt:
            damaged.append(number)
    return records, damaged


def main():
    for _ in range(int(input())):
        records, damaged = read_log(json.loads(input())["text"])
        print(json.dumps({"records": records, "damaged": damaged}, sort_keys=True))


main()
