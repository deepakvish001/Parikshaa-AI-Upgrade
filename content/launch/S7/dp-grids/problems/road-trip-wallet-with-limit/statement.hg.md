Grid paar karne ke liye kam se kam kitne paise se shuru karna padega, taaki paisa kabhi 0 se neeche na jaaye.

Map me `n` rows aur `m` columns ke towns hain. Tum upar-baayein town se neeche-daayein town tak jaate ho, sirf **right** ya **down**. Har town tumhare paise ko ek number se badalta hai: positive matlab wahan **kamaate** ho, negative matlab **kharch** karte ho.

- Wallet me zyada se zyada `cap` rupaye aate hain. `cap` se upar ka paisa **turant kho jaata hai**.
- Kisi bhi town ke baad paisa **0 se neeche nahi** girna chahiye, pehle town me bhi nahi.

**Sabse kam starting paisa return karo**, `0` se `cap` ke beech, jisse koi ek path kaam kare. Agar poora bhara wallet bhi kaafi nahi, to `-1` return karo.

Function `startMoney(change, cap)` likho (Python aur C me: `start_money`) jo ye lautaye.
