# A part has describe() and close(). A maker is a function: maker(request) returns a new part.
class Request:
    def get(self, name):
        return None  # TODO

    def close(self):
        pass


class Container:
    def put(self, name, lifetime, maker):
        pass

    def open_request(self):
        return Request()


# ---- The program around your classes. ----
made = 0


class Thing:
    def __init__(self, name, needs):
        global made
        made += 1
        self.name = f"{name}#{made}"
        self.text = self.name + ("(" + ",".join(show(x) for x in needs) + ")" if needs else "")

    def describe(self):
        return self.text

    def close(self):
        print("close", self.name)


def show(part):
    return part.describe() if part else "nothing"


def maker_of(name, needs):
    return lambda request: Thing(name, [request.get(x) for x in needs])


def main():
    box, requests = Container(), {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            box, requests = Container(), {}
        elif name == "put":
            box.put(a[0], a[1], maker_of(a[0], a[3:]))
        elif name == "open":
            requests[a[0]] = box.open_request()
        elif name == "get":
            print(show(requests[a[0]].get(a[1])))
        else:
            requests[a[0]].close()
            print("done")


main()
