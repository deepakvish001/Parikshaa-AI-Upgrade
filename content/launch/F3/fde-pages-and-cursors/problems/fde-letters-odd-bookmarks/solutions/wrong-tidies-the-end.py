import sys
import json
import urllib.parse


class Refused(Exception):
    pass


class LetterArchive:
    """The archive's side: it reads the address and looks up the bookmark."""

    def __init__(self, q, pages):
        self.q, self.calls = q, 0
        marks = [None] + [page["bookmark"] for page in pages[:-1]]
        self.pages = dict(zip(marks, pages))

    def get(self, address):
        self.calls += 1
        if self.calls > 1000:
            sys.exit("more than 1000 calls: does your loop end?")
        if any(not "!" <= sign <= "~" for sign in address):
            raise Refused("a space or a letter outside ASCII in the address")
        path, _, fields = address.split("#")[0].partition("?")
        if path != "/letters":
            raise Refused("no such address")
        fields = urllib.parse.parse_qs(fields, keep_blank_values=True)
        if fields.get("q") != [self.q]:
            raise Refused("another search text")
        mark = fields.get("bookmark", [None])
        if len(mark) != 1 or mark[0] not in self.pages:
            raise Refused("unknown bookmark")
        return dict(self.pages[mark[0]])


def export_letters(client, q):
    first = "/letters?q=" + urllib.parse.quote(q, safe="")
    letters, address = [], first
    while True:
        answer = client.get(address)
        letters.extend(answer["letters"])
        mark = answer["bookmark"]
        if mark is None:
            return letters
        address = first + "&bookmark=" + urllib.parse.quote(mark.rstrip("="), safe="")


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        client = LetterArchive(case["q"], case["pages"])
        try:
            said = {"letters": export_letters(client, case["q"])}
        except Refused as reason:
            said = {"refused": str(reason)}
        said["calls"] = client.calls
        print(json.dumps(said, sort_keys=True))


main()
