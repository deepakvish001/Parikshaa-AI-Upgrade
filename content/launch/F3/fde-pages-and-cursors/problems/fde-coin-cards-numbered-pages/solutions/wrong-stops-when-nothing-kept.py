import sys
import json


class Catalogue:
    """The museum's side: it gives one numbered page a call."""

    def __init__(self, pages):
        self.pages, self.asked = pages, []

    def page(self, n):
        self.asked.append(n)
        if len(self.asked) > 1000:
            sys.exit("more than 1000 calls: does your loop end?")
        return self.pages[n - 1] if 1 <= n <= len(self.pages) else []


def public_cards(client):
    cards, n = [], 1
    while True:
        page = client.page(n)
        page = [card for card in page if card.get("public") is True]
        if not page:
            return cards
        for card in page:
            if card.get("public") is True:
                cards.append(card["no"])
        n += 1


def main():
    for _ in range(int(input())):
        client = Catalogue(json.loads(input())["pages"])
        cards = public_cards(client)
        print(json.dumps({"asked": client.asked, "cards": cards}, sort_keys=True))


main()
