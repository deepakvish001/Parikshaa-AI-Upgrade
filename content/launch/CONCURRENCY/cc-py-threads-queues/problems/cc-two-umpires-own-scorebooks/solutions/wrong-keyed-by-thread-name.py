import ctypes
import os
import queue
import sys
import threading


ctypes.CDLL(None).mallopt(-8, 1)  # one malloc arena: many threads in little memory
threading.stack_size(1 << 17)


class Scorebook:
    def __init__(self):
        self.mine = threading.local()

    def balls(self):
        if not hasattr(self, "by_name"):
            self.by_name = {}
        return self.by_name.setdefault(threading.current_thread().name, [])

    def add(self, runs):
        self.balls().append(runs)

    def undo(self):
        if self.balls():
            self.balls().pop()

    def clear(self):
        self.balls().clear()

    def line(self):
        return f"{len(self.balls())} {sum(self.balls())}"


def umpire(todo, done):
    while True:
        job = todo.get()
        if job is None:
            return
        try:
            done.put(job())
        except Exception as error:
            done.put("error " + type(error).__name__)


def seat_thread(name):
    todo, done = queue.Queue(), queue.Queue()
    thread = threading.Thread(target=umpire, args=(todo, done), name=name, daemon=True)
    thread.start()
    return thread, todo, done


def main():
    data = sys.stdin.read().split()
    s = int(data[0])
    books = [Scorebook(), Scorebook()]
    seats = [seat_thread(f"umpire-{i}") for i in range(s)]
    out = []
    p = 2
    while p < len(data):
        op = data[p]
        i = int(data[p + 1]) - 1
        p += 2
        if op == "n":
            thread, todo, done = seats[i]
            todo.put(None)
            thread.join(2)
            seats[i] = seat_thread(f"umpire-{i}")
            out.append(f"new {i + 1}")
            continue
        book = books[int(data[p]) - 1]
        p += 1
        runs = 0
        if op == "a":
            runs = int(data[p])
            p += 1

        def job(book=book, op=op, runs=runs):
            if op == "a":
                book.add(runs)
            elif op == "u":
                book.undo()
            elif op == "c":
                book.clear()
            return book.line()

        seats[i][1].put(job)
        try:
            out.append(seats[i][2].get(timeout=2))
        except queue.Empty:
            print("\n".join(out + ["STUCK"]), flush=True)
            os._exit(0)
    print("\n".join(out))


main()
