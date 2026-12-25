On a film set every **scene** is shot again and again. Each try is a **take**. The director may change the title of a scene at any time, and every old take of that scene must then show the new title.

**Write the class `Scene` with a non-static inner class `Take`.**

- `Scene(String title)` makes a scene with no takes.
- `void rename(String title)` changes the title.
- `scene.new Take()` shoots the next take of `scene`. The takes of one scene are numbered `1, 2, 3, ...`.
- `String slate()` of a take returns `title-number/total`: the scene's title **now**, the number of this take, and how many takes this scene has **now**.
- `boolean sameScene(Take other)` of a take tells whether both takes were shot for the same scene object. Two scenes may have the same title and are still different.

The program that reads the input and prints is written for you.
