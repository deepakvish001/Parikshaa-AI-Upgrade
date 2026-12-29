import json


def pause_after(reply):
    known = {"Retry-After", "RateLimit-Remaining", "RateLimit-Reset", "Server-Time"}
    headers = {name.lower(): value for name, value in reply["headers"].items() if name in known}

    def number(name):
        return int(headers[name]) if name in headers else None

    asked = number("retry-after")
    if asked is not None:
        return asked
    refused = reply["status"] == 429
    nothing_left = refused or number("ratelimit-remaining") == 0
    reset = number("ratelimit-reset")
    if nothing_left and reset is not None:
        now = number("server-time")
        if now is None:
            now = reply["got_at"]
        return max(0, reset - now)
    return 60 if refused else 0


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps([pause_after(reply) for reply in case["replies"]]))


main()
