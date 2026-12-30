import heapq


class Frontier:
    def __init__(self, gap, deep, limit, machine):
        # TODO: the settings, the queues and the clocks
        pass

    def add(self, url, priority, depth):
        return "queued"

    def take(self, now):
        return None

    def done(self, now, url, ok):
        pass


# ---- The program around your class. ----
def main():
    q = int(input())
    gap, deep, limit = [int(x) for x in input().split()]
    machine, frontier, out = {}, None, []
    for _ in range(q - 1):
        word, *rest = input().split()
        if word == "host":
            machine[rest[0]] = rest[1]
            continue
        if frontier is None:
            frontier = Frontier(gap, deep, limit, machine)
        if word == "add":
            print(frontier.add(rest[0], int(rest[1]), int(rest[2])))
        elif word == "take":
            url = frontier.take(int(rest[0]))
            if url is not None:
                out.append(url)
            print("-" if url is None else url)
        elif out:
            frontier.done(int(rest[0]), out.pop(0), word == "ok")


main()
