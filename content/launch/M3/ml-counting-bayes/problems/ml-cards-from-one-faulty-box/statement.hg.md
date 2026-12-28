Gaon ke camp mein har patient ko test cards ka ek sealed box milta hai, aur us patient ke saare cards usi se aate hain. Monsoon mein kuch boxes bheeg gaye. Bheega box **poora ka poora faulty** hai: uska koi bhi card ab patient ko dekhta hi nahi.

Paanch numbers camp ko batate hain:

- `prior`: patient ke bimaar hone ka chance;
- `hit`: achhe box mein, bimaar patient ka card positive aane ka chance;
- `wrong`: achhe box mein, healthy patient ka card positive aane ka chance;
- `bad`: box ke faulty hone ka chance, bimaar aur healthy dono ke liye barabar;
- `stuck`: faulty box mein card positive aane ka chance, patient chahe jo ho. `stuck` = 1 ho to har card positive dikhata hai, `stuck` = 0 ho to koi nahi.

Patient **aur** box dono ki haalat pata ho, to cards independent hain.

Ek laaparvaah doctor bhool jaata hai ki cards ek hi box ke hain. Wo ek card ke positive aane ka average chance leta hai, aur saare cards ko usi ke saath independent maan leta hai:

$$\text{avg}_{\text{ill}} = \text{bad} \cdot \text{stuck} + (1 - \text{bad}) \cdot \text{hit}$$

$$\text{avg}_{\text{healthy}} = \text{bad} \cdot \text{stuck} + (1 - \text{bad}) \cdot \text{wrong}$$

**`one_box(prior, hit, wrong, bad, stuck, cards, positives)` likho.** Pehle paanch floats hain. `cards` aur `positives` 1-D whole number arrays hain: patient `i` ne `cards[i]` cards use kiye, aur unmein se `positives[i]` positive aaye. Teen float arrays return karo, har patient ki ek value:

1. cards ko dekh kar patient ke bimaar hone ka asli chance;
2. cards ko dekh kar box ke faulty hone ka chance;
3. bimaari ka wo chance jo laaparvaah doctor nikaalta hai.

Ek patient ke das lakh tak cards ho sakte hain. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
