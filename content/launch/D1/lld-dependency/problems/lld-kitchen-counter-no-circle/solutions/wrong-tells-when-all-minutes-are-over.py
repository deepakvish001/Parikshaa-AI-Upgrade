class ReadyListener:
    def ready(self, number):
        raise NotImplementedError


class Kitchen:
    def __init__(self, stoves):
        self._stoves = stoves
        self._listener = None
        self._cooking = []  # [number, minutes left]
        self._queue = []

    def set_listener(self, listener):
        self._listener = listener

    def cook(self, number, minutes):
        self._queue.append([number, minutes])
        self._start()

    def pass_time(self, minutes):
        all_done = []
        for _ in range(minutes):
            for dish in self._cooking:
                dish[1] -= 1
            done = [number for number, left in self._cooking if left == 0]
            self._cooking = [dish for dish in self._cooking if dish[1] > 0]
            all_done += done
            self._start()
        for number in all_done:
            self._tell(number)

    def cooking(self):
        return [number for number, _ in self._cooking]

    def _tell(self, number):
        if self._listener is not None:
            self._listener.ready(number)

    def _start(self):
        while self._queue and len(self._cooking) < self._stoves:
            self._cooking.append(self._queue.pop(0))


class Counter(ReadyListener):
    def __init__(self, kitchen):
        self._kitchen = kitchen
        self._last = 0
        self._lines = {}  # table: its dishes, the first one is in the kitchen
        self._table_of = {}  # the dishes in the kitchen
        self._served = []

    def order(self, table, minutes):
        self._last += 1
        line = self._lines.setdefault(table, [])
        line.append((self._last, minutes))
        if len(line) == 1:
            self._give(table)
        return self._last

    def ready(self, number):
        table = self._table_of.pop(number, None)
        if table is None:
            return
        self._served.append(number)
        self._lines[table].pop(0)
        if self._lines[table]:
            self._give(table)

    def served(self):
        return list(self._served)

    def waiting(self, table):
        return len(self._lines.get(table, []))

    def _give(self, table):
        number, minutes = self._lines[table][0]
        self._table_of[number] = table
        self._kitchen.cook(number, minutes)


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
