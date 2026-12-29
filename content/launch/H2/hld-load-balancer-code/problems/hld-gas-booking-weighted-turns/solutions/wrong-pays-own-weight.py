class Weighted:
    def __init__(self, servers):
        self.names = [name for name, _ in servers]
        self.weights = [weight for _, weight in servers]
        self.scores = [0] * len(servers)

    def pick(self):
        total = sum(self.weights)
        if total == 0:
            return None
        best = 0
        for i, weight in enumerate(self.weights):
            self.scores[i] += weight
            if self.scores[i] > self.scores[best]:
                best = i
        self.scores[best] -= self.weights[best]
        return self.names[best]

    def change(self, name, weight):
        self.weights[self.names.index(name)] = weight
        self.scores = [0] * len(self.names)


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
