import sys
import json


class Service:
    """The other side: the clock, the sign-in and the ledger service."""

    def __init__(self, case):
        self.case, self.time, self.tokens = case, 0, {}
        self.signins, self.calls, self.gone, self.locked = 0, 0, set(), set()

    def now(self):
        return self.time

    def new_token(self, client_id, scope):
        self.signins += 1
        if self.signins > 20000:
            sys.exit("more than 20000 sign-ins: does your loop end?")
        if client_id in self.gone:
            return None
        token, whose = "t%d" % self.signins, self.case["opens"].get(client_id, client_id)
        self.tokens[token] = {"asked": client_id, "client": whose, "scope": scope, "ends": self.time + self.case["life"]}
        return {"token": token, "expires_in": self.case["life"], "client": whose}

    def get(self, path, token):
        self.calls += 1
        if self.calls > 20000:
            sys.exit("more than 20000 calls: does your loop end?")
        t = self.tokens.get(token)
        if t is None or self.time >= t["ends"] or t["asked"] in self.locked:
            return {"status": 401}
        if path not in self.case["needs"]:
            return {"status": 404}
        if self.case["needs"][path] != t["scope"]:
            return {"status": 403}
        whose = self.case["mixed"].get(path, t["client"])
        return {"status": 200, "client": whose, "rows": "%s of %s" % (path, whose)}

    def happens(self, what, client_id):
        if what == "lock":
            self.locked.add(client_id)
            return
        self.tokens = {k: t for k, t in self.tokens.items() if t["asked"] != client_id}
        if what == "gone":
            self.gone.add(client_id)


class LedgerDesk:
    def __init__(self, signin, api, clock):
        self.signin, self.api, self.clock = signin, api, clock
        # TODO: what do you keep, and under which key?

    def fetch(self, client, scope, path):
        # TODO: the rows, "no permission", "wrong client" or a status
        return "no permission"

    def leave(self, client):
        # TODO: forget this client's tokens
        pass


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        service = Service(case)
        desk = LedgerDesk(service, service, service)
        results = []
        for e in case["events"]:
            service.time = e["at"]
            client = case["clients"][e["client"]]
            if e["do"] == "fetch":
                results.append(desk.fetch(dict(client), e["scope"], e["path"]))
            elif e["do"] == "leave":
                desk.leave(dict(client))
            else:
                service.happens(e["do"], client["id"])
        print(json.dumps({"results": results, "signins": service.signins, "calls": service.calls}, sort_keys=True))


main()
