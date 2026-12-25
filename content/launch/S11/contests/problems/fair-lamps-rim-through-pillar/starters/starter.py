def chain(points, side):
    hull = []
    for x, y in points:
        while len(hull) > 1:
            ax, ay = hull[-2]
            bx, by = hull[-1]
            if side * ((bx - ax) * (y - ay) - (by - ay) * (x - ax)) < 0:
                break
            hull.pop()
        hull.append((x, y))
    return hull


def lamp_answers(kind, x, y):
    # Return a string with one '1' (lit) or '0' (dark) for every '?' event.
    # TODO: your code here
    return ""


def main():
    # read the input, solve, print
    pass


main()
