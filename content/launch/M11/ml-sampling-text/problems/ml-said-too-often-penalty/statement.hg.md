Word game mein jo player khud ko dohraata hai wo boring lagta hai. Isliye program har us word ka score ghatata hai jo pehle bola ja chuka hai, **do steps** mein. Word $w$ ka score $s$ hai aur wo ab tak $c$ baar bola gaya hai, $c \ge 1$.

**Step 1.** Word ka chance `push` factor se kam hona chahiye, jo kam se kam 1 hai. Ye **ek hi baar** lagta hai, chahe word kitni bhi baar bola gaya ho:

$$s' = \frac{s}{\text{push}} \text{ if } s > 0, \qquad s' = s \cdot \text{push} \text{ if } s \le 0$$

**Step 2.** Word har baar bole jaane ke liye `often` deta hai, aur `once` sirf ek baar:

$$s'' = s' - \text{often} \cdot c - \text{once}$$

Jo word kabhi nahi bola gaya, uska score wahi rehta hai.

**Editor wala program yahi karne ke liye hai, par wo toota hua hai.** Wo bina error ke chalta hai. Players do baatein batate hain: kuch words bole jaane ke baad *zyada* aane lagte hain, aur jo word kai baar bola gaya uska score rules se bilkul mel nahi khaata. Chhote games mein, jahan har word ek baar bola gaya aur saare scores positive the, kisi ne kuch nahi dekha.

**`calm_scores(scores, said, push, often, once)` ko theek karo.** `scores` 1-D float array hai, `said` 1-D integer array jisme ab tak bole gaye words ke number kram se hain; wo khaali ho sakta hai. Naye scores ek naye array mein return karo. `scores` ko mat badalna. Program lambe games ke liye bhi kaafi tez hona chahiye.
