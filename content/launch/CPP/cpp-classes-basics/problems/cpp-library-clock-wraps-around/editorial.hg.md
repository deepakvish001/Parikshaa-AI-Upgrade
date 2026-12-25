## Samasya

**Kaunsi class kisi bhi ghante aur minute ko din ka asli time banati hai aur uske sawaalon ka jawab deti hai?**

```text
Input           Output
2               09:30 09:00 10:15 1410
9 30 9 0 45     23:50 00:10 00:10 20
23 50 0 10 20
```

Pehli line 09:30 mein 45 minute jodti hai. Doosra time 09:00 aaj nikal chuka hai, isliye intezaar aadhi raat paar karta hai: 1410 minute.

## Samasya samjho

- Print hue times hamesha ek din ke andar hote hain.
- `later` doosra object return karta hai, to pehli clock apna purana time hi dikhati hai.

> **Note:** driver `const` clocks rakhta hai, isliye har padhne wala method `const` hona chahiye.

## Hal tak pahuncho

### Example 1: ulta type hua time

`-2` ghante aur `30` minute lo. Milakar minus 90 minute. 1440 se remainder phir bhi minus 90 hai, to 1440 jodo aur 1350 milta hai. Ye 22 ghante 30 minute hai, to ghadi 22:30 dikhati hai.

**Kyun ye example?** negative remainder ki marammat ek hi jagah, ek hi baar hoti hai.

### Brute force

Number range mein aane tak 1440 jodte ya ghatate raho. Sahi hai, par million million ke paas wale values ko ek line ke liye karodon steps chahiye.

### Optimal

Ek number store karo, aadhi raat ke baad ke minute. Constructor pehle ghanton ko 24 se aur minutes ko 1440 se chhota karta hai, taaki overflow na ho, phir jod ko wrap karta hai. Wrap hui value negative nahi hoti kyunki doosre `%` se pehle 1440 judta hai. Doosri clock tak ki doori difference ka wahi wrap hai.

## Code likho

Ek `Clock` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: sirf `%` lagana, jisse negative input par negative time bach jaata hai.

**Constructor har object ko valid banaye, to kisi method ko dobara chinta nahi.**
