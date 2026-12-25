import sys

family = {"glitch": ["glitch"], "wire": ["wire", "glitch"], "battery": ["battery", "glitch"], "alarm": ["alarm"]}
names = {"glitch": "SensorGlitch", "wire": "LooseWire", "battery": "LowBattery", "alarm": "PatientAlarm"}
lines = sys.stdin.read().split("\n")
count = {}
for line in lines[1:int(lines[0]) + 1]:
    parts = line.split()
    watch, events = parts[0], parts[2:]
    bad = [i for i, e in enumerate(events) if e != "ok"]
    if not bad:
        done, status = len(events), "clean"
    else:
        done = bad[0]
        event = events[done]
        if watch in family[event]:
            count[watch] = count.get(watch, 0) + 1
            status = "muted"
        else:
            status = names[event]
    print(done, status, count.get(watch, 0))
