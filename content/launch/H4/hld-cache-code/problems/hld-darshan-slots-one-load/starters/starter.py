class SlotDesk:
    def __init__(self, start, keep):
        # TODO: start is a function, start(day) gives the load's number
        pass

    def ask(self, now, caller, day):
        return None

    def loaded(self, now, load, slots):
        return []

    def booked(self, now, day):
        pass


# ---- The program around your class. ----
def main():
    q = int(input())
    keep = int(input())
    replied = [None]  # replied[n]: has load n a reply?

    def start(day):
        replied.append(False)
        print("load", len(replied) - 1, day)
        return len(replied) - 1

    desk = SlotDesk(start, keep)
    for _ in range(q - 1):
        kind, now, *rest = input().split()
        if kind == "ask":
            slots = desk.ask(int(now), rest[0], rest[1])
            print(rest[0], "waits" if slots is None else slots)
        elif kind == "booked":
            desk.booked(int(now), rest[0])
        elif int(rest[0]) < len(replied) and not replied[int(rest[0])]:
            replied[int(rest[0])] = True
            slots = int(rest[1]) if kind == "answer" else None
            for caller in desk.loaded(int(now), int(rest[0]), slots) or []:
                print(caller, "sorry" if slots is None else slots)


main()
