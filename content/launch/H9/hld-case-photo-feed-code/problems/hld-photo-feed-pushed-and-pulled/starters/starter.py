class Feed:
    def __init__(self, limit):
        # TODO: the lists of the people and of the makers
        pass

    def follow(self, person, maker):
        pass

    def unfollow(self, person, maker):
        pass

    def post(self, maker, pid):
        return 0

    def delete(self, pid):
        return False

    def page(self, person, before, size):
        return []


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
