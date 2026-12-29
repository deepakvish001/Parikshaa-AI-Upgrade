class Chat:
    def __init__(self, push):
        self.push = push

    def join(self, group, user):
        # TODO
        pass

    def leave(self, group, user):
        pass

    def post(self, group, user, id, text):
        return 0

    def online(self, user):
        pass

    def offline(self, user):
        pass

    def got(self, user, group, number):
        pass

    def read(self, user, group, number):
        pass

    def unread(self, user):
        return {}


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
