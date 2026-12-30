class Chat:
    def __init__(self, devices, batch):
        # TODO: the messages, and what each device has said
        pass

    def send(self, device, key, text):
        return 0

    def sync(self, device, saved):
        return []

    def read(self, device, upto):
        pass

    def mark(self, number):
        return "sent"

    def unread(self, person):
        return 0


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
