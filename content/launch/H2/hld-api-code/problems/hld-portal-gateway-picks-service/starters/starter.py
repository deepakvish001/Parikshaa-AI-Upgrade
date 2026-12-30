class Gateway:
    def __init__(self, routes):
        # TODO: keep the routes in a shape that is quick to ask
        pass

    def answer(self, method, path):
        return "404"


# ---- The program around your class. ----
def main():
    q = int(input())
    routes, asks = [], []
    for _ in range(q):
        word, *rest = input().split()
        if word == "route":
            routes.append((rest[0], rest[1].split(","), rest[2]))
        else:
            asks.append(rest)
    gateway = Gateway(routes)
    for method, path in asks:
        print(gateway.answer(method, path))


main()
