Write a seat class whose objects work as `dict` keys, with the coach name compared ignoring case.

**Write the class `Seat`** with `Seat(train, coach, berth)`:

- Two seats are equal (`==`) when the train and the berth are equal and the coach names are equal **ignoring capital and small letters**.
- Equal seats must work as one key in a `dict` and one item in a `set`.
- A seat is never equal to something that is not a `Seat`, for example the tuple `(train, coach, berth)`.
- `str(seat)` is `train/COACH/berth`, with the coach in capital letters.

The written program keeps a `dict` from `Seat` to the passenger and a `set` of every seat ever asked for. It runs `q` commands, each making a **new** `Seat` object:

- `book train coach berth name`: a free seat is given to `name` and it prints `ok`; else `taken by` and the holder's name.
- `who train coach berth`: the holder's name or `free`.
- `cancel train coach berth`: frees the seat and prints `ok`, or `free` if nobody holds it.
- `count`: the seats held now and the different seats asked for so far (by `book`, `who` or `cancel`).
- `raw train coach berth`: `yes` if the new seat equals the plain tuple `(train, coach, berth)`, else `no`.
- `show train coach berth`: prints the seat.
