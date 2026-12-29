import json

for _ in range(int(input())):
    pages = json.loads(input())["pages"]
    flat = [card for page in pages for card in page]
    kept = [card["no"] for card in flat if "public" in card and card["public"] == True]
    print(json.dumps({"asked": list(range(1, len(pages) + 2)), "cards": kept}, sort_keys=True))
