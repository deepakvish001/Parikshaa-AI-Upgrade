import json
import re


def take_out(call):
    text = call["text"]
    for part in (call["name"] or "").split():
        text = re.sub(re.escape(part), "[name]", text, flags=re.I)
    if call["village"]:
        text = re.sub(re.escape(call["village"]), "[village]", text, flags=re.I)
    return re.sub(r"\+?\d[\d+-]{8,}\d", "[number]", text)


for _ in range(int(input())):
    print(json.dumps(take_out(json.loads(input()))))
