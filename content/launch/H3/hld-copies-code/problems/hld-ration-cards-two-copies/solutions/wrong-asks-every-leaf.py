def leaf(card, kilos):
    return (7919 * card + 104729 * kilos + 13) % 1000000007


def join(left, right):
    return (31337 * left + 65537 * right + 101) % 1000000007


class Copy:
    def __init__(self, size):
        self.size = size
        self.tree = [0] * size + [leaf(card, 0) for card in range(size)]
        for part in range(size - 1, 0, -1):
            self.mend(part)

    def mend(self, part):
        self.tree[part] = join(self.tree[2 * part], self.tree[2 * part + 1])

    def put(self, card, kilos):
        part = self.size + card
        self.tree[part] = leaf(card, kilos)
        while part > 1:
            part //= 2
            self.mend(part)

    def hash(self, part):
        return self.tree[part]

    def differing(self, ask):
        level = [1] if ask(1) != self.tree[1] else []
        if level and self.size > 1:
            level = [p for p in range(self.size, 2 * self.size) if ask(p) != self.tree[p]]
        while level and level[0] < self.size:
            deeper = []
            for part in level:
                left, right = 2 * part, 2 * part + 1
                if ask(left) == self.tree[left]:
                    deeper.append(right)            # it can only be the right half
                    continue
                deeper.append(left)
                if ask(right) != self.tree[right]:
                    deeper.append(right)
            level = deeper
        return [part - self.size for part in level]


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
