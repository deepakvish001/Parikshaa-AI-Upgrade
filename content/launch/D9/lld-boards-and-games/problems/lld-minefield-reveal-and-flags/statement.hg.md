**`AllAround`, `Sides` aur `MineBoard` likho**, mine game ka engine: cells kholo, flags lagao, jeeto ya haaro.

Do interfaces diye hue hain. `Neighbours`: `near(row, col)` ek cell ke paas ke cells deta hai, board ke bahar wale bhi, jinhe tumhare board ko chhodna hai. `Watcher` ko `opened(cells)` aur `ended(state)` bataya jaata hai.

- `AllAround()`: aas paas ke 8 cells. `Sides()`: wo 4 cells jinki side milti hai.

`MineBoard(rows, cols, mines, neighbours)`: `mines` cells ki list hai (row, column). Shuru mein sab cells band hain. Cell ka **number** hai: uske paas ke kitne cells mein mine hai.

- `reveal(row, col)` pehla sahi baithne wala word deta hai:
  - `over`: game khatam ho chuka; `outside`: aisa cell nahi; `open`: pehle se khula; `flagged`: uspar flag hai
  - `boom`: wo mine hai. Wo khulta hai aur game haar gaye.
  - `safe`: wo khulta hai. **Jab bina mine wala cell khulta hai aur uska number 0 hai, to uske paas ka har band cell jispar flag nahi, wo bhi khulta hai**, aur aise hi aage.
- `flag(row, col)`: `over`, `outside` ya `open` upar ki tarah. Warna wahan flag lagata hai (`set`) ya use hatata hai (`removed`).
- `revealAround(row, col)`: `over` ya `outside` upar ki tarah. `wait` jab cell band ho, ya paas ke flags theek uske number jitne na hon, ya paas mein bina flag wala koi band cell na ho. Warna wo saare cells upar wale niyam se kholta hai aur unme mine thi to `boom`, nahi to `safe` deta hai.
- `state()`: `lost` jab koi mine khuli ho, `won` jab bina mine wala har cell khula ho, warna `playing`. Flags se fark nahi padta.
- `minesLeft()`: mines minus flags; 0 se neeche ho sakta hai.
- `show()`: har row ka ek text: flag ke liye `F`, baaki band cell ke liye `#`, khuli mine ke liye `*`, warna number.
- `addWatcher(watcher)`: jis call ne cells khole uske baad har watcher ko ek baar bataya jaata hai, jodne ke kram mein: `opened`, is call ne kitne cells khole. Phir game khatam hua ho to sabko `ended`, state ke saath. **Watcher board se pooch sakta hai, isliye tab tak board poora badal chuka ho.**

Program ke apne neighbours aur watchers hain. Python ke naam: `reveal_around`, `mines_left` aur `add_watcher`.
