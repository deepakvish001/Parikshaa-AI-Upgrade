Chaar parameters train karo jahan har ek sirf apne rounds par update hota hai, to tab tak uska slope jama hota rehta hai.

Parameters $a, w, b, c$ hain. Row $(x, y)$ ke liye:

$$\text{guess} = a \cdot \tanh(w x + b) + c, \qquad \text{loss} = (\text{guess} - y)^2$$

Starter engine:

- `Entry` mein `value` aur `slope` (shuru mein 0.0) hai, aur wo yaad rakhta hai ki kaise bana.
- `round_loss(params, x, y)` ek row ka loss naye `Entry` ke roop mein banata hai.
- `loss.settle()` apne neeche ki har entry ke liye loss ka slope nikaalta hai aur us entry ke `slope` mein **jodta** hai. Purana slope kabhi saaf nahi karta.

**Do functions likho.**

1. `wipe(entries)` inhi entries ka `slope` wapas 0.0 karta hai, aur kisi ka nahi.
2. `train(params, rows, every, rate)` rows ko order mein leta hai, har round mein ek, round 1 se. Har round mein loss banao aur settle karo. Phir har parameter `i` dekho: agar `every[i]` 0 nahi hai aur round number ko poora divide karta hai, to use `value = value - rate * slope` se hilao, slope mein jama sab ke saath, aur phir use wipe karo.

Jis parameter ka `every[i]` 0 hai wo kabhi nahi hilta aur kabhi wipe nahi hota. Ek round ke saare moves us round ki settling ke baad hote hain. `train` `params` ki chaar entries badalta hai aur kuch return nahi karta.
