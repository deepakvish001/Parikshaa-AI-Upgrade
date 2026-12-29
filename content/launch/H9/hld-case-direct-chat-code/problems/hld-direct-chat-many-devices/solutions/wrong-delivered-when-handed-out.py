class Chat:
    def __init__(self, devices, batch):
        self.devices, self.batch = devices, batch
        self.owner = {d: person for person, devs in devices.items() for d in devs}
        self.saved = {d: 0 for d in self.owner}
        self.seen = {d: 0 for d in self.owner}
        self.log = []       # (sender, text); message n is at n - 1
        self.numbers = {}   # (device, key) -> number

    def other(self, person):
        return next(p for p in self.devices if p != person)

    def send(self, device, key, text):
        if (device, key) not in self.numbers:
            self.log.append((self.owner[device], text))
            self.numbers[device, key] = len(self.log)
        return self.numbers[device, key]

    def sync(self, device, saved):
        self.saved[device] = max(self.saved[device], saved)
        part = self.log[saved:saved + self.batch]
        self.saved[device] = max(self.saved[device], saved + len(part))
        return [(saved + i, text) for i, (_, text) in enumerate(part, 1)]

    def read(self, device, upto):
        self.seen[device] = max(self.seen[device], upto)
        self.saved[device] = max(self.saved[device], upto)

    def mark(self, number):
        theirs = self.devices[self.other(self.log[number - 1][0])]
        if max(self.seen[d] for d in theirs) >= number:
            return "read"
        if max(self.saved[d] for d in theirs) >= number:
            return "delivered"
        return "sent"

    def unread(self, person):
        upto = max(self.seen[d] for d in self.devices[person])
        return sum(1 for sender, _ in self.log[upto:] if sender != person)


# ---- The program around your class. ----
def main():
    q = int(input())
    batch = int(input())
    devices = {}
    for _ in range(2):
        name, *devs = input().split()
        devices[name] = devs
    chat = Chat(devices, batch)
    for _ in range(q - 3):
        word, *rest = input().split()
        if word == "send":
            print(rest[0], chat.send(rest[0], rest[1], rest[2]))
        elif word == "sync":
            got = chat.sync(rest[0], int(rest[1]))
            print(rest[0] + ":", " ".join(f"{n}={text}" for n, text in got) or "-")
        elif word == "read":
            chat.read(rest[0], int(rest[1]))
        elif word == "mark":
            print(rest[0], chat.mark(int(rest[0])))
        else:
            print(rest[0], chat.unread(rest[0]))


main()
