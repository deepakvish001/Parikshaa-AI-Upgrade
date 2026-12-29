import json

for _ in range(int(input())):
    pages = json.loads(input())["pages"]
    everything = []
    for page in pages:
        everything += page["letters"]
    print(json.dumps({"calls": len(pages), "letters": everything}, sort_keys=True))
