def apply(text, change):
    """Given: the text after the change."""
    _, kind, pos, new = change
    if kind == "ins":
        return text[:pos] + new + text[pos:]
    if kind == "del":
        return text[:pos] + text[pos + 1:]
    return text


def transform(a, b):
    phone, kind, pos, text = a
    other, what, at, new = b
    if kind == "none" or what == "none":
        return a
    if what == "ins":
        before = at < pos or (at == pos and (kind == "del" or other < phone))
        return (phone, kind, pos + len(new), text) if before else a
    if at < pos:
        return (phone, kind, pos - 1, text)
    if at == pos and kind == "del":
        return (phone, "none", 0, "")
    return a


class Server:
    def __init__(self, text):
        self.text = text
        self.placed = []

    def place(self, seen, change):
        for earlier in self.placed[seen:]:
            change = transform(change, earlier)
        self.placed.append(change)
        self.text = apply(self.text, change)
        return change


class Phone:
    def __init__(self, number, text):
        self.number, self.text = number, text
        self.waiting = []       # each one fits the server's text plus the ones before it
        self.seen = 0
        self.sent = False       # the first waiting change is on its way

    def local(self, change):
        self.text = apply(self.text, change)
        self.waiting.append(change)

    def next(self):
        if self.sent or not self.waiting:
            return None
        self.sent = True
        return (self.seen, self.waiting[0])

    def arrived(self, change):
        self.seen += 1
        if change[0] == self.number:
            self.waiting.pop(0)
            self.sent = False
            return
        for i, mine in enumerate(self.waiting):
            self.waiting[i] = transform(mine, change)
            change = transform(change, self.waiting[i])
        self.text = apply(self.text, change)


# ---- The program around your code: the teachers and the network. ----
def main():
    q = int(input())
    count, text = input().split()
    text = "" if text == "-" else text
    server = Server(text)
    phones = [Phone(i + 1, text) for i in range(int(count))]
    placed = []                         # what the server returned, in its order
    got = [0] * len(phones)             # how many of them each phone has received

    def up(i):
        message = phones[i].next()
        if message is None:
            return False
        placed.append(server.place(*message))
        return True

    def down(i, k):
        for change in placed[got[i]:got[i] + k]:
            got[i] += 1
            phones[i].arrived(change)

    for _ in range(q - 1):
        word = input().split()
        i = int(word[1]) - 1
        size = len(phones[i].text)
        if word[0] == "ins":
            phones[i].local((i + 1, "ins", int(word[2]) % (size + 1), word[3]))
        elif word[0] == "del":
            if size:
                phones[i].local((i + 1, "del", int(word[2]) % size, ""))
        elif word[0] == "up":
            print(f"[{server.text}]" if up(i) else f"phone {i + 1} sends nothing")
        else:
            down(i, int(word[2]))
            print(f"[{phones[i].text}]")

    for _ in range(q + 1):              # enough rounds to send and deliver all that is left
        for i in range(len(phones)):
            up(i)
            down(i, len(placed))
    print("final")
    for text in [server.text] + [phone.text for phone in phones]:
        print(f"[{text}]")


main()
