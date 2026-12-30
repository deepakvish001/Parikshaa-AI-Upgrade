class Phone:
    def __init__(self, me, p):
        # TODO: the versions this phone holds
        pass

    def edit(self, dish):
        pass

    def receive(self, versions):
        pass

    def held(self):
        return []


# ---- The program around your class. ----
def main():
    q = int(input())
    p = int(input())
    phones = [Phone(i, p) for i in range(p)]
    messages = {}
    for _ in range(q - 1):
        kind, i, word = input().split()
        phone = phones[int(i)]
        if kind == "send":
            messages[word] = [(dish, list(counts)) for dish, counts in phone.held()]
            continue
        if kind == "edit":
            phone.edit(word)
        else:
            phone.receive([(dish, list(counts)) for dish, counts in messages[word]])
        rows = sorted((list(counts), dish) for dish, counts in phone.held())
        print(i, " | ".join(dish + " " + ",".join(map(str, counts)) for counts, dish in rows) or "nothing")


main()
