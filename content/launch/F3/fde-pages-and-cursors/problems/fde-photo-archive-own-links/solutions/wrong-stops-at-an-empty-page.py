import sys
import json


class Archive:
    """The archive's side: it knows only the addresses it has made."""

    def __init__(self, pages):
        self.pages, self.asked = pages, []

    def get(self, address):
        self.asked.append(address)
        if len(self.asked) > 1000:
            sys.exit("more than 1000 calls: does your loop end?")
        if address not in self.pages:
            sys.exit("the archive has not made this address: %r" % (address,))
        return self.pages[address]


def photo_numbers(client, start):
    photos, address = [], start
    while address is not None:
        answer = client.get(address)
        if not answer["photos"]:
            break
        photos.extend(answer["photos"])
        address = None
        for link in answer.get("links", []):
            if link["rel"] == "next":
                address = link["href"]
    return photos


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = Archive(case["pages"])
        photos = photo_numbers(client, case["start"])
        print(json.dumps({"asked": client.asked, "photos": photos}, sort_keys=True))


main()
