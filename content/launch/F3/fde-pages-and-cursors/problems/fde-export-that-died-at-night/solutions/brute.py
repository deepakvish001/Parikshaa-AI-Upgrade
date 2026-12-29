import json

for _ in range(int(input())):
    pages = json.loads(input())["pages"]
    print(json.dumps({"file": [row["no"] for page in pages for row in page], "morning": 0, "too_many_pages": False}, sort_keys=True))
