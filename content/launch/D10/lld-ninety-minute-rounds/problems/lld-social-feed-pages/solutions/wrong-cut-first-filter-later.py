class Post:
    def __init__(self, id, author, text):
        self.id, self.author, self.text = id, author, text


class Page:
    def __init__(self, items, next):
        self.items, self.next = items, next


class Filter:
    def allows(self, post):
        raise NotImplementedError


class Member:
    def __init__(self, name):
        self.name = name
        self.follows, self.blocked, self.hidden = set(), set(), set()
        self.filters = []

    def reads(self, author):
        return author == self.name or author in self.follows

    def sees(self, post):
        return (self.reads(post.author) and post.id not in self.hidden
                and all(f.allows(post) for f in self.filters))


class Network:
    def __init__(self):
        self._members = {}
        self._posts = {}
        self._made = 0

    def join(self, name):
        if name in self._members:
            return False
        self._members[name] = Member(name)
        return True

    def _pair(self, name, other):
        if name == other or name not in self._members or other not in self._members:
            return None, None
        return self._members[name], self._members[other]

    def follow(self, name, other):
        me, them = self._pair(name, other)
        if not me or other in me.follows or other in me.blocked or name in them.blocked:
            return False
        me.follows.add(other)
        return True

    def unfollow(self, name, other):
        me, _ = self._pair(name, other)
        if not me or other not in me.follows:
            return False
        me.follows.remove(other)
        return True

    def block(self, name, other):
        me, them = self._pair(name, other)
        if not me or other in me.blocked:
            return False
        me.blocked.add(other)
        me.follows.discard(other)
        them.follows.discard(name)
        return True

    def unblock(self, name, other):
        me, _ = self._pair(name, other)
        if not me or other not in me.blocked:
            return False
        me.blocked.remove(other)
        return True

    def post(self, name, text):
        if name not in self._members:
            return 0
        self._made += 1
        self._posts[self._made] = Post(self._made, name, text)
        return self._made

    def _is_author(self, name, id):
        return id in self._posts and self._posts[id].author == name

    def edit_post(self, name, id, text):
        if not self._is_author(name, id):
            return False
        self._posts[id].text = text
        return True

    def delete_post(self, name, id):
        if not self._is_author(name, id):
            return False
        del self._posts[id]
        return True

    def hide(self, name, id):
        me = self._members.get(name)
        if not me or id not in self._posts or id in me.hidden:
            return False
        me.hidden.add(id)
        return True

    def add_filter(self, name, filter):
        if name not in self._members:
            return False
        self._members[name].filters.append(filter)
        return True

    def _feed(self, name):
        me = self._members.get(name)
        return [p.id for p in reversed(self._posts.values()) if me and me.sees(p)]

    def page(self, name, before, size):
        me = self._members.get(name)
        rest = [p for p in reversed(self._posts.values())
                if me and me.reads(p.author) and (before == 0 or p.id < before)]
        return Page([p.id for p in rest[:size] if me.sees(p)], rest[size - 1].id if len(rest) > size else 0)

    def newer(self, name, after):
        return sum(id > after for id in self._feed(name))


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
