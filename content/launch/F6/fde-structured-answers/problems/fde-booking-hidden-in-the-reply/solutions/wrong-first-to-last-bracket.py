import json


def find_request(reply):
    a, b = reply.find("{"), reply.rfind("}")
    try:
        thing = json.loads(reply[a:b + 1])
    except ValueError:
        return None
    return thing if isinstance(thing, dict) and "kind" in thing else None


for _ in range(int(input())):
    print(json.dumps(find_request(json.loads(input())["reply"]), sort_keys=True))
