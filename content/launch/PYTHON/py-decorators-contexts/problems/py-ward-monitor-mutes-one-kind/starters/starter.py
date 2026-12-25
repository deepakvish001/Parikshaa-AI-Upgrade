import sys


class SensorGlitch(Exception):
    pass


class LooseWire(SensorGlitch):
    pass


class LowBattery(SensorGlitch):
    pass


class PatientAlarm(Exception):
    pass


KINDS = {"glitch": SensorGlitch, "wire": LooseWire, "battery": LowBattery, "alarm": PatientAlarm}


class Mute:
    # TODO: write __init__, __enter__ and __exit__
    def __init__(self, kind):
        self.muted = 0
    def __enter__(self):
        return self
    def __exit__(self, exc_type, exc, tb):
        return False


def main():
    data = sys.stdin.read().split()
    monitors = {name: Mute(kind) for name, kind in KINDS.items()}
    pos = 1
    for _ in range(int(data[0])):
        name, k = data[pos], int(data[pos + 1])
        events = data[pos + 2:pos + 2 + k]
        pos += 2 + k
        monitor = monitors[name]
        done = 0
        status = "clean"
        try:
            with monitor as running:
                status = "muted"
                for event in events:
                    if event != "ok":
                        raise KINDS[event]()
                    done += 1
                status = "clean"
        except Exception as error:
            status = type(error).__name__
        print(done, status, monitors[name].muted)


main()
