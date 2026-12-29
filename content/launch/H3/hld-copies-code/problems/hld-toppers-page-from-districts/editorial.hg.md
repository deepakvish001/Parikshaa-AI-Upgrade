## Samasya

**Kai servers ki sorted lists ko pages me jodo, aur network paar karne wali har row gino.**

```text
Input                      Output
7                          Asha:91 Dev:88
3                          moved 4
Asha:91 Binu:84 Charu:80   Ela:87 Binu:84
Dev:88 Ela:87 Farhan:60    moved 6
Gita:79                    Charu:80 Gita:79 Farhan:60
page 2                     moved 7
page 2
page 5
```

`Dev` ka doosra hona pakka karne ke liye 3 pehli rows aur `Binu` chahiye: 2 ke page ke liye 4 rows.

## Samasya samjho

- Jis shard se poocha nahi, uski sabse achhi row tumhari sab rows se behtar ho sakti hai, isliye har shard ko ek row dikhani hogi.
- Row dene ke baad sirf uska apna shard anjaan hai.
- Jo move hui par dikhi nahi, wo agle page ke liye tumhare paas rehti hai.

> **Note:** `None` me koi row nahi lagti, par ye jaanne ke liye shard se poochna pada.

## Hal tak pahuncho

### Example 1: 1 row ke do pages

Pehle shard me 9, 7, 5 hain aur doosre me 8, 6. Page 1: dono pehli rows move hoti hain, 9 diya, moved 2. Ab pehle shard par ek row udhaar hai, par kisi ne maangi nahi. Page 2: ab 7 move hota hai aur 8 se haarta hai, moved 3.

**Kyun ye example?** Turant refill karte to page 1 par 3 dikhta. Jo reader pehle page ke baad chala gaya, uske liye bhi keemat lagti.

### Brute force

Har shard se `k` rows lo aur sort karo. 200 shards aur 20 ke page par pehle page ke liye 4000 tak rows move hoti hain; aalsi tareeka zyada se zyada 219 move karta hai.

### Optimal

Heap me har shard ki zyada se zyada ek row rakho, aur un shards ki list jin par row udhaar hai. Har row dene se pehle udhaar wasool karo; phir sabse achhi nikaalo aur uske shard ko udhaar me likho. Page ke ant ke liye alag case nahi chahiye, udhaar bas ruka rehta hai. Heap entry me marks ke baad shard ki jagah hai, jo barabari suljhati hai.

## Code likho

Ek `Toppers` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log s) per row given out hai aur extra space O(s) hai.

Aam galti: Pop ke turant baad refill karna. Rows wahi aati hain, isliye reader ko pata nahi chalta; sirf ginti dikhati hai, aur kai chhote pages par ye badh jaata hai.

**Scatter-gather me keemat network ki hai, isliye row usi pal mangwao jab wo jawab badal sakti ho.**
