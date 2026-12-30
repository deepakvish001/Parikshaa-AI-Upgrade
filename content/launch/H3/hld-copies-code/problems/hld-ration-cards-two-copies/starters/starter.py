def leaf(card, kilos):
    return (7919 * card + 104729 * kilos + 13) % 1000000007


def join(left, right):
    return (31337 * left + 65537 * right + 101) % 1000000007


class Copy:
    def __init__(self, size):
        # TODO: the hashes of all parts, when every card has 0 kilos
        self.size = size

    def put(self, card, kilos):
        pass

    def hash(self, part):
        return 0

    def differing(self, ask):
        return []


# ---- The program around your class. ----
def main():
    q = int(input())
    size = int(input())
    block, district = Copy(size), Copy(size)
    kilos = [0] * size                  # what the block office holds
    asked = 0

    def ask(part):
        nonlocal asked
        asked += 1
        return district.hash(part)

    for _ in range(q - 1):
        w = input().split()
        if w[0] == "roots":
            print(block.hash(1), district.hash(1))
        elif w[0] == "compare":
            asked = 0
            cards = block.differing(ask)
            print("cards", " ".join(str(c) for c in cards) or "-")
            print("asked", asked)
        else:
            card = int(w[1])
            if w[0] == "fix":
                district.put(card, kilos[card])
                continue
            if w[0] != "district":
                kilos[card] = int(w[2])
                block.put(card, int(w[2]))
            if w[0] != "block":
                district.put(card, int(w[2]))


main()
