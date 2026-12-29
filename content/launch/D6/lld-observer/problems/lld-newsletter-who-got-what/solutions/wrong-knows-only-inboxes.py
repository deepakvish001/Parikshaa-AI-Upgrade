class Subscriber:
    def receive(self, issue):
        raise NotImplementedError


class Inbox(Subscriber):
    def __init__(self):
        self._issues = []

    def receive(self, issue):
        self._issues.append(issue)

    def received(self):
        return list(self._issues)


class Newsletter:
    def __init__(self):
        self._subscribers = []

    def join(self, subscriber):
        if subscriber in self._subscribers:
            return False
        self._subscribers.append(subscriber)
        return True

    def leave(self, subscriber):
        if subscriber not in self._subscribers:
            return False
        self._subscribers.remove(subscriber)
        return True

    def publish(self, issue):
        for subscriber in self._subscribers:
            if isinstance(subscriber, Inbox):
                subscriber.receive(issue)
        return len(self._subscribers)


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
