Parcel ka faisla `m` questions ke points ke jod se hota hai. Questions ek-ek poocho aur jab faisla badal hi na sake to ruk jao.

**`settle_early(points, start, answers)` likho.** `points` `(m, k)` integers: question `j` ka answer `a` `points[j, a]` deta hai (negative bhi). `start` whole number. `answers` `(n, m)`, values 0 se `k - 1`; column `j` question `j` ka.

$$S = \text{start} + \sum_{j=0}^{m-1} \text{points}[j, a_j]$$

$S \ge 0$ ho to decision `1`, warna `0`.

Ruko, baaki answers kuch bhi hon (`k` mein se koi bhi possible):

- `1` ke saath agar ab tak ka score plus baaki saare questions ke **sabse chhote** possible points kam se kam 0 ho;
- `0` ke saath agar ab tak ka score plus baaki ke **sabse bade** possible points 0 se neeche ho.

Ye pehle question se pehle bhi check karo, yaani kisi parcel ko 0 questions bhi lag sakte hain.

Order saare parcels ke liye same: **spread** (question ke sabse bade minus sabse chhote points) ke hisaab se, bada pehle; barabar spread: chhota index.

**Length `n` ke do arrays return karo:** decisions, aur har parcel ke poochhe gaye questions ki ginti. Inputs ko mat badalna.
