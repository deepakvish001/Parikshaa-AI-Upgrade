class ReadyListener:
    def ready(self, number):
        raise NotImplementedError


class Kitchen:
    def __init__(self, stoves):
        pass  # TODO

    def set_listener(self, listener):
        pass

    def cook(self, number, minutes):
        pass

    def pass_time(self, minutes):
        pass

    def cooking(self):
        return []


class Counter(ReadyListener):
    def __init__(self, kitchen):
        pass

    def order(self, table, minutes):
        return 0

    def ready(self, number):
        pass

    def served(self):
        return []

    def waiting(self, table):
        return 0


# ---- The program around your classes. ----
class Board(ReadyListener):
    def __init__(self, following):
        self.following = following
        self.heard = []

    def ready(self, number):
        self.heard.append(number)
        self.following.ready(number)


def show(numbers):
    print(" ".join(map(str, numbers)) or "-")


def main():
    def start(stoves):
        kitchen = Kitchen(stoves)
        counter = Counter(kitchen)
        kitchen.set_listener(counter)
        return kitchen, counter, Board(counter), 5000

    kitchen, counter, board, staff = start(2)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "open":
            kitchen, counter, board, staff = start(int(a[0]))
        elif name == "order":
            print(counter.order(a[0], int(a[1])))
        elif name == "waiting":
            print(counter.waiting(a[0]))
        elif name == "served":
            got = counter.served()
            show(got)
            got.clear()
        elif name == "pass":
            kitchen.pass_time(int(a[0]))
        elif name == "cooking":
            show(kitchen.cooking())
        elif name == "staff":
            staff += 1
            kitchen.cook(staff, int(a[0]))
        elif name == "board":
            board = Board(counter)
            kitchen.set_listener(board)
        else:
            show(board.heard)


main()
