**`BatterEntry` class likho**: gully match ke scoreboard par ek batter ki line.

- `BatterEntry(name)`: batter jisne abhi koi ball nahi kheli.
- `name()`: jo naam diya gaya tha.
- `addBall(runs)`: batter ek ball aur khelta hai aur `runs` banata hai, `0` se `6` tak.
- `correctBall(number, runs)`: scorer se galti hui. Is batter ki ball `number` par jo likha tha uski jagah `runs` aata hai; pehli ball ka number `1` hai. `true` return karta hai. Is batter ki us number ki ball na ho to `false` return karta hai aur kuch nahi badalta. Sudhaar koi nayi ball nahi hai.
- `runs()`: saari balls ke runs milakar.
- `balls()`: kitni balls kheli.
- `boundaries()`: kitni balls par `4` ya `6` runs hain.
- `strikeRate()`: `runs × 100 ÷ balls`, neeche round karke, aur koi ball na kheli ho to `0`.
- `isFasterThan(other)`: `true` jab is batter ka `strikeRate()` ek aur `BatterEntry`, `other`, se bada ho. Barabar ho to `false`.

Board kabhi bhi padha ja sakta hai, sudhaar ke turant baad bhi. **Har jawab un balls se milna chahiye jo us waqt likhi hain.**

Python mein methods ke naam `add_ball`, `correct_ball`, `strike_rate` aur `is_faster_than` hain.
