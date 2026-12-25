## Samasya

**Tables apna offer jab chahe badlein aur final rakam ek hi saanjhe rule se bane, ye kaise?**

```text
Input                Output
8                    ok
add 1 200            283
add 1 100            bad offer
offer 1 percent 10   283
due 1                paid 283
offer 1 bogo 1       0
due 1
close 1
due 1
```

Table 1 par 300 ka khana aur 10% off hai, to 270 aur 13. `bogo` par `null` aata hai, isliye program purana offer rakhta hai.

## Samasya samjho

- `add` khana badalta hai; `offer` sirf rule badalta hai.
- Rakam poochhne par nikalti hai, kahin store nahi hoti.

> **Note:** flat offer us waqt ke total par tika hai.

## Hal tak pahuncho

### Example 1: sabse mehngi dish pehle aayi

`star 20` chuno, phir 500 aur 40 add karo. Sabse mehngi 500 hai, to 540 mein se 100 kam. Bache 440 par 22 charge, aur table par 462 baaki.

**Kyun ye example?** aakhri dish lete to sirf 8 kam hote.

### Brute force

Dishes ke daam list mein rakho aur har `due` aur `more` par jodo. Ek table par 50000 dishes aur 50000 sawaal ho to arabon steps.

### Optimal

`Offer` mein ek abstract method hai, isliye `Offer.of` aisa lambda lauta sakta hai jo `x` pakad kar rakhe. `Billable` `due()` ek baar default method mein likhta hai, `food()` aur `off()` se, jo class deti hai. `Table` `Comparable` bhi hai, to `more` ek `compareTo` hai. Table ke andar total aur maximum rakho, `add` mein update karo, aur discount offer se zaroorat par hi maango. Close matlab nayi `Table`.

## Code likho

Ek `Table` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: offer chunte waqt hi discount nikaal lena; baad mein aayi dishes chhoot jaati hain.

**Object mein facts rakho, rule ko interface ke peeche rakho, aur result maangne par nikaalo.**
