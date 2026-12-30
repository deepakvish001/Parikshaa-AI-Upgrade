class Server:
    def __init__(self, number, n, limit, window):
        # TODO: the settings, and what this server knows
        pass

    def allow(self, now):
        return True

    def report(self, now):
        return None

    def learn(self, now, reports):
        pass


# ---- The program around your class. ----
def main():
    q = int(input())
    n, limit, window = [int(x) for x in input().split()]
    servers = [Server(i, n, limit, window) for i in range(n)]
    for _ in range(q - 1):
        words = input().split()
        now = int(words[1])
        if words[0] == "pay":
            number = int(words[2])
            print(number, "sent" if servers[number].allow(now) else "refused")
        else:
            present = [int(x) for x in words[2:]]
            reports = [(i, servers[i].report(now)) for i in present]
            for i in present:
                servers[i].learn(now, list(reports))


main()
