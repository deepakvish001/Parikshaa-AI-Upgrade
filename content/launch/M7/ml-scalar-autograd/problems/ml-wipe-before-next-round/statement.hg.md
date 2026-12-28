Chaar parameters $a, w, b, c$ mein se har ek ka khate mein apna page hai. Har round har page par ek aur slope likh deta hai. Kuch pages ka hisaab har round hota hai, kuch ka kuch rounds baad, aur kuch ka kabhi nahi.

Row $(x, y)$ wale round ka model aur loss ye hain

$$\text{guess} = a \cdot \tanh(w x + b) + c, \qquad \text{loss} = (\text{guess} - y)^2$$

Starter mein ek chhota engine diya hai:

- `Entry` ek `value` aur ek `slope` (shuru mein 0.0) rakhti hai aur yaad rakhti hai ki wo kaise bani.
- `round_loss(params, x, y)` ek row ka loss ek nayi `Entry` ke roop mein banata hai.
- `loss.settle()` apne neeche ki har entry ke liye loss ka slope nikalta hai aur use us entry ke `slope` mein **jodta** hai. Purana slope wo kabhi saaf nahi karta.

**Do functions likho.**

1. `wipe(entries)` in entries ka `slope`, aur kisi aur ka nahi, wapas 0.0 karta hai.
2. `train(params, rows, every, rate)` rows ko kram se leta hai, ek round mein ek row. Round 1 pehli row hai. Har round mein loss banao aur settle karo. Phir har parameter `i` ko dekho: agar `every[i]` 0 nahi hai aur round number ko poora divide karta hai, to aaj us parameter ka din hai. Wo `value = value - rate * slope` se chalta hai, page par jo kuch likha hai us sab ke saath, aur phir uska page wipe hota hai.

Jis parameter ka `every[i]` 0 hai, wo kabhi nahi chalta aur kabhi wipe nahi hota. Ek round ke saare moves us round ke settle hone ke baad hote hain. `train` `params` ki chaaron entries ko badalta hai aur kuch return nahi karta.
