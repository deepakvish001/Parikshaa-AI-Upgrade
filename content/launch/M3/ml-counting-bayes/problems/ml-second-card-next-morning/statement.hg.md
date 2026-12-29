Kai test cards ke baad beemari ka chance aur agle card ke positive hone ka chance lautao.

Saare numbers 0 aur 1 ke strictly beech hain:

- `prior`: kisi card se pehle beemari ka chance;
- `hit`: beemar hone par positive card ka chance;
- `wrong`: swasth hone par positive card ka chance.

Patient saari subah beemar hai ya saari swasth. Ye pata ho to cards independent.

**`after_cards(prior, hit, wrong, cards, positives)` likho.** `cards`, `positives` same lambai ke 1-D poore numbers ke arrays: patient `i` ne `cards[i]` cards liye, `positives[i]` positive.

**Usi lambai ke do float arrays return karo:**

1. in cards ke baad patient ke beemar hone ka chance;
2. in cards ke baad **agle** card ke positive hone ka chance.

Patient ka koi card na ho ya das lakh hon; jawab sahi rehne chahiye. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
