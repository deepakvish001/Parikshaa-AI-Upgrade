## Samasya

**Depot ke har din ki diesel rows gino, aur woh din bhi dikhao jinme ek bhi nahi hai.**

## Samasya samjho

`GROUP BY` sirf un dinon ki baat kar sakta hai jo table mein hain. Khoye hue din theek wahi hain jo usme nahi hain. Isliye humein poora calendar kahin aur se chahiye.

Row kis din ki hai, ye depot ke 2 niyam tay karte hain:

- Din 04:00 baje shuru hota hai, isliye 02:00 baje ki row pichhle din ka kaam hai.
- `1900-01-01 00:00` koi din nahi hai. Ye "pata nahi" kehne ka purana tareeka hai.

> **Note:** Calendar mein 1900 ki ek row aa jaaye to 45000 se zyada dinon ki list banti hai, lagbhag sab 0 wale. Kisi table ki dates par kuch banane se pehle uski sabse chhoti aur sabse badi date dekho.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein 2 khoye hue din hain. Sample 2 mein 03:59 ki row hai aur aakhri row aadhi raat ke baad ki hai. Agar sirf counts ko 4 ghante khiskayein aur calendar ke siron ko nahi, to aakhir mein ek khaali 5 November aa jaata hai.

Isliye time ko ek hi baar khiskao, shuru mein, aur phir `iss_at` ko haath mat lagao. `DATE(iss_at, '-4 hours')` depot ka din deta hai. Counts aur calendar ke 2 sire, sab inhi dinon se lo.

Calendar pehle din se shuru hota hai aur aakhri din tak 1 din jodta jaata hai. Phir `LEFT JOIN` bina count wale din bachata hai, aur `COALESCE` 0 likhta hai.

> **Note:** Khaali rows par `MIN` khaali result nahi, NULL wali ek row deta hai. `HAVING COUNT(*) > 0` us row ko rok deta hai, isliye khaali table se khaali list aati hai.

## Code likho

Pehla tab poora calendar banata hai. Doosra har din se table ke agle din tak jaata hai aur sirf beech ki khaali jagah bharta hai.

[[code-tabs]]

## Jaancho aur seekho

Raat ki akeli row, 29 February ke upar ka gap, aur woh table try karo jisme kabhi time type hi nahi hua.

**Time complexity:** `n` rows aur `D` din ho to `O(n log n + D log D)`.

**Pehle tay karo ki din kya hota hai; phir woh din dhoondho jo wahan nahi hain.**
