from bisect import bisect_left, bisect_right, insort


class ScoreSheet:
    def __init__(self):
        self.number = 0
        self.versions = {}
        self.opened = []

    def save(self, changes):
        self.number += 1
        for player, score in changes:
            self.versions.setdefault(player, []).append((self.number, score))
            self.clean(player)

    def open(self):
        if self.number not in self.opened:
            insort(self.opened, self.number)
        return self.number

    def read(self, ticket, player):
        for number, score in reversed(self.versions.get(player, [])):
            if number <= ticket:
                return score
        return None

    def close(self, ticket):
        if ticket in self.opened:
            self.opened.remove(ticket)
        for player in self.versions:
            self.clean(player)

    def clean(self, player):
        """Keep the newest version and those with an open reader before the next version."""
        old = self.versions[player]
        stay = []
        for i in range(len(old) - 1):
            start, end = old[i][0], old[i + 1][0]
            if self.anyone(start, end):
                stay.append(old[i])
        stay.append(old[-1])
        self.versions[player] = stay

    def anyone(self, start, end):
        """Did an open reader come after save start and before save end?"""
        at = bisect_left(self.opened, start)
        return at < len(self.opened) and self.opened[at] < end

    def kept(self, player):
        return list(self.versions.get(player, []))


# ---- The program around your class. ----
def main():
    sheet = ScoreSheet()
    tickets = {}
    for _ in range(int(input())):
        words = input().split()
        if words[0] == "save":
            changes = []
            for word in words[1:]:
                player, score = word.split("=")
                changes.append((player, int(score)))
            sheet.save(changes)
        elif words[0] == "open":
            tickets[words[1]] = sheet.open()
        elif words[0] == "read":
            score = sheet.read(tickets[words[1]], words[2])
            print("none" if score is None else score)
        elif words[0] == "close":
            sheet.close(tickets.pop(words[1]))
        else:
            versions = sheet.kept(words[1])
            print(words[1], " ".join(f"{number}:{score}" for number, score in versions) or "-")


main()
