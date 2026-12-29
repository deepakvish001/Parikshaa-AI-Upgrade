class Sink:
    def write(self, line):
        raise NotImplementedError


class LineFormat:
    def format(self, level, text):
        raise NotImplementedError


class PlainFormat(LineFormat):
    def format(self, level, text):
        return f"{level}: {text}"


class ShortFormat(LineFormat):
    def format(self, level, text):
        return f"{level[0].upper()} {text}"


class Logger:
    LEVELS = ("debug", "info", "warn", "error")

    def __init__(self):
        self._targets = []

    def attach(self, sink, line_format, least):
        self._targets.append((sink, line_format, self._rank(least)))

    def log(self, level, text):
        taken = 0
        for sink, line_format, least in self._targets:
            line = line_format.format(level, text)
            if self._rank(level) >= least:
                sink.write(line)
                taken += 1
        return taken

    def _rank(self, level):
        return self.LEVELS.index(level)


class RollingFile(Sink):
    def __init__(self, limit, keep):
        self._limit, self._keep = limit, keep
        self._files = [[]]
        self._size = 0

    def write(self, line):
        if self._files[-1] and self._size + len(line) > self._limit:
            self._start_file()
        self._files[-1].append(line)
        self._size += len(line)

    def files(self):
        return [list(lines) for lines in self._files]

    def _start_file(self):
        self._files.append([])
        self._size = 0
        if len(self._files) > self._keep + 1:
            self._files.pop(0)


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
