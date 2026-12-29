class Person:
    def __init__(self, name):
        self._name = name
        self._following = []
        self._followers = []
        self._blocked = []
        self._friends = []

    def name(self):
        return self._name

    def follow(self, other):
        if other is self or other in self._following or self._apart(other):
            return False
        self._following.append(other)
        other._followers.append(self)
        if self in other._following:
            self._friends.append(other)
            other._friends.append(self)
        return True

    def unfollow(self, other):
        if other not in self._following:
            return False
        self._following.remove(other)
        other._followers.remove(self)
        return True

    def block(self, other):
        if other is self or other in self._blocked:
            return False
        self._blocked.append(other)
        self.unfollow(other)
        other.unfollow(self)
        return True

    def unblock(self, other):
        if other not in self._blocked:
            return False
        self._blocked.remove(other)
        return True

    def following(self):
        return list(self._following)

    def followers(self):
        return list(self._followers)

    def friends(self):
        return list(self._friends)

    def suggestions(self):
        votes = {}
        for friend in self.friends():
            for p in friend._following:
                if p is not self and p not in self._following and not self._apart(p):
                    votes[p] = votes.get(p, 0) + 1
        return sorted(votes, key=lambda p: (-votes[p], p.name()))

    def _apart(self, other):
        return other in self._blocked or self in other._blocked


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
