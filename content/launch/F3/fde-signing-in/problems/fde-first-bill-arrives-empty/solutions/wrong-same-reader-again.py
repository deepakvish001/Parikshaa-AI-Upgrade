import sys
import io
import json


class Bill:
    def __init__(self, text):
        self.text = text

    def open(self):
        return io.StringIO(self.text)


class Service:
    """The ledger service, and the sign-in desk that belongs to it."""

    def __init__(self, renewals):
        self.answers, self.held, self.good = renewals, "t0", "t0"
        self.posts, self.renewals, self.ledger, self.status = 0, 0, [], 201

    def post(self, token, reader):
        self.posts += 1
        if self.posts > 20000:
            sys.exit("more than 20000 posts: does your loop end?")
        text = reader.read()
        if token is None or token != self.good:
            return {"status": 401}
        if self.status == 201:
            self.ledger.append(text)
        return {"status": self.status}

    def token(self):
        return self.held

    def renew(self):
        answer = self.answers[min(self.renewals, len(self.answers) - 1)]
        self.renewals += 1
        if self.renewals > 20000:
            sys.exit("more than 20000 sign-ins: does your loop end?")
        if answer == "none":
            return None
        self.held = "t%d" % self.renewals
        self.good = self.held if answer == "ok" else None
        return self.held


def send_bill(service, desk, bill):
    paper = bill.open()
    answer = service.post(desk.token(), paper)
    if answer["status"] == 401:
        token = desk.renew()
        if token is not None:
            answer = service.post(token, paper)
    return answer["status"]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        service = Service(case["renewals"])
        statuses = []
        for bill in case["bills"]:
            if bill["drop"]:
                service.good = None
            service.status = bill["status"]
            statuses.append(send_bill(service, service, Bill(bill["text"])))
        print(json.dumps({"statuses": statuses, "ledger": service.ledger, "posts": service.posts, "renewals": service.renewals}, sort_keys=True))


main()
