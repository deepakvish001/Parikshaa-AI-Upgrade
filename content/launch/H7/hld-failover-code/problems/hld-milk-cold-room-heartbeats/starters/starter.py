class Watch:
    def __init__(self, rooms, suspect, down, back):
        # TODO: the settings, and what you keep for each room
        pass

    def beat(self, now, room, sent):
        pass

    def state(self, now, room):
        return "up"


# ---- The program around your class. ----
def main():
    q = int(input())
    suspect, down, back = [int(x) for x in input().split()]
    watch = Watch(input().split(), suspect, down, back)
    for _ in range(q - 2):
        words = input().split()
        now, room = int(words[1]), words[2]
        if words[0] == "beat":
            watch.beat(now, room, int(words[3]))
        else:
            print(room, watch.state(now, room))


main()
