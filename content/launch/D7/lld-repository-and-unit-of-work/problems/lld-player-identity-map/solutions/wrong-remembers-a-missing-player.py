class Row:
    def __init__(self, id, team, points):
        self.id, self.team, self.points = id, team, points


class Player:
    def __init__(self, id, team, points):
        self.id, self.team, self.points = id, team, points


class PlayerTable:
    def row_by_id(self, id):
        raise NotImplementedError

    def rows_of_team(self, team):
        raise NotImplementedError


class PlayerRepository:
    def __init__(self, table):
        self._table = table
        self._loaded = {}

    def by_id(self, id):
        if id in self._loaded:
            return self._loaded[id]
        row = self._table.row_by_id(id)
        if row is None:
            self._loaded[id] = None
            return None
        return self._player_of(row)

    def of_team(self, team):
        return [self._player_of(row) for row in self._table.rows_of_team(team)]

    def forget(self):
        self._loaded.clear()

    def _player_of(self, row):
        if row.id not in self._loaded:
            self._loaded[row.id] = Player(row.id, row.team, row.points)
        return self._loaded[row.id]


# ---- The program around your classes. ----
class ClubTable(PlayerTable):
    def __init__(self):
        self.rows = {}
        self.reads = 0

    def put(self, id, team, points):
        if id in self.rows:
            team = self.rows[id].team
        self.rows[id] = Row(id, team, points)

    def row_by_id(self, id):
        self.reads += 1
        return self.rows.get(id)

    def rows_of_team(self, team):
        return [self.rows[id] for id in sorted(self.rows) if self.rows[id].team == team]


def main():
    table = ClubTable()
    repos = [PlayerRepository(table), PlayerRepository(table)]
    repo = repos[0]
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "put":
            table.put(a[0], a[1], int(a[2]))
        elif name == "use":
            repo = repos[int(a[0]) - 1]
        elif name == "forget":
            repo.forget()
        elif name == "reads":
            print(table.reads)
        elif name == "team":
            print(" ".join(f"{p.id}:{p.points}" for p in repo.of_team(a[0])) or "-")
        else:
            player = repo.by_id(a[0])
            if player is None:
                print("none")
            elif name == "same":
                print("same" if any(p is player for p in repo.of_team(player.team)) else "different")
            else:
                if name == "add":
                    player.points += int(a[1])
                print(player.points)


main()
