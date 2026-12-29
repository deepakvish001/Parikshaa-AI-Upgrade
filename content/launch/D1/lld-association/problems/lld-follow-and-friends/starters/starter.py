class Person:
    def __init__(self, name):
        pass  # TODO

    def name(self):
        return ""

    def follow(self, other):
        return False

    def unfollow(self, other):
        return False

    def block(self, other):
        return False

    def unblock(self, other):
        return False

    def following(self):
        return []

    def followers(self):
        return []

    def friends(self):
        return []

    def suggestions(self):
        return []


# ---- The program around your class. ----
def main():
    people = {}

    def person(name):
        if name not in people:
            people[name] = Person(name)
        return people[name]

    for _ in range(int(input())):
        what, a, *b = input().split()
        one = person(a)
        if b:
            other = person(b[0])
            done = {"follow": one.follow, "unfollow": one.unfollow, "block": one.block, "unblock": one.unblock}[what](other)
            print("yes" if done else "no")
        else:
            people_asked = {"following": one.following, "followers": one.followers,
                            "friends": one.friends, "suggestions": one.suggestions}[what]()
            print(" ".join(p.name() for p in people_asked) or "-")


main()
