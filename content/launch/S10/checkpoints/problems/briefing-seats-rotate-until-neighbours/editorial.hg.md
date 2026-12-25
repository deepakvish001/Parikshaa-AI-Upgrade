## Samasya

**Pehli seeti batao jiske baad do chuni hui cadets padosi seats par hon.**

```text
Input           Output
7 1 4           8
2 3 1 5 6 7 4
```

Loops ki lengths 3 aur 4 hain. Sirf time 8 par dono cadets seats 3 aur 4 par hoti hain.

## Samasya samjho

- `p[i]` batata hai ki seat `i` wali cadet kahan jaati hai, ye nahi ki seat `i` par kaun aata hai.
- Har cadet hamesha apne ek hi loop par rehti hai.
- Jawab `n` se bahut bada ho sakta hai, 2 billion se bhi upar.

> **Note:** Dono cadets kabhi ek seat par nahi ho sakti, kyunki seeti sabko alag-alag seats par bhejti hai.

## Hal tak pahuncho

### Example 1: length 2 aur 3 ke loops

Pehli cadet seats 1, 5 par aur doosri seats 3, 7, 4 par ghoomti hai. 0 seeti par wo 1 aur 3 par, 1 par 5 aur 7, 2 par 1 aur 4, 3 par 5 aur 3, 4 par 1 aur 7, 5 par 5 aur 4. To jawab 5 seetiyan, jo pehle loop ke step 1 aur doosre ke step 2 ka joda hai.

**Kyun ye example?** Pehla kaam ka time kisi loop ke pehle kaam ke step par nahi aata, isliye times ko compare karna padta hai.

### Brute force

Dono cadets ko ek-ek seeti aage badhao. 50000 aur 49999 seats ke loops me joda lagbhag 2.5 billion seetiyon ke baad hi dohrata hai.

### Optimal

Har loop ko list me likho. Agar dono cadets ek loop par hain, to joda ek loop length ke baad dohrata hai, to usse chhote har time ko check karo. Warna pehli cadet step `u` par un times par hoti hai jo modulo L1 u hain, aur tab sirf do seats padosi hain. Unme se jo doosre loop me step `v` par hai, uske liye t = u (mod L1) aur t = v (mod L2) chahiye. Solution tabhi hai jab g = gcd(L1, L2), v - u ko divide kare; tab t = u + L1 * k, jahan k = (v - u) / g guna L1 / g ka inverse, modulo L2 / g. Sabse chhota lo.

## Code likho

Input padho, `firstWhistle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:briefing-seats-rotate-until-ne-run]]

Time complexity O(n + L log n), L is a loop length hai aur extra space O(n) hai.

Aam galti: maan lena ki loop lengths coprime hain, ya pehle solve hone wale u par ruk jaana.

**Do loops do congruences dete hain; gcd batata hai ki wo mil sakte hain ya nahi.**
