Poora training loop likho jise kisi bhi chhote batch (rows ki **plate**) ke baad roka aur phir chalaya ja sake, step ke beech mein bhi.

**`work(job, state, plates)` likho.** Ye job ko **zyada se zyada** `plates` aur plates tak chalata hai aur naya state return karta hai. Pehli call mein `state` `None` hai. Calls ke beech state `json.dumps` se save hokar wapas padha jaata hai, to usme sirf plain numbers, strings, booleans, lists aur dictionaries ho sakte hain, aur pichhli call ka aur kuch nahi bachta. Driver end mein ye keys padhta hai: `steps`, `epochs`, `best`, `best_w`, `w`.

Model $\hat{y} = X w$ hai, mean squared loss ke saath:

1. Har epoch mein rows order mein aati hain, ek baar mein `plate` rows; aakhri plate chhoti ho sakti hai.
2. Har `group` plates ke baad, aur epoch ki aakhri plate ke baad, ek **step** hota hai. Uska slope $g$ **pichhle step ke baad ki saari rows** par hai: $g = \frac{2}{r} \sum (x_i^\top w - y_i)\, x_i$, $r$ rows.
3. $\|g\| >$ `clip` ho to $g$ ko chhota karke length `clip` karo.
4. Step number $s$ (1, 2, ... poore job mein) ka rate $\text{rate} \cdot \frac{s}{\text{warm}}$ hai jab tak $s \le$ `warm`, phir $\text{rate} \cdot 0.5^{\lfloor (s - \text{warm}) / \text{half} \rfloor}$. Phir $w \leftarrow w - \text{rate}_s \cdot g$.
5. Epoch ke aakhri step ke baad validation loss $(x^\top w - y)^2$ ka mean hai. Wo `best - gain` se **kam** ho to `best` banta hai aur `best_w` $w$ ki copy; warna epoch kharab hai. Pehla epoch hamesha best banta hai.
6. Job `patience` lagaatar kharab epochs ke baad, ya `epochs` epochs ke baad khatam hota hai. Khatam job aage ki calls ignore karta hai.

Step aur epoch ka check usi call mein hote hain jisme unhe laane wali plate thi. Pehla epoch khatam hone se pehle `best` `-1` hai aur `best_w` mein shuru ke weights hain.

Calls hazaaron ho sakti hain, to ek call ka kharcha lagbhag uski plates jitna hi hona chahiye. `job` ki keys starter mein likhi hain.
