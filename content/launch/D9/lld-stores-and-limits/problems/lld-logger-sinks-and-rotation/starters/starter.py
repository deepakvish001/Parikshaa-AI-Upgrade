class Sink:
    def write(self, line):
        raise NotImplementedError


class LineFormat:
    def format(self, level, text):
        raise NotImplementedError


class PlainFormat(LineFormat):
    def format(self, level, text):
        return ""  # TODO


class ShortFormat(LineFormat):
    def format(self, level, text):
        return ""


class Logger:
    def attach(self, sink, line_format, least):
        pass

    def log(self, level, text):
        return 0


class RollingFile(Sink):
    def __init__(self, limit, keep):
        pass

    def write(self, line):
        pass

    def files(self):
        return []


# ---- The program around your classes. ----
class Console(Sink):
    def write(self, line):
        print(">", line)


class CountFormat(LineFormat):
    def __init__(self):
        self.calls = 0

    def format(self, level, text):
        self.calls += 1
        return f"#{self.calls} {text}"


def main():
    loggers = {"a": Logger(), "b": Logger()}
    sinks = {"console": Console()}
    formats = {"plain": PlainFormat(), "short": ShortFormat(), "count": CountFormat()}
    for _ in range(int(input())):
        what, rest = input().split(" ", 1)
        if what == "log":
            who, level, text = rest.split(" ", 2)
            print(loggers[who].log(level, text))
        elif what == "attach":
            who, target, look, least = rest.split()
            loggers[who].attach(sinks[target], formats[look], least)
        elif what == "file":
            name, limit, keep = rest.split()
            sinks[name] = RollingFile(int(limit), int(keep))
        else:
            files = sinks[rest].files()
            for lines in files:
                print(" | ".join(lines) or "-")
                lines.clear()
            files.clear()


main()
