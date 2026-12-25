An astronomy camp has `n` battery stations, all empty, with no power cables between them. Stations that are joined by cables, directly or through other stations, form a **group**. A station with no cable is a group on its own.

`m` events happen one after another. Event `i` is one of:

- `1 a b`: a cable is laid between stations `a` and `b`. It stays for ever.
- `2 a w`: the solar van plugs in at station `a`. **Every station that is in the group of `a` at this moment** gains `w` units of charge.

Charge is never used up and never moves between stations.

There are `k` observing teams. Team `j` owns a list of different stations and needs a total of `need[j]` units in them. Teams may share stations.

**For every team, find the number of the first event after which its stations hold at least `need[j]` units in total.**
