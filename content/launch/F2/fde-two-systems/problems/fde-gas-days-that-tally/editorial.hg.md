## Samasya

**Woh din dhoondho jinme 2 systems ka total same hai par bills same nahi hain.**

## Samasya samjho

Total ek kamzor test hai. Agar ek bill 90300 zyada hai aur doosra 90300 kam, to din phir bhi tally hota hai. Manager sirf un dino ko dekhta hai jo tally nahi hote, isliye theek yahi din kabhi nazar nahi aate.

> **Note:** Kis level par compare karna hai, yeh customer ke saath tay karo. Yahan woh "ek din ka ek bill" hai, kyunki bill hisson mein pay ho sakta hai.

## Hal tak pahuncho

Maano bill C-1 day book mein do baar enter hua hai, aur bank ke paas C-1 ek baar aur C-3 ek baar hai, sabka amount same. **Kyun ye example?** Dono sides par 2 rows hain aur total barabar hai. Rows ki ginti bhi milti hai. Sirf bill dar bill dekhne par 2 bad memos dikhte hain: C-1 zyada hai, C-3 missing hai.

Isliye do baar group karo. Pehle day aur bill par, har side ka ek sum. Phir day par: sums ke sums compare karo, aur alag bills gino. **Tables ko `UNION ALL` se jodne par missing bill ko doosri side par 0 muft mein mil jaata hai.**

## Code likho

Doosra tab ek hi signed column rakhta hai: billing plus, bank minus. Tab bad bill woh hai jiska sum 0 nahi hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein 3 November ko dono sides par 320300 hai, aur 2 bills ke amount aapas mein badle hue hain.

**Time complexity:** dono tables ki kul `N` rows ke liye `O(N log N)`, grouping ka.

**Aam galtiyan:** `UNION ALL` ki jagah `UNION`, jo usi double entry ko hata deta hai jise hum dhoondh rahe hain; sirf ek side se shuru karna; aur bill ko bina din ke match karna.
