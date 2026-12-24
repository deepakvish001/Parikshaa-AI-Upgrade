A food app remembers the screens you open, so that you can go back and forward. It starts on the screen `home`. Every screen has a number.

- `visit(page)`: open `page`. Everything that was ahead of you is forgotten. But if `page` is **already on the screen**, nothing changes at all.
- `back(steps)`: go back `steps` screens. If there are fewer, stop at the oldest one.
- `forward(steps)`: go forward `steps` screens. If there are fewer, stop at the newest one.

Each method returns the screen shown after it.

**Write the class `ScreenTrail`** with the constructor `ScreenTrail(home)` and these three methods. In C the constructor is `trail_new` and the methods are `visit`, `go_back` and `go_forward`.
