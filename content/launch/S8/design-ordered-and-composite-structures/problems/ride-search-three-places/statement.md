Suggest the three most ridden places that start with what has been typed.

The app learns from rides.

- `ride(place)`: one more ride went to `place`. Return the total number of rides to it.
- `suggest(prefix)`: return up to **3** places whose names start with `prefix`, best first. A place with more rides is better. Between places with equal rides, the one with the **more recent** ride is better.

Only places with at least one ride can be suggested. A full name counts as its own prefix.

**Write the class `RideSearch`** with the constructor `RideSearch()` and these two methods. `suggest` must not look through all places. In C the constructor is `search_new`.
