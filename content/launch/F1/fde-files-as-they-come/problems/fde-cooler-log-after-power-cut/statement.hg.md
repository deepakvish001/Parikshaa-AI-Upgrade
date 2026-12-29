Har gaon ke centre par doodh ke liye ek cooler hai, aur cooler log likhta hai: har line par ek JSON object. Bijli jaati hai to line beech mein ruk jaati hai. Bijli aati hai to agla object us tukde ke theek peeche likha jaata hai, bina nayi line ke. Dairy cooperative isi log se doodh ka paisa deti hai, isliye koi poora record khona nahi chahiye.

```
{"id": 71, "litres": 640, "temp": {"top": 4, "low": 3}}
{"id": 72, "lit{"id": 73, "litres": 655}
{"id": 74, "litres": 660}{"id": 75, "litres": 662}
{"id": 76, "temp": {"top": 5}, "li
```

**`read_log(text)` likho.** `(records, damaged)` return karo: records dicts ki tarah, log ke kram mein, aur damaged lines ke numbers, jahan file ki pehli line 1 hai.

Har line ko baayein se daayein padho:

- Jahan **poora** JSON object shuru hota hai, use ek tukde mein lo, uske andar ke sab kuch ke saath, aur uske ant ke peeche se aage badho.
- Usme key `id` ho to wo record hai. Bina `id` ka poora object record nahi hai: wo kate hue record ka andar ka hissa hai, ya kuch aur.
- Kisi character par koi poora object shuru na hota ho to us character ko chhod do aur agle par jao.

Line **damaged** hai agar us par spaces ke alawa kuch bhi aisa ho jo kisi record ka hissa nahi. Ek line par do poore records damage nahi hain. Khaali line damaged nahi hai, par line gini jaati hai. Wahi record do baar aaye to use do baar return karo.

Upar ke log mein records 71, 73, 74 aur 75 hain, aur lines 2 aur 4 damaged hain.
