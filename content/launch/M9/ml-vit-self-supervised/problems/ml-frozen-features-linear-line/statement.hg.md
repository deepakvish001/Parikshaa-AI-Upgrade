Ek bade model ne bina label wali satellite photos se seekha hai. Ab wo **frozen** hai: use koi nahi badalta. Har khet ki photo ke liye wo `D` numbers ki ek row deta hai, yaani **features**. Ye features fasal ke baare mein kitna jaante hain, ye dekhne ke liye log unke upar sabse chhoti cheez train karte hain: ek **linear classifier**. Is test ko linear probe kehte hain.

Linear classifier ke paas shape `(D, K)` ki weight table `W` aur `K` offsets `b` hote hain. Wo sabse bade score wali class batata hai:

$$\hat{c}(x) = \arg\max_{k} \; (x W + b)_k$$

Tumhe `n` photos unki fasal ke saath milti hain, jo 0 se `K - 1` tak ka number hai, aur `m` unseen photos uske bina. Har unseen photo ki fasal batao.

**`probe(train, labels, unseen, classes)` likho.** `train` ka shape `(n, D)` hai, `labels` ka `(n,)`, `unseen` ka `(m, D)` aur `classes` matlab `K`. `m` whole numbers return karo, har unseen photo ki class, usi kram mein.

**Tumhara bar.** Yahan koi ek sahi program nahi hai. Judge ko sahi fasal pata hai aur wo ginta hai. Jawab tab maana jaata hai jab **har case mein 100 mein se kam se kam 90** unseen photos ko sahi class mile: `r` sahi hon to `10 · r ≥ 9 · m`. Achhe se train kiya linear classifier lagbhag sab sahi batata hai.

Data ke baare mein ye pata hai:

- Features waise hi hain jaise frozen model ne banaye. Ek column 0.01 ke aas paas ho sakta hai aur agla 50000 ke, aur koi column har photo mein ek hi value rakh sakta hai.
- Kuch columns zor se saath saath hilte hain, din ki roshni jaise kaaranon se, jinka fasal se koi lena dena nahi.
- Har class `labels` mein aati hai, par kuch kam ho sakti hain. Unseen photos ka mel alag ho sakta hai: sirf ek photo ho sakti hai, ya sab mein ek hi fasal.
