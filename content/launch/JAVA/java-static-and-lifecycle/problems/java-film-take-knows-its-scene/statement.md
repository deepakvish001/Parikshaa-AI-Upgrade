Write the class `Scene` with a non-static inner class `Take`, so every take shows its scene's current title.

- `Scene(String title)`: a scene with no takes.
- `void rename(String title)`: change the title.
- `scene.new Take()`: shoot the next take of `scene`; a scene's takes are numbered `1, 2, 3, ...`.
- `String slate()` of a take returns `title-number/total`: the scene's title **now**, this take's number, and how many takes the scene has **now**.
- `boolean sameScene(Take other)`: whether both takes were shot for the same scene object. Two scenes with the same title are still different.
