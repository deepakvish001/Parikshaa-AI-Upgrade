class Member:
    def name(self):
        raise NotImplementedError

    def receive(self, sender, text):
        raise NotImplementedError


class Room:
    def join(self, member):
        raise NotImplementedError

    def leave(self, name):
        raise NotImplementedError

    def broadcast(self, sender, text):
        raise NotImplementedError

    def whisper(self, sender, to, text):
        raise NotImplementedError


class User(Member):
    def __init__(self, name, room):
        self._name = name
        self._room = room
        self._inbox = []

    def name(self):
        return self._name

    def receive(self, sender, text):
        self._inbox.append(f"{sender}:{text}")

    def say(self, text):
        return self._room.broadcast(self._name, text)

    def tell(self, to, text):
        return self._room.whisper(self._name, to, text)

    def inbox(self):
        return list(self._inbox)


class ChatRoom(Room):
    def __init__(self):
        self._members = {}

    def join(self, member):
        if member.name() in self._members:
            return False
        self._members[member.name()] = member
        return True

    def leave(self, name):
        return self._members.pop(name, None) is not None

    def broadcast(self, sender, text):
        if sender not in self._members:
            return 0
        sent, i = 0, 0
        while i < len(self._members):
            member = list(self._members.values())[i]
            i += 1
            if member.name() != sender:
                member.receive(sender, text)
                sent += 1
        return sent

    def whisper(self, sender, to, text):
        if sender == to or sender not in self._members or to not in self._members:
            return False
        self._members[to].receive(sender, text)
        return True


# ---- The program around your classes. ----
class TapRoom(Room):
    def join(self, member):
        print("tap join", member.name())
        return True

    def leave(self, name):
        print("tap leave", name)
        return True

    def broadcast(self, sender, text):
        print("tap broadcast", sender, text)
        return 9

    def whisper(self, sender, to, text):
        print("tap whisper", sender, to, text)
        return True


class Bot(Member):
    def __init__(self, name, room):
        self._name, self._room = name, room

    def name(self):
        return self._name

    def receive(self, sender, text):
        print(self._name, "hears", sender, text)
        if text == "ping":
            self._room.whisper(self._name, sender, "pong")
        elif text == "bye":
            self._room.leave(self._name)


def main():
    rooms = {"a": ChatRoom(), "b": ChatRoom(), "tap": TapRoom()}
    people, home = {}, {}
    for _ in range(int(input())):
        c, name, *rest = input().split()
        if c in ("user", "bot"):
            home[name] = rooms[rest[0]]
            people[name] = (User if c == "user" else Bot)(name, home[name])
        if c == "say":
            print(people[name].say(rest[0]))
        elif c == "inbox":
            got = people[name].inbox()
            print(" ".join(got) or "-")
            got.clear()
        else:
            if c == "tell":
                ok = people[name].tell(rest[0], rest[1])
            elif c == "leave":
                ok = home[name].leave(name)
            else:
                ok = home[name].join(people[name])
            print("yes" if ok else "no")


main()
