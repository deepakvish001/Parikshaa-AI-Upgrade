class Seat:
    def __init__(self, train, coach, berth):
        self.train = train
        self.coach = coach.upper()
        self.berth = berth

    def __eq__(self, other):
        if isinstance(other, Seat):
            other = (other.train, other.coach, other.berth)
        train, coach, berth = other
        return (self.train, self.coach, self.berth) == (train, coach.upper(), berth)

    def __hash__(self):
        return hash((self.train, self.coach, self.berth))

    def __str__(self):
        return f"{self.train}/{self.coach}/{self.berth}"


def main():
    held = {}
    asked = set()
    for _ in range(int(input())):
        p = input().split()
        op = p[0]
        if op == "count":
            print(len(held), len(asked))
            continue
        train, coach, berth = int(p[1]), p[2], int(p[3])
        seat = Seat(train, coach, berth)
        if op == "raw":
            print("yes" if seat == (train, coach, berth) else "no")
        elif op == "show":
            print(seat)
        else:
            asked.add(seat)
            if op == "who":
                print(held.get(seat, "free"))
            elif op == "book":
                if seat in held:
                    print("taken by", held[seat])
                else:
                    held[seat] = p[4]
                    print("ok")
            elif held.pop(seat, None) is None:
                print("free")
            else:
                print("ok")


main()
