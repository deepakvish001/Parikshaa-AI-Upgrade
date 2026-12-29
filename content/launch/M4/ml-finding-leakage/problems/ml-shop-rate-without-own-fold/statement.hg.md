Har delivery ki shop ki jagah us shop ka return rate rakho, jo sirf **doosre** folds ki rows se nikle, taaki koi row khud ko na gine. Saamaan wapas aaya to `back` 1, warna 0.

Fold $f$ mein shop $s$ ki row $i$ lo, aur sirf un rows ko dekho jo fold $f$ mein **nahi** hain:

- $C$ unme shop $s$ ki rows ki ginti hai, aur $S$ unme se kitni wapas aayin;
- $\mu$ un **saari** rows mein wapas aane ka hissa hai, shop koi bhi ho.

Diye gaye poore number `m` ke saath, jo chhoti shops ko $\mu$ ki taraf kheenchta hai, rate hai

$$r_i = \frac{S + m \cdot \mu}{C + m}$$

Agar fold $f$ ke bahar shop $s$ ki koi row nahi, to $r_i = \mu$, chahe `m` 0 ho.

**`fold_rates(shop, back, fold, m)` likho.** Pehle teen barabar lambai ke 1-D integer arrays hain. Har row ke rate wala **1-D float array return karo**, rows ke kram mein.

Kam se kam do alag folds aate hain, par kuch fold numbers ki koi row nahi ho sakti. 50000 rows ho sakti hain, isliye har row ke liye sab dobara dekhna bahut time lega. Inputs mat badalna.
