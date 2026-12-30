class Router:
    def __init__(self, n, quiet):
        # TODO: what do you remember about shops and replicas?
        pass

    def wrote(self, shop, number):
        pass

    def report(self, now, replica, number):
        pass

    def read(self, now, shop):
        return 0


# ---- The program around your class. ----
def main():
    q = int(input())
    n, quiet = [int(x) for x in input().split()]
    router = Router(n, quiet)
    writes = 0
    for _ in range(q - 1):
        w = input().split()
        if w[0] == "write":
            writes += 1
            router.wrote(w[2], writes)
        elif w[0] == "report":
            router.report(int(w[1]), int(w[2]), int(w[3]))
        else:
            server = router.read(int(w[1]), w[2])
            print(w[2], f"replica {server}" if server else "primary")


main()
