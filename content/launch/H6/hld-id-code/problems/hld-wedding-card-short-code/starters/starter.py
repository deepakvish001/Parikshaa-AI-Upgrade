ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"


class CardCodes:
    def __init__(self, width):
        # TODO: keep what both ways need
        pass

    def encode(self, n):
        return ""

    def decode(self, text):
        return None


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
