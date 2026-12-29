class Subscriber:
    def receive(self, issue):
        raise NotImplementedError


class Inbox(Subscriber):
    def receive(self, issue):
        pass  # TODO

    def received(self):
        return []


class Newsletter:
    def join(self, subscriber):
        return False

    def leave(self, subscriber):
        return False

    def publish(self, issue):
        return 0


# ---- The program around your classes. ----
class Bell(Subscriber):
    def __init__(self, name, rung):
        self.name, self.rung = name, rung

    def receive(self, issue):
        self.rung.append(self.name)


def main():
    paper, people, rung = Newsletter(), {}, []
    for _ in range(int(input())):
        command, word = input().split()
        if command == "inbox":
            people[word] = Inbox()
        elif command == "bell":
            people[word] = Bell(word, rung)
        elif command == "join":
            print("yes" if paper.join(people[word]) else "no")
        elif command == "leave":
            print("yes" if paper.leave(people[word]) else "no")
        elif command == "publish":
            rung.clear()
            told = paper.publish(word)
            print(told, *rung)
        else:
            issues = people[word].received()
            print(" ".join(issues) or "-")
            issues.clear()


main()
