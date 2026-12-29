Dynamic array badhte waqt bank 0 se neeche na jaaye, aisi per push sabse chhoti fixed fees dhoondho.

Array **khaali, capacity `c`** se shuru hota hai. Har **push**:

- bhara nahi to cost **1**;
- **bhara** ho (size = capacity) to pehle har token **`f` guna** bade array me copy hota hai, phir likha jaata hai: cost **1 + size**.

Har push par tum bank me **fixed fees `P`** daalte ho, phir push ki asli cost nikalti hai. `P` koi bhi fraction ho sakta hai. Bank 0 se shuru hota hai aur kisi push ke baad **0 se neeche nahi** jaana chahiye.

Jaise `c = 1`, `f = 2`: pushes 1, 2, 3, 4, 5 ki cost `1, 2, 3, 1, 5` hai (pushes 2, 3 aur 5 1, 2 aur 4 tokens copy karte hain). `P = 2` par 3 pushes ke baad bank `6 - 6 = 0`, par 5 ke baad `10 - 12 = -2`. `P = 3` par kabhi 0 se neeche nahi jaata.

`t` din hain. **Har din ke liye wo sabse chhota `P` print karo jo `n` pushes me se har ek ke baad bank ko 0 ya zyada rakhe, lowest terms me fraction `p/q`** (`q ≥ 1`). Is example ka jawab `12/5` hai: 5 pushes ke baad bank theek 0. Jawab kam se kam `1/1` hai.

Function `fairFee(n, c, f)` likho (Python aur C me: `fair_fee`) jo do numbers `p` aur `q` lautaye.

`n` aur `c` `10^18` ho sakte hain, to ek-ek push nahi kar sakte. Floating point use mat karo. C++ aur Java me `capacity · f` 64 bits se overflow ho sakta hai, to guna se pehle check karo.
