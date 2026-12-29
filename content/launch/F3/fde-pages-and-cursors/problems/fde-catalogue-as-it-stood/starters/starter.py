import sys
import json


class LiveCatalogue:
    """The server's side: after each answer the volunteers may add records in front."""

    def __init__(self, size, rows, arrivals):
        self.size, self.rows, self.arrivals, self.calls = size, list(rows), arrivals, 0

    def page(self, offset):
        if self.calls == 2000:
            sys.exit("more than 2000 calls: does your loop end?")
        if offset < 0:
            sys.exit("an offset is 0 or more")
        answer = {"total": len(self.rows), "rows": self.rows[offset:offset + self.size]}
        if self.calls < len(self.arrivals):
            self.rows[:0] = self.arrivals[self.calls]
        self.calls += 1
        return answer


def as_it_stood(client):
    # TODO: copy the list as it was at your first call
    return [row["no"] for row in client.page(0)["rows"]]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = LiveCatalogue(case["size"], case["rows"], case["arrivals"])
        print(json.dumps(as_it_stood(client)))


main()
