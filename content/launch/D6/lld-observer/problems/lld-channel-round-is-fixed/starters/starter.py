from collections import deque


class Listener:
    def hear(self, message):
        raise NotImplementedError


class Channel:
    def join(self, listener):
        return False  # TODO

    def leave(self, listener):
        return False

    def size(self):
        return 0

    def say(self, message):
        pass


class OnceListener(Listener):
    def __init__(self, channel, inner):
        pass

    def hear(self, message):
        pass


# ---- The program around your classes. ----
class Actor(Listener):
    def __init__(self, name, channel, people, log):
        self.name, self.channel, self.people, self.log = name, channel, people, log
        self.acts = {}

    def hear(self, message):
        self.log.append(f"{self.name}:{message}")
        for verb, word in self.acts.pop(message, []):
            if verb == "say":
                self.channel.say(word)
            elif verb == "join":
                self.channel.join(self.people[word])
            else:
                self.channel.leave(self.people[word])


def main():
    channel, people, log = Channel(), {}, []
    for _ in range(int(input())):
        command, *a = input().split()
        if command == "actor":
            people[a[0]] = Actor(a[0], channel, people, log)
        elif command == "once":
            people[a[0]] = OnceListener(channel, people[a[1]])
        elif command == "act":
            people[a[0]].acts.setdefault(a[1], []).append((a[2], a[3]))
        elif command == "join":
            print("yes" if channel.join(people[a[0]]) else "no")
        elif command == "leave":
            print("yes" if channel.leave(people[a[0]]) else "no")
        elif command == "size":
            print(channel.size())
        else:
            log.clear()
            channel.say(a[0])
            print(" ".join(log) or "-")


main()
