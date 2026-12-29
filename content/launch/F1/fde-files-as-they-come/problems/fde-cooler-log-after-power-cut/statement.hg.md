JSON objects ke log se har poora record padho, aur damaged lines ki list do.

Doodh ka cooler har line par ek JSON object likhta hai. Bijli jaane par line beech mein ruk jaati hai, aur agla object us tukde ke theek peeche likha jaata hai. Dairy cooperative isi log se doodh ka paisa deti hai.

```
{"id": 71, "litres": 640, "temp": {"top": 4, "low": 3}}
{"id": 72, "lit{"id": 73, "litres": 655}
{"id": 74, "litres": 660}{"id": 75, "litres": 662}
{"id": 76, "temp": {"top": 5}, "li
```

**`read_log(text)` likho.** Har line ko baayein se daayein padho:

1. Jahan **poora** JSON object shuru hota hai, use ek tukde mein lo, andar ke sab kuch ke saath, aur uske ant ke peeche se aage badho.
2. Usme key `id` ho to wo record hai. Bina `id` ka poora object record nahi hai.
3. Kisi character par koi poora object shuru na hota ho to us character ko chhod do aur agle par jao.

Line **damaged** hai agar us par, spaces ke alawa, kuch bhi aisa ho jo kisi record ka hissa nahi. Ek line par do poore records damage nahi hain. Khaali line damaged nahi hai, par gini jaati hai.

**`(records, damaged)` return karo:** records dicts ki tarah, log ke kram mein, dohraaye hue bhi, aur damaged lines ke numbers, 1 se gine hue.

Upar records 71, 73, 74 aur 75 hain, aur lines 2 aur 4 damaged hain.
