Ek cricket club apne `n` matches ke runs scorebook mein kram se likhta hai. Coach uska ek hissa, match `l` se match `r` tak, ek step `k` ke saath dekhta hai.

**Function `jumpReport(first, last, k)` likho.** `first` aur `last` iterators hain jo hisse ko dikhate hain (`last` uske ant ke theek baad hai, aur hissa kabhi khali nahi hota). Ye `std::array<long long, 3>` return karta hai:

1. hisse ke 1st match ke runs, phir uske baad har `k`-ve match ke runs ka sum (hisse ke places `0, k, 2k, ...`, jab tak wo andar hain);
2. jo aakhri match joda, uske **baad** hisse mein kitne matches bache;
3. hisse ke ant se ginne par `k`-ve match ke runs (`k = 1` matlab aakhri match), ya `-1` agar hissa `k` se chhota hai.

`k` scorebook se bahut bada ho sakta hai. Function ke aas paas ka program input padhta hai aur teeno numbers print karta hai.
