import functools
import sys


class LineBusy(Exception):
    pass


class LineDown(Exception):
    pass


class BadAddress(Exception):
    pass


ON = {"busy": LineBusy, "down": LineDown, "line": (LineBusy, LineDown)}
FAILS = {"busy": LineBusy, "down": LineDown, "address": BadAddress}


def retry(times, on):
    def decorate(func):
        failed = [0]

        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            while True:
                try:
                    return func(*args, **kwargs)
                except on:
                    failed[0] += 1
                    if failed[0] >= times:
                        raise

        return wrapper

    return decorate


def main():
    data = sys.stdin.read().split()
    pos = 1
    for job in range(1, int(data[0]) + 1):
        layers = []
        count = int(data[pos])
        pos += 1
        for _ in range(count):
            layers.append((int(data[pos]), data[pos + 1]))
            pos += 2
        k = int(data[pos])
        script = data[pos + 1:pos + 1 + k]
        pos += 1 + k
        sends, town = int(data[pos]), data[pos + 1]
        pos += 2
        calls = [0]

        def send(word, to="GPO"):
            """Send one telegram."""
            calls[0] += 1
            outcome = script[calls[0] - 1] if calls[0] <= len(script) else "ok"
            if outcome != "ok":
                raise FAILS[outcome](calls[0])
            return to + ":" + word

        wrapped = send
        for times, name in reversed(layers):
            wrapped = retry(times, on=ON[name])(wrapped)
        for i in range(1, sends + 1):
            try:
                result = wrapped("w" + str(i), to=town)
                print(job, wrapped.__name__, "ok", result, calls[0])
            except Exception as error:
                print(job, wrapped.__name__, type(error).__name__, error.args[0], calls[0])
        print(wrapped.__doc__)


main()
