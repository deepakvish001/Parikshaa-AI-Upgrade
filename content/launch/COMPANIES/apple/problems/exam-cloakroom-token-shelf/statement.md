A cloakroom at an exam gate has `C` shelves. Each shelf can hold one bag under a **token number**. Build the class `Cloakroom` that handles the commands below in order.

A bag stored at time `t` for `d` seconds has **end time** `t + d`. It is there at every time **before** its end time. At its end time and later it is gone and its shelf is free.

- `PUT t token bag d`: store the bag number `bag` under `token` for `d` seconds.
  - If the token is there now, replace its bag and give it the new `d`. Print `OK`.
  - Otherwise, if all `C` shelves are taken, first throw out the bag with the **earliest end time**. If several have that end time, throw out the one that was **used longest ago**. The time `t` can repeat: of two bags last used at the same time, the one whose command came earlier was used longer ago. Store the new bag and print `OUT x`, where `x` is the token thrown out.
  - Otherwise store the bag and print `OK`.
- `GET t token`: if the token is there, print its bag number. This look also **restarts its time**: its end time becomes `t + d`, with its own `d`. If it is not there, print `NONE`.
- `TAKE t token`: if the token is there, remove it and print its bag number. Otherwise print `NONE`.
- `COUNT t`: print the number of bags there.

A bag is **used** when a `PUT` stores or replaces it and when a `GET` finds it.

**Print one line for every command.**
