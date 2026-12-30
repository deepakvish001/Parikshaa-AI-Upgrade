q = int(input())
cap = int(input())
videos = []    # [customer, video, place, "waiting" or "running"]
stamp, given = {}, {}


def waiting(customer):
    return [v for v in videos if v[0] == customer and v[3] == "waiting"]


for step in range(1, q):
    w = input().split()
    if w[0] == "add":
        if not waiting(w[1]):
            stamp[w[1]] = step
        videos.append([w[1], w[2], step, "waiting"])
    elif w[0] == "take":
        running = {}
        for v in videos:
            if v[3] == "running":
                running[v[0]] = running.get(v[0], 0) + 1
        fit = [(stamp[v[0]], v[2], i) for i, v in enumerate(videos) if v[3] == "waiting" and running.get(v[0], 0) < cap]
        if not fit:
            print(w[1], "nothing")
            continue
        chosen = videos[min(fit)[2]]
        chosen[3] = "running"
        stamp[chosen[0]] = step
        given[w[1]] = chosen
        print(w[1], chosen[0], chosen[1])
    elif w[1] in given:
        video = given.pop(w[1])
        if w[0] == "done":
            videos.remove(video)
        else:
            if not waiting(video[0]):
                stamp[video[0]] = step
            video[2], video[3] = -step, "waiting"
