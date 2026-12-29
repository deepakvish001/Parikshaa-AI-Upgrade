import sys
import hashlib
import json
import re


class Courier:
    """The courier's side: a key that it knows gets the old booking."""

    def __init__(self):
        self.bookings = {}

    def book(self, key):
        if not isinstance(key, str) or not re.fullmatch(r"[A-Za-z0-9-]{1,64}", key):
            sys.exit("the courier refuses this key: " + repr(key)[:80])
        return self.bookings.setdefault(key, len(self.bookings) + 1)


def booking_key(request):
    # TODO: a key that says which pickup is meant
    return str(request["order"])


def main():
    for _ in range(int(input())):
        courier = Courier()
        print(json.dumps([courier.book(booking_key(r)) for r in json.loads(input())]))


main()
