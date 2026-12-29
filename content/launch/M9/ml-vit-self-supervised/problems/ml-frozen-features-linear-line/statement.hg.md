Frozen model ke features par sirf ek **linear classifier** train karo, aur anjaan photos classify karo.

Har photo ke `D` features milte hain. Classifier mein weights `W` `(D, K)` aur offsets `b` hain:

$$\hat{c}(x) = \arg\max_{k} \; (x W + b)_k$$

**`probe(train, labels, unseen, classes)` likho.** `train` `(n, D)`, `labels` `(n,)` classes `0` se `K - 1`, `unseen` `(m, D)`, `classes` `K` hai. `m` class numbers order mein return karo.

**Bar:** **har case mein 100 mein se kam se kam 90** anjaan photos sahi hon: `r` sahi ho to `10 · r ≥ 9 · m`.

Data ke baare mein:

- Features raw hain: ek column 0.01 ke aas paas, agla 50000 ke aas paas, aur koi column constant bhi.
- Kuch columns saath zor se hilte hain, aisi wajahon se jinka crop se matlab nahi.
- Har class `labels` mein hai, kuch kam. Anjaan mix alag ho sakta hai: sirf ek photo, ya sab ek crop.
