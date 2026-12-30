class Gateway:
    def __init__(self, routes):
        self.table = {}
        for prefix, methods, service in routes:
            here = self.table.setdefault(self.parts(prefix), {})
            for method in methods:
                here[method] = service

    @staticmethod
    def parts(path):
        path = path.split("?")[0]
        return tuple(part for part in path.split("/") if part)

    def answer(self, method, path):
        parts = self.parts(path)
        for length in range(len(parts), -1, -1):
            here = self.table.get(parts[:length])
            if here is None:
                continue
            # The longest prefix is found: it alone decides about the method.
            if method in here:
                return "to " + here[method]
        for length in range(len(parts), -1, -1):
            if parts[:length] in self.table:
                return "405 " + " ".join(sorted(self.table[parts[:length]]))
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
