import json


def find_request(reply):
    bits = reply.split("```")
    for bit in bits[1::2]:
        try:
            thing = json.loads(bit[4:] if bit.startswith("json") else bit)
        except ValueError:
            continue
        if isinstance(thing, dict) and "kind" in thing:
            return thing
    return None


for _ in range(int(input())):
    print(json.dumps(find_request(json.loads(input())["reply"]), sort_keys=True))
