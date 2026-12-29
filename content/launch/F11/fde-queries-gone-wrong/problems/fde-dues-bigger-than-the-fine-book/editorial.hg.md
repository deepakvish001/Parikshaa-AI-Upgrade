## Samasya

**Har branch ke charges, payments aur waivers aise jodo ki har rupaya ek hi baar gina jaaye.**

## Samasya samjho

River branch sahi hai aur Civil Lines galat. Farak kya hai? Civil Lines mein log hisson mein bharte hain.

Join har **jode** ki 1 row deta hai. Fine 1 ke 2 payments hain, isliye uski row do baar aati hai, aur uska 5000 aur 600 ka waiver do baar jud jaata hai. 2 payments aur 3 waivers ho to 6 rows: charge 6 baar gina jaata hai, har payment 3 baar, har waiver 2 baar.

> **Note:** Join ke baad ka sum sirf us table ke liye safe hai jiski har row result mein 1 hi baar aati hai. Kuch bhi jodne se pehle 1 key ki joined rows dekho.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein 2 hisson wala fine hai, ek payment jo kabhi aaya nahi, aur River, jiske fine ka 1 payment aur 1 waiver hai. Sirf River par test karte to pass ho jaata.

`SUM(DISTINCT …)` aam patti hai. Woh galti se bhi buri hai, kyunki theek hui lagti hai: 500 ke 2 barabar hisse 1 ban jaate hain.

Ilaaj grain hai. Payments ko har fine ki 1 row tak lao, aur waivers ko bhi, dono ko alag. Ab joins multiply nahi kar sakte, aur har fine ki theek 1 row hai.

Wahi row akeli jagah hai jahan `due` nikala ja sakta hai. "Kabhi 0 se kam nahi" 1 fine ka rule hai. Branch ke totals ghataoge to zyada bharne wala reader apne padosi ka udhaar bhar dega.

## Code likho

Pehla tab har side ko chhota karke jodta hai. Doosra 3 tables ko ek ke neeche ek rakhta hai aur use join nahi chahiye.

[[code-tabs]]

## Jaancho aur seekho

`charged` akele `FN_CHG` ke `SUM(chg_ps)` ke barabar hona chahiye. Har branch ke liye 2 numbers milao: Mr. Bhonsle ne haath se yahi kiya tha.

**Time complexity:** 3 tables ki `N` rows ke liye `O(N log N)`.

**Aam galtiyan:** 2 mein se sirf 1 side ko group karna, inner join jisme unpaid fines kho jaate hain, aur `DISTINCT`.
