class Request:
    def __init__(self, user, path):
        self.user, self.path = user, path


class Handler:
    def handle(self, request):
        raise NotImplementedError


class Filter:
    def apply(self, request, next):
        raise NotImplementedError


class Step(Handler):
    def __init__(self, filters, place, end):
        self._filters, self._place, self._end = filters, place, end

    def handle(self, request):
        if self._place == len(self._filters):
            return self._end.handle(request)
        rest = Step(self._filters, self._place + 1, self._end)
        return self._filters[self._place].apply(request, rest)


class Pipeline(Handler):
    def __init__(self, end):
        self._end = end
        self._filters = []

    def use(self, filter):
        self._filters.append(filter)

    def handle(self, request):
        return Step(self._filters, 0, self._end).handle(request)


class Guard(Filter):
    def __init__(self, start):
        self._start = start

    def apply(self, request, next):
        if request.user == "guest" and request.path.startswith(self._start):
            return "401"
        return next.handle(request)


class Rename(Filter):
    def __init__(self, old, new):
        self._old, self._new = old, new

    def apply(self, request, next):
        if request.path == self._old:
            request = Request(request.user, self._new)
        return next.handle(request)


class Memory(Filter):
    def __init__(self):
        self._known = {}

    def apply(self, request, next):
        key = (request.user, request.path)
        if key in self._known:
            return self._known[key]
        answer = next.handle(request)
        if answer.startswith("200"):
            self._known[key] = answer
        return answer


# ---- The program around your classes. ----
class Desk(Handler):
    def __init__(self, k):
        self.k, self.calls = k, 0

    def handle(self, request):
        self.calls += 1
        if self.k and self.calls % self.k == 0:
            return f"503 {self.calls}"
        return f"200 {request.user} {request.path} {self.calls}"


class Retry(Filter):
    def apply(self, request, next):
        answer = next.handle(request)
        return next.handle(request) if answer.startswith("503") else answer


def main():
    make = {"guard": Guard, "rename": Rename, "memory": Memory, "retry": Retry}
    pipes, filters, request = {}, {}, None
    for _ in range(int(input())):
        word, *a = input().split()
        if word == "pipe":
            pipes[a[0]] = Pipeline(Desk(int(a[1])))
        elif word == "over":
            pipes[a[0]] = Pipeline(pipes[a[1]])
        elif word in make:
            filters[a[0]] = make[word](*a[1:])
        elif word == "use":
            pipes[a[0]].use(filters[a[1]])
        elif word == "ask":
            request = Request(a[0], a[1])
        else:
            print(pipes[a[0]].handle(request) if word == "send" else request.path)


main()
