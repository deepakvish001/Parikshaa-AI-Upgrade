import json


def find_request(reply):
    decoder = json.JSONDecoder()
    request, at = None, reply.find("{")
    while at != -1:
        try:
            thing, end = decoder.raw_decode(reply, at)
        except ValueError:
            end = at + 1
        else:
            if "kind" in thing:
                request = thing
        at = reply.find("{", end)
    return request


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(find_request(case["reply"]), sort_keys=True))


main()
