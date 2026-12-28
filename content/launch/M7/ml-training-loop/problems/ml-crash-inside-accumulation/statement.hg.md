Hostel ka computer room training jobs ko sirf chhoti baari deta hai, aur baari rows ki kisi bhi chhoti plate ke baad khatam ho sakti hai, step ke beech mein bhi. Tumhe poora training loop aisa likhna hai ki use kahin bhi kaata ja sake.

**`work(job, state, plates)` likho.** Ye job ko **zyada se zyada** `plates` aur plates tak aage badhata hai aur naya state return karta hai. Pehli call mein `state` `None` hai. Do calls ke beech state `json.dumps` se text mein likha jaata hai aur wapas padha jaata hai, isliye usmein sirf plain numbers, strings, booleans, lists aur dictionaries ho sakti hain, aur pichhli call ka aur kuch bacha nahi rehta. Aur kya rakhna hai ye tum par hai, par driver ant mein ye keys padhta hai: `steps`, `epochs`, `best`, `best_w`, `w`.

Job, model $\hat{y} = X w$ aur mean squared loss ke liye:

1. Har epoch mein rows kram se aati hain, ek baar mein `plate` rows; epoch ki aakhri plate chhoti ho sakti hai.
2. Har `group` plates ke baad, aur epoch ki aakhri plate ke baad, ek **step** hota hai. Uska slope $g$ **pichhle step ke baad ki saari rows** par mean squared loss ka slope hai: $g = \frac{2}{r} \sum (x_i^\top w - y_i)\, x_i$, jahan $r$ rows hain.
3. Agar $\|g\| >$ `clip` hai, to $g$ ko chhota karke lambai `clip` kar di jaati hai.
4. Step number $s$ (1, 2, ... poore job mein) ka rate $\text{rate} \cdot \frac{s}{\text{warm}}$ hai jab tak $s \le$ `warm`, aur uske baad $\text{rate} \cdot 0.5^{\lfloor (s - \text{warm}) / \text{half} \rfloor}$. Phir $w \leftarrow w - \text{rate}_s \cdot g$.
5. Epoch ke aakhri step ke baad validation loss, validation rows par $(x^\top w - y)^2$ ka mean hai. Agar wo `best - gain` se **kam** hai, to wo `best` ban jaata hai, aur `best_w` $w$ ki copy. Warna epoch bura tha. Pehla epoch hamesha best banta hai.
6. Job lagataar `patience` bure epochs ke baad, ya `epochs` epochs ke baad khatam hota hai. Khatam job aage ki saari calls ko ignore karta hai.

Step aur epoch ki check usi plate ka hissa hain jisne unhe laaya: wo usi baari mein hote hain. Pehla epoch khatam hone se pehle `best` `-1` hai aur `best_w` mein starting weights hain.

Baariyan hazaaron ho sakti hain, isliye ek call ka kharch lagbhag utna hi hona chahiye jitni plates par wo kaam karti hai. `job` ek dictionary hai; uski keys starter mein likhi hain.
