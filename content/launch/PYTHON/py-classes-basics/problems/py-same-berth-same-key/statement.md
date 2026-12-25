A railway counter books berths. A berth is known by a train number, a coach name and a berth number. The counter clerk types the coach name in small or capital letters, and both mean the same coach.

**Write the class `Seat`** with `Seat(train, coach, berth)`:

- Two seats are equal (`==`) when the train and the berth are equal and the coach names are equal **ignoring capital and small letters**.
- Equal seats must work as one key in a `dict` and one item in a `set`.
- A seat is never equal to something that is not a `Seat`, for example the tuple `(train, coach, berth)`.
- `str(seat)` is `train/COACH/berth`, with the coach in capital letters.

The program around the class is written for you. It keeps a `dict` from `Seat` to the passenger and a `set` of every seat that was ever asked for. It runs `q` commands, and each makes a **new** `Seat` object:

- `book train coach berth name`: if the seat is free it is given to `name` and the program prints `ok`; else it prints `taken by` and the holder's name.
- `who train coach berth`: prints the holder's name or `free`.
- `cancel train coach berth`: frees the seat and prints `ok`, or prints `free` if nobody holds it.
- `count`: prints two numbers, the seats held now and the different seats asked for so far (by `book`, `who` or `cancel`).
- `raw train coach berth`: prints `yes` if the new seat equals the plain tuple `(train, coach, berth)`, else `no`.
- `show train coach berth`: prints the seat.
