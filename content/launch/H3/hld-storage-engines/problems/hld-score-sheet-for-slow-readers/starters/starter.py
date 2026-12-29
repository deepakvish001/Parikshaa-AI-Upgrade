from bisect import bisect_left, bisect_right, insort


class ScoreSheet:
    def __init__(self):
        # TODO: the versions of each player, and the open readers
        pass

    def save(self, changes):
        pass

    def open(self):
        return 0

    def read(self, ticket, player):
        return None

    def close(self, ticket):
        pass

    def kept(self, player):
        return []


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
