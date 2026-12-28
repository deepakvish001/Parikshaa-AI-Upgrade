Bhopal ki ek quiz site `m` models ko unhi `n` questions ke score se rank karti hai. Baad mein pata chalta hai ki bahut se questions models ke training data mein the, aur har model ke liye alag alag. Ranking ki kaunsi jagahon par ab bhi bharosa ho sakta hai?

Har model aur question ke liye do baatein pata hain: jawab **right** tha ya nahi, aur question **leaked** tha ya nahi (us model ke training data mein)? Jo question kisi model ke liye leaked nahi, wo uske liye **clean** hai. Har model ka kam se kam ek clean question hai.

### Ek model

- **Reported**: saare $n$ questions par sahi jawabon ka hissa.
- **Clean**: model ke apne $k$ clean questions par sahi jawabon ka hissa $p$.
- Clean score ka **interval**, low se high tak, $z = 1.96$ ke saath:

$$\frac{p + \frac{z^2}{2k}}{1 + \frac{z^2}{k}} \pm \frac{z}{1 + \frac{z^2}{k}} \cdot \sqrt{\frac{p \cdot (1 - p)}{k} + \frac{z^2}{4k^2}}$$

### Do models

Do clean scores alag questions se aate hain, aur kuch questions zyada kathin hain. Isliye models A aur B ko sirf un $k$ questions par milao jo **dono ke liye clean** hain. $b$ unmein se wo ginti hai jo sirf A ne sahi kiye, aur $c$ wo jo sirf B ne sahi kiye. Chhote sample ko imaandaar rakhne ke liye chaaron nateejon (dono sahi, sirf A, sirf B, koi nahi) mein aadha question joda jaata hai. $N = k + 2$ ke saath A ki B par lead $d = (b - c) / N$ hai, aur uska interval

$$d \pm z \cdot \frac{\sqrt{b + c + 1 - \frac{(b - c)^2}{N}}}{N}$$

Ye $k = 0$ par bhi chalta hai. Koi sira -1 ya 1 ke paar ja sakta hai; use waisa hi rehne do. Poora interval 0 se upar ho to A ki lead **holds** (tikti hai). Poora 0 se neeche ho to lead **reversed** (ulti) hai. Warna wo **open** (khuli) hai. Saare tests mein aise kisi interval ka koi sira 0 se `0.000001` se zyada paas nahi hai.

### Table

Published ranking reported score se chalti hai, sabse bada pehle; barabar score par chhote index wala model upar rehta hai. Ek model ke liye un saare models ko dekho jo uske **neeche** hain, aur gino ki kitni leads hold karti hain, kitni reversed hain aur kitni open.

**Teen functions likho**; aakhri pehle do ko use karta hai:

- `clean_scores(right, leaked)` `m` numbers wale chaar arrays return karta hai: reported, clean, low, high.
- `leads(right, leaked)` `(m, m)` shape ke do arrays return karta hai: model `i` ki model `j` par lead ke interval ka low aur high sira, saare `i` aur `j` ke liye. Diagonal kaam mein nahi aata.
- `recheck_table(right, leaked)` published order (model index 0 se, sabse upar wala pehle) return karta hai, aur isi order mein teen arrays: kitni leads hold karti hain, kitni reversed hain, kitni open hain.

`right` aur `leaked` 0 aur 1 ke integer arrays hain, shape `(m, n)`. Inputs ko mat badalna. Functions ke aas paas ka program cases padhta hai aur result print karta hai.
