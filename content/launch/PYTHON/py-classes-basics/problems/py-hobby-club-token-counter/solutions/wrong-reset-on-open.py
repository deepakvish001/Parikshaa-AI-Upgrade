import sys


class HobbyClub:
    issued = 0

    def __init__(self, name):
        self.name = name
        self.members = []
        HobbyClub.issued = 0

    def join(self, student):
        if student in self.members:
            return 0
        self.members.append(student)
        HobbyClub.issued += 1
        return HobbyClub.issued


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    clubs = []
    for k in range(1, q + 1):
        p = lines[k].split()
        if p[0] == "N":
            clubs.append(HobbyClub(p[1]))
        elif p[0] == "J":
            print(clubs[int(p[1]) - 1].join(p[2]))
        elif p[0] == "L":
            club = clubs[int(p[1]) - 1]
            print(club.name + ":", " ".join(club.members) if club.members else "-")
        else:
            print(HobbyClub.issued)
    print(HobbyClub.issued)


main()
