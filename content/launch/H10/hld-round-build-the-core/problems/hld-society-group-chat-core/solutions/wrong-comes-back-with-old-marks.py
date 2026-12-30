class Chat:
    def __init__(self, push):
        self.push = push
        self.logs = {}       # group: [(user, text)], message n at place n - 1
        self.members = {}    # group: {user: [got mark, read mark]}
        self.given = {}      # (group, user, id): number
        self.awake = set()

    def join(self, group, user):
        last = len(self.logs.setdefault(group, []))
        self.old = getattr(self, "old", {})
        self.members.setdefault(group, {}).setdefault(user, self.old.setdefault((group, user), [last, last]))

    def leave(self, group, user):
        self.members.get(group, {}).pop(user, None)

    def post(self, group, user, id, text):
        members = self.members.get(group, {})
        if user not in members:
            return 0
        if (group, user, id) in self.given:
            return self.given[group, user, id]
        self.logs[group].append((user, text))
        number = len(self.logs[group])
        self.given[group, user, id] = number
        for member in members:
            if member != user and member in self.awake:
                self.push(member, group, number, text)
        return number

    def above(self, group, user, mark):
        """(number, text) of all messages by others above a mark."""
        log = self.logs[group]
        return [(n, log[n - 1][1]) for n in range(mark + 1, len(log) + 1) if log[n - 1][0] != user]

    def online(self, user):
        self.awake.add(user)
        for group in sorted(self.members):
            if user in self.members[group]:
                for number, text in self.above(group, user, self.members[group][user][0]):
                    self.push(user, group, number, text)

    def offline(self, user):
        self.awake.discard(user)

    def raise_mark(self, user, group, number, which):
        marks = self.members.get(group, {}).get(user)
        if marks:
            number = min(number, len(self.logs[group]))
            for i in which:
                marks[i] = max(marks[i], number)

    def got(self, user, group, number):
        self.raise_mark(user, group, number, [0])

    def read(self, user, group, number):
        self.raise_mark(user, group, number, [0, 1])

    def unread(self, user):
        counts = {}
        for group, members in self.members.items():
            if user in members:
                counts[group] = len(self.above(group, user, members[user][1]))
        return {group: count for group, count in counts.items() if count}


# ---- The program around your class: it plays the phones and the network. ----
def main():
    pushes = []
    chat = Chat(lambda user, group, number, text: pushes.append((user, group, number, text)))
    for _ in range(int(input())):
        kind, *w = input().split()
        if kind in ("got", "read"):
            w[2] = int(w[2])
        answer = getattr(chat, kind)(*w)
        if kind == "post":
            print(f"{w[0]} {answer}" if answer else "refused")
            pushes.sort(key=lambda p: p[0])
        elif kind == "unread":
            print(w[0], " ".join(f"{g}={answer[g]}" for g in sorted(answer)) or "nothing")
        for push in pushes:
            print("  to", *push)
        pushes.clear()


main()
