Ek insaan ke liye tree ka jawab, aur har column ke liye wo sabse tang range nikaalo jo poochhe gaye sawaal saabit karte hain, taaki keh sako "tumhari income 20 se upar aur zyada se zyada 35 hai, umar 30 se upar hai".

Tree paanch arrays mein hai; node 0 upar hai. Sawaal wala node `i` row ko `left[i]` bhejta hai jab `x[feature[i]] <= threshold[i]`, warna `right[i]`. Leaf mein `left[i] = right[i] = -1` (`feature` `-1`, `threshold` 0) aur jawab `value[i]`; baaki nodes ki value 0.

Neeche jaate hue ek hi column kai baar poocha ja sakta hai, aur baad wala sawaal pehle wale se **kam** bata sakta hai. Sirf is insaan se poochhe sawaalon se har column `j` ke liye nikaalo

$$\text{low}_j < x_j \le \text{high}_j$$

Koi sawaal neeche ka sira na de to `low[j]` `-1000000`; upar ka na de to `high[j]` `1000000`.

**`reasons(x, feature, threshold, left, right, value)` likho.** `x` `d` lambai ka 1-D float array hai. **`answer, low, high` return karo:** leaf ka number aur `d` lambai ke do arrays. Inputs mat badalna.
