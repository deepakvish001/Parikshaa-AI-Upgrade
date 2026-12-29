import heapq


class LeastBusy:
    def __init__(self, names, limit):
        # TODO: the servers, and the lessons that still run
        pass

    def start(self, now, minutes):
        return None


# ---- The program around your class. ----
def main():
    q = int(input())
    limit, *names = input().split()
    balancer = LeastBusy(names, int(limit))
    for _ in range(q - 1):
        now, minutes = map(int, input().split())
        name = balancer.start(now, minutes)
        print("full" if name is None else name)


main()
