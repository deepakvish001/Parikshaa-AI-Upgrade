ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"


class CardCodes:
    def __init__(self, width):
        self.width = width
        self.worth = {c: i for i, c in enumerate(ALPHABET)}

    def encode(self, n):
        out = []
        while n > 0:
            n, digit = divmod(n, len(ALPHABET))
            out.append(ALPHABET[digit])
        return "".join(reversed(out)).rjust(self.width, ALPHABET[0])

    def decode(self, text):
        if len(text) < self.width:
            return None
        if len(text) > self.width and text[0] == ALPHABET[0]:
            return None
        n = 0
        for c in text:
            if c not in self.worth:
                return None
            n = n * len(ALPHABET) + self.worth[c]
        return n


# ---- The program around your class. ----
def main():
    q = int(input())
    codes = CardCodes(int(input()))
    for _ in range(q - 1):
        words = input().split()
        if words[0] == "code":
            print(codes.encode(int(words[1])))
        else:
            n = codes.decode(words[1] if len(words) > 1 else "")
            print("bad" if n is None else n)


main()
