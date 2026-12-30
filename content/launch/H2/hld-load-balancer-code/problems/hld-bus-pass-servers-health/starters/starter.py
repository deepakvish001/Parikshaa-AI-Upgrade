class Healthy:
    def __init__(self, names, n, m):
        # TODO: the turn, and what you know of each server
        pass

    def check(self, name, ok):
        pass

    def pick(self):
        return None


# ---- The program around your class. ----
def main():
    q = int(input())
    n, m, *names = input().split()
    servers = Healthy(names, int(n), int(m))
    for _ in range(q - 1):
        word = input().split()
        if word[0] == "pass":
            print(servers.pick())
        else:
            servers.check(word[1], word[0] == "good")


main()
