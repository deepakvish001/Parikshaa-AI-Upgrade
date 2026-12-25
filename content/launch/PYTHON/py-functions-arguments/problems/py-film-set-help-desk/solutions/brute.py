import sys

INFO = {
    "shoot_minutes": ("shoot_minutes(scene: str, takes: int, minutes: int) -> str", "Total shooting minutes of one scene."),
    "meal_packets": ("meal_packets(crew: int, extras: int) -> int", "Meal packets to order."),
    "slate": ("slate(scene: str, take: int) -> str", "Text for the clapper board."),
    "ran_late": ("ran_late(hours: float, limit: float) -> bool", "Did the day run past its limit?"),
}
for row in sys.stdin.read().split("\n")[1:]:
    w = row.split()
    if not w:
        continue
    if w[0] == "help":
        print(INFO[w[1]][0])
        print(INFO[w[1]][1])
    elif w[1] == "shoot_minutes":
        print(w[2] + ": " + str(sum(int(w[4]) for _ in range(int(w[3])))) + " min")
    elif w[1] == "meal_packets":
        people = int(w[2]) + int(w[3])
        spare = 0
        while spare * 10 < people:
            spare += 1
        print(people + spare)
    elif w[1] == "slate":
        print("scene " + w[2] + " take " + str(int(w[3])))
    else:
        print(float(w[2]) - float(w[3]) > 0)
