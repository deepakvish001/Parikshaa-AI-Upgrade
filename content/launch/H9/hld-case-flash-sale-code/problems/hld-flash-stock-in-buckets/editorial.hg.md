## Samasya

**Kai gintiyon se ek saath lamps do, khatam hue holds wapas lo, aur hold aur bike hue lamps kabhi kul stock se zyada na hon.**

```text
Input      Output
11         4 held
5 2 10 2   6 held
hold 0 4   8 busy
hold 0 6   8 held
hold 0 8   2 held
hold 1 8   4 paid
hold 1 2   free 0 1
pay 3 4    free 1 1
free 9     6 no hold
free 10    free 3 1
pay 10 6
free 11
```

Buyers 4, 6 aur 8 ka bucket 0 hai. Pace 2 hai, isliye `8` ko ek second baad phir aana padta hai. Phir bucket khaali hai, isliye `2` ke liye wo bucket 1 se ek lamp laata hai.

## Samasya samjho

- Free, hold wale aur bike hue lamps milakar hamesha `total` hain.
- `busy` matlab row thak gayi, `wait` matlab abhi har lamp kisi ke paas hai, `sold out` aakhri baat hai.
- Lamp buyer ke bucket me wapas aata hai, chahe pehle kahin bhi raha ho.

> **Note:** Hold khatam hone par apne aap kuch nahi hota. Agli call use dhoondhti hai aur pehle lamp lautati hai.

## Hal tak pahuncho

### Example 1: cancel hua hold jiski ghadi abhi chal rahi hai

`keep` 6 lo. Buyer 3 0 par hold leta hai, hold number 1, 2 par cancel karta hai aur 4 par phir hold leta hai, number 2. 6 par number 1 ki ghadi khatam hoti hai, par buyer ka hold ab number 2 hai, isliye kuch wapas nahi aata. Number 2 10 par khatam hota hai.

**Kyun ye example?** Number na hon to lamp 6 par free ho jaata jabki uska buyer abhi paise de raha hai, aur do log ek lamp ke paise dete.

### Brute force

Har call par har lamp dekho. 2000 lamps aur 3000 calls par ye 6,000,000 kadam hain; asli sale me dono kahin zyada hote hain.

### Optimal

Har bucket ki ginti, buyer se hold number ka map, aur holds ki ek line rakho. Saare holds barabar chalte hain, isliye line pehle se samay ke kram me hai aur sirf uska aage ka sira dekhna hota hai. Lamps le jaane se do gintiyan badalti hain. Asli database me dono badlaav ek hi transaction me hone chahiye, warna beech ka crash lamps kho deta hai ya naye bana deta hai.

## Code likho

Ek `Stock` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call, O(k) when lamps are moved hai aur extra space O(k + holds) hai.

Aam galti: Payment aur ghadi ko ek doosre se anjaan rakhna. Tab ghadi bike hue lamp ko phir sale par rakh deti hai, aur galti kai minute baad dikhti hai.

**Tezi ke liye ginti baanto, par har lamp ki theek ek hi jagah rakho.**
