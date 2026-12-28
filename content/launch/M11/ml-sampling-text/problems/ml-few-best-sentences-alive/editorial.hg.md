## Samasya

**Sentences ko word by word badhao, har step mein sabse achhe kuch rakho, aur finished walon mein se aise score se chuno jo lambe sentences se bhi fair ho.**

```text
Input               Output
1                   1 2 0
3 2 3 1.00          -0.583333
-3.00 -0.50 -1.00
-2.00 -1.50 -1.00
-0.25 -1.00 -2.00
```

"2 0" pehle khatam hota hai, score -0.625, par "1 2 0" ek step baad -1.75 / 3 = -0.583 ke saath khatam hota hai, jo bada hai.

## Samasya samjho

- Kaun rahega ye total tay karta hai; length wala score sirf finished sentences ko compare karta hai.
- Finished sentence apne step mein ek jagah leta hai, baad mein koi nahi.
- Totals kabhi badhte nahi, isliye bhaag diye bina chhote sentences lagbhag hamesha jeet jaate.

> **Note:** Ye exact search nahi hai. Kamzor pehle word wala sabse achha sentence shuru mein hi kho sakta hai.

## Hal tak pahuncho

### Example 1: words a aur b aur ek end word

Pehle words: a -1, b -1.25. a ke baad sabse achha word b hai, -2; b ke baad end word sirf -0.25 leta hai. Width 1 mein a rehta hai, phir "a b" total -3; do steps ke baad alpha 1 par score -1.5 hai. Width 2 dono rakhta hai, aur "b end" ka score -1.5 / 2 = -0.75 hai.

**Kyun ye example?** Wahi table behtar sentence deti hai jaise hi kamzor pehla word ek step aur zinda reh sake.

### Brute force

Har candidate ke liye poora sentence copy karo. 300 words, width 50 aur 1200 steps par ye 18 million candidates hain, har ek 1200 words tak ki list.

### Optimal

Zinda sentences ke totals aur aakhri words arrays mein rakho. `total[:, None] + table[last]` mein saare candidates hain, har zinda sentence ki ek row. Flat table ka stable ghatta sort rank aur ties muft mein deta hai; time bachane ke liye `np.partition` pehle sabse chhota rehne wala total dhoondhta hai, aur sirf utne ya usse achhe candidates sort hote hain; jagah ko `V` se bhaag do to parent aur word milte hain. Ek step mein sabki length barabar hai, isliye sirf pehla finished candidate jeet sakta hai. Words aur parents rakho, aur ant mein peeche chalo.

## Code likho

Input padho, `best_sentence` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(longest * width * V * log(width * V)) hai aur extra space O(longest * width + width * V) hai.

Aam galti: Parent ki jagah zinda sentences mein rakhna aur use saare bache walon mein dhoondhna. Usse pehle koi finished sentence ho to ye galat hai.

**Kam saath rakho, yaad rakho ki har sentence kahan se aaya, aur words sirf ek baar padho.**
