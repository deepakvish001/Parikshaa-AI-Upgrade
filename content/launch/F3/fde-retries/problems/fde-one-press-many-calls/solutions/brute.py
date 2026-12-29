import heapq
import json


class Run:
    def __init__(self, level, parent, parent_try):
        self.level, self.parent, self.parent_try, self.k = level, parent, parent_try, 0


for _ in range(int(input())):
    layers = json.loads(input())
    queue, tick, courier, failed_at = [], 0, [], None

    def later(now, what, run, k):
        global tick
        tick += 1
        heapq.heappush(queue, (now, tick, what, run, k))

    later(0, "start", Run(0, None, 0), 0)
    while queue:
        now, _, what, run, k = heapq.heappop(queue)
        me = layers[run.level]
        if what == "start":
            if run.level == len(layers) - 1:
                courier.append(now)
            else:
                later(now, "start", Run(run.level + 1, run, k), 0)
            later(now + me["timeout"], "end", run, k)
        elif run.k == k:
            run.k += 1
            if run.k < me["tries"]:
                later(now + me["wait"], "start", run, run.k)
            elif run.parent is None:
                failed_at = now
            else:
                later(now, "end", run.parent, run.parent_try)
    lasts = layers[-1]["timeout"]
    open_in = [0] * (max(courier) + lasts + 1)
    for s in courier:
        open_in[s] += 1
        open_in[s + lasts] -= 1
    most = now_open = 0
    for change in open_in:
        now_open += change
        most = max(most, now_open)
    print(json.dumps({"calls": len(courier), "failed_at": failed_at, "late": len([s for s in courier if s >= failed_at]), "most_open": most}, sort_keys=True))
