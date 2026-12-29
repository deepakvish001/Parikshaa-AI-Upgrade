## Samasya

**Slab ek baar rakho aur fee, table aur heaviest weight unhi se nikalo.**

```text
Input         Output
6             70
fee 700       55
set 750 55    1-500:40 501-750:55 751-1000:70 1001-2000:120
fee 700       750
table         -1
heaviest 60
fee 2001
```

Slab `(750, 55)` ke saath pairs 500, 750, 1000 aur 2000 hain. 700, 750 ke andar aata hai aur 55 ka hai, aur 60 rupaye jis aakhri slab ko de sakte hain wo 750 hai.

## Samasya samjho

- Slab do number hai. Uska shuru ka weight store nahi hota, kyunki wo pichhla slab tay karta hai.
- Ek jaisi rows ko jodna sirf print ki baat hai. Pairs alag rehte hain, taaki baad ka badlav unhe phir alag kar sake.
- Bhaari slab sasta bhi ho sakta hai, isliye `heaviest` ko sab dekhne hain.

> **Note:** Isi ko single source of truth kehte hain: ek jagah likho, baaki sab wahin se padho.

## Hal tak pahuncho

### Example 1: teen slab wala counter, 100 par 30, 250 par 30 aur 500 par 40

Pehle do ki fee ek hai, isliye table `1-250:30 251-500:40` hai. 250 hatao. Ab 200 gram 500 ke andar aata hai aur 40 ka hai, aur table `1-100:30 101-500:40` kehti hai. Kisi ko row theek nahi karni padi.

**Kyun ye example?** Ek pair hatne se fee, row aur shuru ka weight ek saath badalte hain.

### Brute force

Rows ko apni alag list mein rakho aur har badlav par update karo. Set aur drop dono mein marammat chahiye, ek jaise saath wale slab mein aur bhi, aur pehli bhool ke baad dono list alag ho jaati hain.

### Optimal

Pairs ko sorted map mein rakho, ya poochhne par sort karo. `setSlab` aur `dropSlab` sirf is map ko chhute hain. Teeno sawaal use padhte hain, aur `table()` har baar nayi list banata hai. Map object ka apna hai, isliye har card ke apne slab hain.

```text
   RateCard
    - slabs: upto -> fee, in order      <- the only place
    setSlab(upto, fee)      writes
    dropSlab(upto)          writes
    ------------------------------
    fee(weight)             reads
    table()                 reads, joins equal neighbours
    heaviest(money)         reads

   program 1 -----> 0..* RateCard   (each with its own slabs)
```

## Code likho

Ek `RateCard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s log s) for a question about s slabs hai aur extra space O(s) hai.

Aam galti: Jo nikala ja sakta hai use store karna, jaise chhapi rows ya shuru ke weight. Dekhne mein tez lagta hai, par use haath se sahi rakhna padta hai.

**Fact ek baar rakho aur baaki usi se nikalo.**
