import json


def check_caller(peer, header, proxies, allow):
    # TODO: find the client, then ask the allow list
    return {"client": peer, "ok": peer in allow}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(check_caller(case["peer"], case["header"], case["proxies"], case["allow"]), sort_keys=True))


main()
