At a temple, families wait in one line for prasad. Sometimes the counter window moves to the other end, and the line **turns around**: the last person is now first. The line starts empty. **Write the class `TicketLine` that runs these commands**, one output line each.

- `JOIN name k`: `k` people of family `name` join at the back. If the person at the back is already of family `name`, they make one group with the newcomers. Print the number of people now in line.
- `SERVE k`: serve `k` people from the front, one after another. Print the family name of the **last** person served. If fewer than `k` people are in line, print `NOT ENOUGH` and change nothing.
- `QUIT k`: `k` people leave from the back. Print the number of people left. If fewer than `k` people are in line, print `NOT ENOUGH` and change nothing.
- `TURN`: the line turns around. Print the family name of the new front person, or `EMPTY`.
- `FRONT`: print the family name of the front group and the number of people in it, or `EMPTY`.

A group is a longest run of neighbouring people of one family. The same family may stand in several separate groups.

The starter's `main` reads the commands and calls your methods. Return `-1` from `quit` and an empty string from `serve` for `NOT ENOUGH`, and `EMPTY` from `turn` and `front` where it applies.
