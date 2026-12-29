## Samasya

**Receipt numbers ki wo ranges batao jinka us booth ke kisi register me hisaab nahi hai.**

## Samasya samjho

Jo row hai hi nahi, use select nahi kar sakte. Bas itna dikh sakta hai ki 2 padosi zyada door khade hain. Isliye asli kaam padosiyon ki sahi list banana hai.

> **Note:** Cancel hui receipts doosri table me hain. Unhe bhool gaye to Meenal us booth par ilzaam lagayengi jisne sab sahi kiya.

## Hal tak pahuncho

Booth E1 ke paas receipts 101, 102 aur 107 hain, aur 103 cancel wale register me hai. **Kyun ye example?** Ek number ka hisaab doosri table deti hai, aur jo gap bachta hai wo 1 se lamba hai.

Poori list hai 101, 102, 103, 107. Har number aur uske agle ko dekho: 101 se 102 tak 1, 102 se 103 tak 1, 103 se 107 tak 4. 1 se bada kadam matlab gap. Wo 103 + 1 = 104 se shuru hota hai, 107 - 1 = 106 par khatam, aur usme 107 - 103 - 1 = 3 numbers hain.

## Code likho

`UNION`, na ki `UNION ALL`, har number ek hi baar deta hai, waise reprint yahan nuksaan nahi karta: uska kadam 0 hai. `PARTITION BY booth_cd` har booth ki numbering alag rakhta hai.

[[code-tabs]]

## Jaancho aur seekho

1 receipt wala booth (koi row nahi), 2 booths me same numbers, aur list ke aakhir me cancel hua number check karo. Meenal ko iski seema bhi batao: sabse bade number ke baad khoyi receipt is data se nahi dikhti. **Time complexity:** `n` numbers ke sort ke liye `O(n log n)`.
