class Feed:
    def __init__(self, limit):
        self.limit = limit
        self.followers = {}   # maker -> people
        self.following = {}   # person -> makers
        self.pushed = {}      # person -> ids, old to new
        self.kept = {}        # maker -> ids, old to new
        self.maker_of = {}    # id -> maker, only for posts that are not deleted

    def follow(self, person, maker):
        self.followers.setdefault(maker, set()).add(person)
        self.following.setdefault(person, set()).add(maker)

    def unfollow(self, person, maker):
        self.followers.get(maker, set()).discard(person)
        self.following.get(person, set()).discard(maker)

    def post(self, maker, pid):
        self.maker_of[pid] = maker
        crowd = self.followers.get(maker, set())
        if len(crowd) >= self.limit:
            self.kept.setdefault(maker, []).append(pid)
            return 0
        for person in crowd:
            self.pushed.setdefault(person, []).append(pid)
        return len(crowd)

    def delete(self, pid):
        return self.maker_of.pop(pid, None) is not None

    def page(self, person, before, size):
        from heapq import merge
        makers = self.following.get(person, set())
        lists = [self.pushed.get(person, [])]
        lists += [self.kept[m] for m in makers if m in self.kept and len(self.followers[m]) >= self.limit]
        found = []
        for pid in merge(*[reversed(ids) for ids in lists], reverse=True):
            if before and pid >= before:
                continue
            if self.maker_of.get(pid) not in makers:
                continue
            found.append(pid)
            if len(found) == size:
                break
        return found


# ---- The program around your class. ----
def main():
    q = int(input())
    feed = Feed(int(input()))
    for _ in range(q - 1):
        word, *rest = input().split()
        if word == "follow":
            feed.follow(rest[0], rest[1])
        elif word == "unfollow":
            feed.unfollow(rest[0], rest[1])
        elif word == "post":
            print("post", rest[1], feed.post(rest[0], int(rest[1])))
        elif word == "delete":
            print("delete", rest[0], "yes" if feed.delete(int(rest[0])) else "no")
        else:
            ids = feed.page(rest[0], int(rest[1]), int(rest[2]))
            print(rest[0] + ":", " ".join(str(x) for x in ids) or "-")


main()
