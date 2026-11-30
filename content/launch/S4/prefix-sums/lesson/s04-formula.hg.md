`a[l..r]` ka jod, dono sire shaamil, ye hai:

**sum(l, r) = pre[r] - pre[l-1]**

Kyun, ye dekho. `pre[r]` din 1 se `r` tak ka jod hai. `pre[l-1]` din 1 se `l-1` tak ka jod hai. 1st jod me se 2nd ghata do, to sirf din `l` se `r` tak bachte hain.

Chai ki dukaan par jaancho. Din 3 se 5 me 15 + 7 + 20 = 42 cups bike. Formula `pre[5] - pre[2]` deta hai, yaani 63 - 21 = 42. Mel kha gaya. Din 1 se 8 ke liye ye `pre[8] - pre[0]` deta hai, yaani 96. Yahan `pre[0]` kaam aata hai: `l = 1` ke liye koi special case nahi.

**Off-by-one.** Aam bug `pre[r] - pre[l]` hai. Dikhne me saaf hai, par ye din `l` ko bhi ghata deta hai. Din 3 se 5 ke liye ye 63 - 36 = 27 deta hai, jisme din 3 ke 15 cups kho jaate hain. 1 din ki range ke liye, jaise din 6, ye hamesha 0 deta hai. `l = r` wala test is bug ko turant pakad leta hai.

**0-based arrays.** C++ aur Java me input aksar `b[0..n-1]` me jaata hai. `pre` ki shakal wahi rakho: `pre[0] = 0` aur `pre[i+1] = pre[i] + b[i]`. Ab `pre[i]` pehli `i` values ka jod hai, yaani `b[0..i-1]`. `b[L..R]` ka jod `pre[R+1] - pre[L]` hai. Ye wahi formula hai, bas har index 1 se khisak gaya.

Har program me 1 style chuno, aur upar ek comment me likh do. 2 styles ko milana sabse aam off-by-one hai.

2 jaldi wale tests lagbhag har chook pakadte hain. Length 1 ki range ko wahi 1 value deni chahiye. Poore array ko `pre[n]` dena chahiye.

**Hal kiya udaharan 1** chai ki dukaan ka `pre` banata hai. Ye 3 ranges ka jawab sahi aur galat formula se, saath-saath deta hai. Phir din 3 se 5 ka jawab 0-based style me dobara deta hai.
