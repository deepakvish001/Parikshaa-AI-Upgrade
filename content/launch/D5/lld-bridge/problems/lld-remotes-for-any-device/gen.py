import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
devices, remotes = [], []
smart = []
while len(rows) < q - 1:
    x = rng.random()
    if len(devices) < 2 or (len(devices) < 5 and x < 0.08):
        d = f"d{len(devices) + 1}"
        rows.append(f"{'heater' if kind == 'own' else rng.choice(['tv', 'fan', 'heater'])} {d}")
        devices.append(d)
    elif len(remotes) < 2 or (len(remotes) < 6 and x < 0.16):
        r = f"r{len(remotes) + 1}"
        k = "basic" if len(remotes) % 3 == 1 else "smart"
        rows.append(f"{k} {r} {rng.choice(devices)}")
        remotes.append(r)
        if k == "smart":
            smart.append(r)
    elif x < 0.24:
        rows.append(f"press {rng.choice(remotes)}")
    elif x < 0.5:
        rows.append(f"{rng.choice(['up', 'down'])} {rng.choice(remotes)}")
    elif x < 0.7:
        rows.append(f"mute {rng.choice(smart)}")
    elif x < 0.8:
        rows.append(f"jump {rng.choice(smart)} {rng.randint(0, 100 if kind == 'large' else 12)}")
    elif x < 0.88:
        rows.append(f"connect {rng.choice(smart)} {rng.choice(devices)}")
    else:
        rows.append(f"show {rng.choice(devices)}")
if not devices:
    rows, q, devices = ["tv d1"], 2, ["d1"]
rows.append(f"show {rng.choice(devices)}")
print(q)
print("\n".join(rows))
