Ek aise box ke kai test results diye hain jo poora kharab ho sakta hai; asli chances aur naive wala nikaalo.

Har patient ke saare cards ek hi sealed box se aate hain.

- `prior`: patient ke beemar hone ka chance;
- `hit`: achhe box me beemar patient ke liye positive card ka chance;
- `wrong`: achhe box me swasth patient ke liye positive card ka chance;
- `bad`: box kharab hone ka chance, beemar aur swasth dono ke liye same;
- `stuck`: kharab box me positive card ka chance, patient koi bhi ho (1 matlab har card positive, 0 koi nahi).

Patient ki haalat **aur** box ki haalat pata ho to cards independent hain.

Laaparwaah doctor saare cards ko average rate se independent maanta hai:

$$\text{avg}_{\text{ill}} = \text{bad} \cdot \text{stuck} + (1 - \text{bad}) \cdot \text{hit}$$

$$\text{avg}_{\text{healthy}} = \text{bad} \cdot \text{stuck} + (1 - \text{bad}) \cdot \text{wrong}$$

**`one_box(prior, hit, wrong, bad, stuck, cards, positives)` likho.** Pehle paanch floats hain. `cards`, `positives` 1-D poore numbers ke arrays: patient `i` ne `cards[i]` cards use kiye, `positives[i]` positive.

**Teen float arrays return karo, har patient ki ek value:**

1. cards dekh kar patient ke beemar hone ka asli chance;
2. cards dekh kar box kharab hone ka chance;
3. laaparwaah doctor wala beemari ka chance.

Ek patient ke das lakh tak cards ho sakte hain. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
