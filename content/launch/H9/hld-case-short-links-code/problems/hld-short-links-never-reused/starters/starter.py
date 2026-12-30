ALPHABET = "0123456789ABCDEFGHJKMNPQRSTUVWXYZ"


class Links:
    def __init__(self, draw, length):
        # TODO: keep what you need
        pass

    def create(self, now, request, target, life, name):
        return None

    def open(self, now, typed):
        return "unknown"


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
