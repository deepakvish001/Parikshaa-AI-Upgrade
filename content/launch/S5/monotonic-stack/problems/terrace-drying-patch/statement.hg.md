May me Kaveri hostel ki ladkiyan terrace par papad sukhaati hain. Terrace `n` rows aur `m` columns ki square tiles ka ek grid hai. Ek tile ya to **khaali** (`.`) hai ya **blocked** (`#`): paani ki tanki, pipe, tooti tile.

Warden papad ke liye ek bada sooti kapda bichhaana chahti hai. Kapda ek **rectangle** hona chahiye jiske kinare tiles ki lines ke saath chalein, aur wo **sirf khaali tiles** dhak sakta hai.

Jaise, neeche ke terrace par sabse bada kapda beech ki rows aur columns ka khaali tiles wala 3 x 3 block dhakta hai: 9 tiles.

```text
..#..
.....
#...#
.....
```

**Aise sabse bade rectangle ka area print karo, tiles ki ginti me.** Agar har tile blocked hai, to `0` print karo.

Ek function `largestFreeRectangle(grid)` likho (Python me: `largest_free_rectangle`; C me helper `largest_in_histogram` jo ek row hal karta hai) jo area lautaye. Row-dar-row **column heights** banao aur har row ko **stack wale histogram** ki tarah hal karo: rectangles ek-ek karke aazmana `4 · 10^5` tiles ke terrace par bahut zyada slow hai.
