def apply(text, change):
    """Given: the text after the change."""
    _, kind, pos, new = change
    if kind == "ins":
        return text[:pos] + new + text[pos:]
    if kind == "del":
        return text[:pos] + text[pos + 1:]
    return text


def transform(a, b):
    # TODO: a, rewritten for the text in which b is already done
    return a


class Server:
    def __init__(self, text):
        self.text = text

    def place(self, seen, change):
        return change


class Phone:
    def __init__(self, number, text):
        self.number, self.text = number, text

    def local(self, change):
        pass

    def next(self):
        return None

    def arrived(self, change):
        pass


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
