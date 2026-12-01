Spiral walk pehle bahar ki ring leti hai, phir uske andar wali. **4 boundaries** rakho: `top` aur `bottom` abhi tak use na hui pehli aur aakhri rows hain, aur `left` aur `right` columns ke liye yahi karte hain. Har side jo tum chalte ho, ek row ya ek column khatam karti hai, to ek boundary andar aati hai.

```text
top = 0, bottom = n - 1, left = 0, right = m - 1
while top <= bottom and left <= right:
    top row:      j = left .. right,  then top++
    right column: i = top .. bottom,  then right--
    if top <= bottom:  bottom row:  j = right .. left, then bottom--
    if left <= right:  left column: i = bottom .. top, then left++
```

Do `if` checks kyun? Pehli do sides `top` aur `right` ko hila deti hain. Agar sirf ek row bachi thi, to `top` ab `bottom` ke aage hai, aur bottom row wahi row hai jo tumne abhi chali. Use dobara chalne se wo do baar print hoti hai. Ek column bacha ho to bhi yahi dikkat hai. Pehli do sides ko check nahi chahiye: `while` ne kam se kam ek row aur ek column ka vaada kiya tha.

Suresh Indore me halwai hai. Wo ek tray se barfi ke tukde pack karta hai, pehle bahar ki ring, clockwise. **Worked example 1** template ko 5 trays par chalata hai, tukde row by row numbered. 3 × 5 tray deti hai `1 2 3 4 5 10 15 14 13 12 11 6 7 8 9`. Iski andar ki ring akeli row `7 8 9` hai, isliye wahan stop check zaroori hai. 1 × 4 aur 4 × 1 trays har tukda ek baar deti hain.

**Anticlockwise** jaane ke liye 4 boundaries wahi rakho aur sides ka kram badlo: left column neeche, bottom row right, right column upar, top row left. Checks 3rd aur 4th sides ki raksha karte hain. Hands-on task yahi maangta hai.

**Snake** walk aasan hai: even rows left se right, odd rows right se left, `if (i % 2 == 0)` se chuna hua.

> **Note:** Har cell ek baar li jaati hai, to walk O(nm) hai. Output gino: usme theek n·m numbers hone chahiye.
