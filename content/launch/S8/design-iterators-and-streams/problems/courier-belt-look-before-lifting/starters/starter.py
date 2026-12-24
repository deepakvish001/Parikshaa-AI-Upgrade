class Belt:
    def __init__(self, weights):
        self._weights = weights
        self._at = 0

    def more(self):
        return self._at < len(self._weights)

    def take(self):
        self._at += 1
        return self._weights[self._at - 1]


class PeekingBelt:
    def __init__(self, belt):
        pass
    def peek(self):
        return 0
    def next(self):
        return 0
    def has_next(self):
        return False


def main():
    # read the input, solve, print
    pass


main()
