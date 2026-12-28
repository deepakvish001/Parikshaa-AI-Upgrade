Ek scooter dukaan apne darwaaze par ek sawaal poochna chahti hai: "kya aapki battery zyada se zyada ... mahine purani hai?" Jawab se fault ke baare mein jitna ho sake utna pata chalna chahiye. Dukaan ke paas purane records hain: har scooter ki battery ki umar aur `k` mein se kaunsa fault tha.

Cut har us scooter ko left group mein bhejta hai jiska `age <= cut` ho, baaki ko right mein. Jis group mein fault $c$ ka hissa $p_c$ hai, wo itna mila-jula hai

$$\text{mix} = 1 - \sum_{c} p_c^2$$

aur jo cut $n$ mein se $n_L$ aur $n_R$ scooters ke group banaye, uska score hai

$$\text{score} = \frac{n_L}{n} \cdot \text{mix}_L + \frac{n_R}{n} \cdot \text{mix}_R$$

jahan $\text{mix}_L$ left group ka mix hai aur $\text{mix}_R$ right group ka. Chhota score behtar hai. Sirf ye cuts chalte hain:

- cut do **alag** ages ke theek beech mein ho, jo ages ko kram mein rakhne par padosi hon;
- dono groups mein kam se kam `min_part` scooters hon.

**`best_cut(age, fault, k, min_part)` likho.** `age` 1-D float array hai aur `fault` 1-D integer array, values 0 se `k - 1` tak. Sabse chhote score wala allowed cut aur wo score return karo. Jo scores sabse chhote se `1e-9` ke andar hon wo uske barabar maane jaate hain; unmein se **sabse chhota cut** return karo. Agar koi cut allowed nahi, to `-1` aur poori dukaan ka mix return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
