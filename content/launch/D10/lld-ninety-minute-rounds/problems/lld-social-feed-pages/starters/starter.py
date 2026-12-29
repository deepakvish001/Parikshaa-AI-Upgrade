class Post:
    def __init__(self, id, author, text):
        self.id, self.author, self.text = id, author, text


class Page:
    def __init__(self, items, next):
        self.items, self.next = items, next


class Filter:
    def allows(self, post):
        raise NotImplementedError


class Network:
    def __init__(self):
        pass  # TODO

    def join(self, name):
        return False

    def follow(self, name, other):
        return False

    def unfollow(self, name, other):
        return False

    def block(self, name, other):
        return False

    def unblock(self, name, other):
        return False

    def post(self, name, text):
        return 0

    def edit_post(self, name, id, text):
        return False

    def delete_post(self, name, id):
        return False

    def hide(self, name, id):
        return False

    def add_filter(self, name, filter):
        return False

    def page(self, name, before, size):
        return Page([], 0)

    def newer(self, name, after):
        return 0


# ---- The program around your classes. ----
class NoWord(Filter):
    def __init__(self, word):
        self.word = word

    def allows(self, post):
        return self.word not in post.text


class NoAuthor(Filter):
    def __init__(self, name):
        self.name = name

    def allows(self, post):
        return post.author != self.name


def main():
    nets = {"main": Network()}
    n = nets["main"]
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "net":
            if a[0] not in nets:
                nets[a[0]] = Network()
            n = nets[a[0]]
        elif name == "post":
            print(n.post(a[0], a[1]))
        elif name == "newer":
            print(n.newer(a[0], int(a[1])))
        elif name == "page":
            page = n.page(a[0], int(a[1]), int(a[2]))
            print(*(page.items or ["-"]), "next", page.next)
        else:
            if name == "edit":
                ok = n.edit_post(a[0], int(a[1]), a[2])
            elif name == "delete":
                ok = n.delete_post(a[0], int(a[1]))
            elif name == "hide":
                ok = n.hide(a[0], int(a[1]))
            elif name in ("noword", "noauthor"):
                ok = n.add_filter(a[0], (NoWord if name == "noword" else NoAuthor)(a[1]))
            else:
                ok = getattr(n, name)(*a)
            print("yes" if ok else "no")


main()
