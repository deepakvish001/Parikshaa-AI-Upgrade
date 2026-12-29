Class `Scene` likho, non-static inner class `Take` ke saath, taaki har take apne scene ka abhi wala title dikhaye.

- `Scene(String title)`: bina takes wala scene.
- `void rename(String title)`: title badlo.
- `scene.new Take()`: `scene` ka agla take; scene ke takes `1, 2, 3, ...` numbered.
- take ka `String slate()` `title-number/total` deta hai: scene ka **abhi** ka title, is take ka number, aur scene ke **abhi** kitne takes.
- `boolean sameScene(Take other)`: dono takes usi scene object ke hain ya nahi. Same title wale do scenes bhi alag hain.
