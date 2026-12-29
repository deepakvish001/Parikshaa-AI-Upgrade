Run a key-value store in which values expire and any earlier state can be restored. It runs `q` commands, numbered `1` to `q`. The **state** is the set of stored settings; before command 1 it is empty. State `i` means the state just after command `i`, and state `0` is the empty one.

- `SET k v t`: command `i` stores value `v` for key `k`, replacing any old one. It is **alive** at commands `i` up to `i + t - 1`, and expired from command `i + t` on.
- `RESTORE x`: the state becomes exactly state `x`, where `x < i`.
- `GET k`: print the value of key `k` if it is stored and alive now, else `NONE`.
- `COUNT`: print how many keys are stored and alive now.

A restore brings back old values **with their old expiry**: time is the command number and never goes back.

**Print the answer of every `GET` and `COUNT`, in order.** Write the function `runStore(commands)` (in Python and C: `run_store`).
