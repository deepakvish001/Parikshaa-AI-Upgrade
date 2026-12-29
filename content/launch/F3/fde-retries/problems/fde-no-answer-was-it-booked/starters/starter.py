import sys
import json


class Client:
    """The courier's side: what it really did, and what its list shows by now."""

    def __init__(self, case):
        self.calls, self.finds = case["calls"], case["finds"]
        self.clock, self.books, self.lost = 0, 0, 0
        self.list = [("OLD-%d" % (i + 1), "cancelled", 0) for i in range(case["old"])]

    def book(self, ref):
        self.books += 1
        if self.books > 1000:
            sys.exit("more than 1000 bookings: does your loop end?")
        call = self.calls[min(self.books, len(self.calls)) - 1]
        self.lost = self.finds[self.books - 1] if self.books <= len(self.finds) else 0
        self.clock += 2
        if call["done"]:
            name = "B-%d" % (len(self.list) - self.old() + 1)
            self.list.append((name, "open", self.clock + call["shows"]))
        if call["status"] == 201:
            return {"status": 201, "booking": name}
        return {"status": call["status"]}

    def old(self):
        return sum(state == "cancelled" for _, state, _ in self.list)

    def find(self, ref):
        if self.lost > 0:
            self.lost -= 1
            return {"status": 0}
        seen = [{"booking": b, "state": state} for b, state, at in self.list if at <= self.clock]
        return {"status": 200, "bookings": seen}

    def sleep(self, s):
        self.clock += s


def book_once(client, ref, lag, tries):
    # TODO: book, and never twice
    return client.book(ref).get("booking")


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = Client(case)
        returned = book_once(client, case["ref"], case["lag"], case["tries"])
        opened = [b for b, state, _ in client.list if state == "open"]
        print(json.dumps({"returned": returned, "open": opened, "books": client.books}, sort_keys=True))


main()
