ALPHABET = "0123456789ABCDEFGHJKMNPQRSTUVWXYZ"


class Links:
    SAME = str.maketrans("OIL", "011")

    def __init__(self, draw, length):
        self.draw = draw
        self.length = length
        self.named = set()
        self.links = {}      # clean code -> (target, end); a code never leaves it
        self.answers = {}    # request -> the first answer

    def clean(self, text):
        return text.upper().translate(self.SAME)

    def fresh(self):
        """A drawn code that no link ever had."""
        failed = 0
        while True:
            code = self.draw(self.length)
            if code not in self.links or code in self.named:
                return code
            failed += 1
            if failed == 3:
                self.length += 1
                failed = 0

    def create(self, now, request, target, life, name):
        if request in self.answers:
            return self.answers[request]
        if name is None:
            code = self.fresh()
        else:
            code = self.clean(name)
            if code in self.links:
                code = None
            else:
                self.named.add(code)
        if code is not None:
            self.links[code] = (target, now + life)
        self.answers[request] = code
        return code

    def open(self, now, typed):
        link = self.links.get(self.clean(typed))
        if link is None:
            return "unknown"
        target, end = link
        return target if now < end else "gone"


# ---- The program around your class. ----
def random_source(seed, size):
    """A fixed list of random codes: the same seed gives the same codes in every run."""
    state = [seed]

    def draw(n):
        code = ""
        for _ in range(n):
            state[0] = (state[0] * 1103515245 + 12345) % 2**31
            code += ALPHABET[(state[0] >> 16) % size]
        return code

    return draw


def main():
    q = int(input())
    seed, size, length = [int(x) for x in input().split()]
    links = Links(random_source(seed, size), length)
    for _ in range(q - 1):
        words = input().split()
        now = int(words[1])
        if words[0] == "open":
            print(links.open(now, words[2]))
        else:
            name = words[5] if words[0] == "name" else None
            code = links.create(now, words[2], words[3], int(words[4]), name)
            print("taken" if code is None else code)


main()
