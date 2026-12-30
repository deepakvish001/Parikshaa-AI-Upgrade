class Weighted:
    def __init__(self, servers):
        # TODO: the weights, and a score for each server
        pass

    def pick(self):
        return None

    def change(self, name, weight):
        pass


# ---- The program around your class. ----
def main():
    q = int(input())
    words = input().split()
    servers = [(words[i], int(words[i + 1])) for i in range(0, len(words), 2)]
    balancer = Weighted(servers)
    for _ in range(q - 1):
        word = input().split()
        if word[0] == "weight":
            balancer.change(word[1], int(word[2]))
        else:
            names = [balancer.pick() for _ in range(int(word[1]))]
            print(" ".join("none" if name is None else name for name in names))


main()
