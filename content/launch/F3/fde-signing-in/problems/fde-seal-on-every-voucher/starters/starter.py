import sys
import hashlib
import hmac
import json


class Clock:
    def __init__(self, time, tick):
        self.time, self.tick = time, tick

    def now(self):
        self.time += self.tick
        return self.time - self.tick


class Wire:
    """The way to the dairy: it writes down what was sent."""

    def __init__(self):
        self.sent = []

    def send(self, method, path, headers, body):
        if not isinstance(body, bytes):
            sys.exit("the body must be bytes")
        self.sent.append({"method": method, "path": path, "headers": headers, "body": body.decode("utf-8")})
        return {"status": 202, "number": len(self.sent)}


def send_signed(wire, clock, key_id, secret, request):
    # TODO: body, seal, headers, then one send
    return wire.send(request["method"], request["path"], {}, b"")


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        wire = Wire()
        answer = send_signed(wire, Clock(case["time"], case["tick"]), case["key_id"], case["secret"], case["request"])
        if len(wire.sent) != 1:
            sys.exit("wire.send was called %d times, not once" % len(wire.sent))
        print(json.dumps({**wire.sent[0], "returned": answer == {"status": 202, "number": 1}}, sort_keys=True))


main()
