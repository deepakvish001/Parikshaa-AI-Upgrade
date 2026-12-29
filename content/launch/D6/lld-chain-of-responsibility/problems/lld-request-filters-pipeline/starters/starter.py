class Request:
    def __init__(self, user, path):
        self.user, self.path = user, path


class Handler:
    def handle(self, request):
        raise NotImplementedError


class Filter:
    def apply(self, request, next):
        raise NotImplementedError


class Pipeline(Handler):
    def __init__(self, end):
        pass  # TODO

    def use(self, filter):
        pass

    def handle(self, request):
        return ""


class Guard(Filter):
    def __init__(self, start):
        pass

    def apply(self, request, next):
        return ""


class Rename(Filter):
    def __init__(self, old, new):
        pass

    def apply(self, request, next):
        return ""


class Memory(Filter):
    def apply(self, request, next):
        return ""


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
