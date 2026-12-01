## Samasya

**Ek ticket strip par har whole number kram se chhapa hai, negative numbers bhi. Number `l` se number `r` tak kaate gaye har tukde ke liye total l + (l + 1) + … + r print karo.**

```
Input:
3
1 5
-3 4
7 7

Output:
15
4
7
```

1 se 5 wale tukde me 1, 2, 3, 4, 5 hain, aur inka jod 15 hai. −3 se 4 wale tukde me −3, −2, −1, 0, 1, 2, 3, 4 hain. Negative numbers apne jode wale positive numbers ko cancel kar dete hain, aur sirf 4 bachta hai. 7 se 7 wale tukde me ek hi number hai, isliye uska total 7 hai.

## Samasya samjho

Turant hal par mat koodo. Pehle samasya dheere padho aur sawaal poochho. Is samasya ki zyadatar galtiyan yahi sawaal na poochhne se aati hain.

> **Note:** Interview me yahan pehla sawaal hai "ek tukda kitna chauda ho sakta hai?" Doosra hai "total kitna bada ho sakta hai?" Pehla sawaal tumhare idea ki speed tay karta hai. Doosra tumhare variables ka type tay karta hai.

Statement ko tod kar dekho:

- **Har whole number, kram se.** Strip aise chalti hai …, −2, −1, 0, 1, 2, … na koi gap, na koi number do baar.
- **`l` se `r` tak ka tukda.** Isme har whole number x hai jiske liye l ≤ x ≤ r. Dono sire tukde ke andar hain.
- **Tukde ka total.** Negative numbers total ko ghatate hain. Isliye total negative, zero ya positive kuch bhi ho sakta hai.
- **Kai tukde.** Kul `q` tukde hain, aur har tukde ki apni output line hai.

Hal pata nahi, par dhaancha pata hai:

```
strip_total(l, r) -> l + (l + 1) + ... + r
```

### Input ke sawaal

- Kitne tukde? **1 se 10^5 tak.**
- `l` aur `r` kahan tak ja sakte hain? **−10^9 se 10^9 tak.** Dono 32-bit `int` me aa jaate hain, kyunki `int` lagbhag 2.1 · 10^9 tak jaata hai.
- Kya `l` aur `r` barabar ho sakte hain? **Haan.** Tab tukde me ek hi number hota hai.
- Kya `l` bada ho sakta hai `r` se? **Nahi.** Statement l ≤ r ka vaada karta hai, isliye tukda kabhi khaali nahi.
- Ek tukde me kitne numbers ho sakte hain? **r − l + 1.** l = −10^9 aur r = 10^9 par ye 2 · 10^9 + 1 numbers hain.

### Output ke sawaal

- Kya total negative ho sakta hai? **Haan.** −4 se −1 wale tukde ka total −10 hai.
- Kya ye 0 ho sakta hai? **Haan.** −a se a tak ke kisi bhi tukde ka total 0 hai.
- Ye kitna bada ho sakta hai? Pehle andaaza lagao. 1 se 10^9 wale tukde me 10^9 numbers hain, aur wahan ek number ka average lagbhag 5 · 10^8 hai. To total lagbhag 10^9 · 5 · 10^8 = 5 · 10^17. Ise hum baad me exact karenge. Ye `int` se bahut upar hai, par 64-bit ki seema, lagbhag 9.2 · 10^18, se neeche hai.

Ab do khatre pata hain: tukde bahut chaude ho sakte hain, aur total bahut bade. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch tukde haath se karte hain.

**Example 1:** `l = 1, r = 5` → 1 + 2 + 3 + 4 + 5 = 15.

**Kyun ye example?** Ye itna chhota hai ki dimaag me jod sako. Isse hum har formula jaanchenge jo milega.

**Example 2:** `l = −3, r = 4` → −3 − 2 − 1 + 0 + 1 + 2 + 3 + 4 = 4.

**Kyun ye example?** Ye zero ke paar jaata hai. Jode (−3, 3), (−2, 2) aur (−1, 1) cancel hote hain, aur 0 bhi kuch nahi jodta. Jo formula sirf positive numbers par chalta hai, wo yahan fail hota hai.

**Example 3:** `l = −4, r = −1` → −4 − 3 − 2 − 1 = −10.

**Kyun ye example?** Har number negative hai, isliye total negative hai. Saath hi l + r = −5 odd hai. Ise yaad rakhna; ye neeche ek galat raasta pakdega.

**Example 4:** `l = 7, r = 7` → 7.

**Kyun ye example?** Tukde me ek hi number hai. Jis formula me galti se "+ 1" ya "− 1" ho, wo sabse pehle yahin toot-ta hai.

**Example 5:** `l = 1, r = 10^9` → 500000000500000000.

**Kyun ye example?** Ye do sabse bade totals me se ek hai. Ye batata hai ki kaunsa type chahiye.

Example 1 ko dhyan se dekho, kyunki poora idea isi me chhupa hai. Numbers ko aage ki taraf likho, aur unke neeche wahi numbers ulte kram me likho:

```
forwards:   1   2   3   4   5
backwards:  5   4   3   2   1
column sum: 6   6   6   6   6
```

Har column ka jod 6 hai. Ye sanyog nahi hai. Daayein jaate hue upar wali row 1 se badhti hai aur neeche wali row 1 se ghatti hai, isliye har column ka jod same rehta hai. Aur 6 bas pehla number plus aakhri number hai: 1 + 5.

Kul 5 columns hain. To dono rows milkar 5 · 6 = 30 deti hain. Har row hamara total hai, aur rows 2 hain. To total 30 / 2 = 15 hai. Ye Example 1 se milta hai.

Observations:

- Har column me dono numbers ka jod **l + r** hai.
- Columns ki ginti tukde ke numbers ki ginti hai: **r − l + 1**.
- Dono rows milkar (l + r) · (r − l + 1) deti hain. Ek row uska aadha hai.

Kya ye trick negative numbers par bhi chalti hai? Example 3 lo, jahan har number zero se neeche hai:

```
forwards:   -4  -3  -2  -1
backwards:  -1  -2  -3  -4
column sum: -5  -5  -5  -5
```

Har column −5 deta hai, jo phir se pehla number plus aakhri number hai. Kul 4 columns hain, to dono rows 4 · (−5) = −20 deti hain, aur ek row −10. Sign se kuch nahi badla. Trick ko bas itna chahiye ki numbers har baar 1 se badhein.

### Brute force

Seedha tareeka hai numbers ko ek-ek karke jodna:

```
for each piece (l, r):
    total = 0
    for x from l to r:
        total = total + x
    print total
```

Ye saaf taur par sahi hai. Sawaal speed ka hai. Chalo kadam ginte hain, jaisa ye chapter sikhata hai.

Ek tukde me r − l + 1 numbers hain, isliye andar wala loop r − l + 1 baar chalta hai. Sabse bure case me ek hi tukde ke liye 2 · 10^9 + 1 kadam. 10^5 tukdon ke saath lagbhag 2 · 10^14 kadam.

Computer ek second me lagbhag 10^8 se 10^9 simple kadam karta hai. 10^9 kadam per second par bhi 2 · 10^14 kadam 2 · 10^5 second lete hain. Ye 2 din se zyada hai. Akela ek chauda tukda bhi C++ me lagbhag 2 second leta hai, aur Python me bahut zyada. Time limit 1 second hai.

> **Note:** Code likhne se pehle kadam gino. "Har tukde me r − l + 1 kadam, q tukdon ke liye" ek 5-second ka hisaab hai, aur ye likhne se pehle hi bata deta hai ki loop bekaar hai.

Tum loop ko tez karne ki koshish kar sakte ho. Jaise, dono siron se ek saath jodo, har kadam me do numbers. Isse kadam aadhe ho jaate hain, par 10^14 kadam bhi bahut zyada hain. Jab kadamon ki ginti tukde ki chaudai ke saath badhti hai, to constant factor se madad nahi milti. Humein aisa tareeka chahiye jiska kaam chaudai par bilkul nirbhar na ho.

To brute force sahi hai par bekaar. Phir bhi kaam ka hai: chhote tukdon par ye bharose wale jawab deta hai, aur hum isse tez idea ko jaanchte hain.

### Optimal

Aage-peeche wali trick har tukde par chalti hai, sirf 1 se 5 par nahi. Chalo ise general roop me prove karte hain.

Maano n = r − l + 1 tukde ke numbers ki ginti hai, aur T total hai. Tukde ko aage ki taraf aur ulta likho:

```
T = l       + (l + 1) + (l + 2) + ... + r
T = r       + (r - 1) + (r - 2) + ... + l
```

Dono lines ko column by column jodo. Column number i (0 se ginte hue) me upar l + i hai aur neeche r − i. Inka jod (l + i) + (r − i) = l + r hai. i cancel ho jaata hai, isliye har column l + r deta hai. Kul n columns hain, to:

```
2T = (l + r) * (r - l + 1)
T  = (l + r) * (r - l + 1) / 2
```

Is proof me kahin bhi numbers ka positive hona zaroori nahi. Chalo apne examples par jaanchte hain:

- Example 1: (1 + 5) · (5 − 1 + 1) / 2 = 6 · 5 / 2 = 15. Sahi.
- Example 2: (−3 + 4) · (4 + 3 + 1) / 2 = 1 · 8 / 2 = 4. Sahi.
- Example 3: (−4 − 1) · (−1 + 4 + 1) / 2 = −5 · 4 / 2 = −10. Sahi.
- Example 4: (7 + 7) · 1 / 2 = 7. Sahi.
- Example 5: (1 + 10^9) · 10^9 / 2 = 500000000500000000. Sahi.

Ab har tukda kuch hi arithmetic kadam leta hai, chaudai chahe jitni ho. Yani har tukde ke liye O(1) aur poore input ke liye O(q).

**Kya 2 se bhaag hamesha exact hai?** Hona hi chahiye, kyunki T ek whole number hai. Par seedha dekhte hain kyun, kyunki code ke liye ye zaroori hai. Do factors ko A = l + r aur B = r − l + 1 kaho. Inka jod A + B = 2r + 1 hai, jo odd hai. Jin do whole numbers ka jod odd ho, wo dono even nahi ho sakte aur dono odd bhi nahi. To A aur B me se theek ek even hai, aur product A · B hamesha even hai. Use 2 se bhaag dene par koi remainder nahi bachta.

Ye niyam apne examples par dekho:

```
 l    r    A = l + r   B = r - l + 1   the even one
 1    5        6             5              A
-3    4        1             8              B
-4   -1       -5             4              B
 7    7       14             1              A
```

Kabhi even factor A hota hai aur kabhi B. Pehle se pata nahi hota kaunsa, aur isi wajah se operations ka kram matter karta hai.

Ab lalchane wala galat raasta. Product A · B bada hai, to man karta hai pehle use chhota karo aur `(l + r) / 2 * (r - l + 1)` likho. Kaagaz par ye same dikhta hai. **Lekin ye galat jawab deta hai!** C++ aur Java me whole numbers par `/` fraction ko phenk deta hai. Jab l + r odd ho, to (l + r) / 2 ek aadha kho deta hai, aur wo aadha phir chaudai se guna ho jaata hai:

- Example 1 kismat se bach jaata hai: 6 / 2 · 5 = 15, kyunki 6 even hai.
- Example 2 toot-ta hai: 1 / 2 = 0, to ye 4 ki jagah 0 print karta hai.
- Example 3 bhi toot-ta hai: C++ aur Java me −5 / 2 = −2 hai, kyunki wo zero ki taraf round karte hain. To ye −10 ki jagah −2 · 4 = −8 print karta hai.

Python ka `//` neeche ki taraf round karta hai, to −5 // 2 = −3 hai, aur ye −12 print karta hai. Alag galat jawab, par galat hi. Niyam simple hai: **pehle guna, bhaag aakhir me.** Kyunki product even hai, aakhri bhaag har bhasha me aur har sign ke liye exact hai.

> **Note:** Pehle bhaag dena tabhi safe hai jab pata ho kaunsa factor even hai. Tum `if A % 2 == 0` jaanch sakte ho, par 64-bit type me pehle guna karna chhota hai aur koi special case nahi.

**`double` kyun nahi?** Formula floating point numbers se likhne ka man karta hai. Par `double` ek number ke sirf 53 bits rakhta hai, yani lagbhag 16 exact digit. Hamare totals me 18 digit tak hain. To `double` 500000000500000000 ko kisi paas wali value par round kar dega, aur aakhri digit galat honge. Whole-number types har digit rakhte hain, isliye hum unhi ke saath rehte hain.

**Product kitna bada hota hai?** Agar pehle guna karna hai, to pakka karna hoga ki A · B fit ho. Ek saaf seema dekho. A + B = 2r + 1 ≤ 2 · 10^9 + 1. Jod fixed ho to product tab sabse bada hota hai jab dono numbers jitne ho sake utne paas hon. To A · B zyada se zyada lagbhag (10^9)^2 = 10^18 hai. Exact sabse bura tukda l = 0, r = 10^9 (ya l = 1, r = 10^9) hai. Wahan A · B = 10^9 · (10^9 + 1) = 1000000001000000000, aur total uska aadha, 500000000500000000. Negative totals iska aaina hain: −10^9 se 0 tak ka tukda −500000000500000000 deta hai.

Signed 64-bit type 2^63 − 1 ≈ 9.2 · 10^18 tak rakhta hai. To C++ me `long long` aur Java me `long` kaafi hain, aur jagah bhi bachti hai. `int` kaafi nahi: product par overflow hota hai, aur l + r = 2 · 10^9 bhi uski seema 2147483647 se upar hai.

C++ aur Java me ek aur jaal hai. Agar `l` aur `r` ko `int` me padho, to `(l + r) * (r - l + 1)` `int` me hi calculate hota hai, chahe tum use `long long` me rakho. Ya to unhe 64-bit numbers ki tarah padho, ya `(long long)(l + r)` likho, ya `1LL * (l + r) * (r - l + 1)`. Reference code unhe seedha 64-bit variables me padhta hai.

**Formula dekhne ka doosra tareeka.** Maano S(n) = n(n + 1) / 2 hai, yani 1, 2, …, n ka total. Tab l se r tak ka total S(r) − S(l − 1) hai. Ye negative l par bhi chalta hai, kyunki S(n) − S(n − 1) = n har whole number n ke liye sach hai. Dono tareeke same jawab dete hain. Hum pehla lete hain kyunki usme ek guna lagta hai, do nahi.

## Code likho

Agar examples aur proof saaf hain, to code chhota hai. Pehle sanity checks:

- Kya chaudai **r − l + 1** hai, r − l nahi? (Example 4 ki chaudai 1 hai.)
- Kya guna se pehle har value **64-bit** hai (`long long`, `long`)? JavaScript me kya wo `BigInt` hai? Product lagbhag 10^18 tak jaata hai, jo 2^53 se bahut upar hai.
- Kya tum **pehle guna aur bhaag aakhir me** karte ho?
- Kya input tez padha ja raha hai? 10^5 lines tak ho sakti hain. C++ me `ios::sync_with_stdio(false)` se sync band karo. Java me `Scanner` se bacho; reference bytes haath se padhta hai, kyunki `StreamTokenizer` numbers ko `double` bana deta hai.
- Kya output ek string me banakar ek hi baar print hota hai?

[[code-tabs]]

C++ aur Java code line by line same hai. Asli faisla sirf type ka hai: C++ me `long long`, Java me `long`. Python me integers kabhi overflow nahi hote, aur yahan `//` exact hai kyunki product even hai. JavaScript me `Number` sirf 2^53 tak exact hai, isliye reference guna se pehle `l` aur `r` ko `BigInt` bana deta hai.

> **Note:** Galat type crash nahi karta. Wo poore bharose se galat number print karta hai. Overflow bugs sirf bade tests par dikhte hain, isliye type chunne se pehle hamesha poochho "kitna bada?"

## Jaancho aur seekho

Chalo code ko do tukdon, −2 se 3 aur 4 se 9, par chalate hain aur chaudai, jode ka jod aur total dekhte hain.

[[visual:strip-dry-run]]

−2 se 3 wale tukde ki chaudai 6 aur jode ka jod 1 hai, to total 1 · 6 / 2 = 3. Pehle bhaag dene se 0 aata. 4 se 9 wale tukde ki chaudai 6 aur jode ka jod 13 hai, to total 13 · 6 / 2 = 39. Pehle bhaag dene se 6 · 6 = 36 aata. Dono tukdon me jode ka jod odd hai aur chaudai even. Yahi upar wala parity niyam kaam kar raha hai.

**Time complexity (samay):** har tukde ke liye O(1), kul O(q), yani zyada se zyada 10^5 chhote hisaab. Loop har tukde ke liye O(r − l + 1) tha, kul 2 · 10^14 kadam tak.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Tukde ki chaudai se koi fark nahi pada.** 1 number ka tukda aur 2 · 10^9 + 1 numbers ka tukda ek jitna kharcha karte hain.
- **Jawab bahut bada tha, par kaam bahut chhota.** Kam kaam ka matlab chhote numbers nahi. Dono ko alag-alag jaancho.
- **Do padosiyon me se ek hamesha even hota hai.** A aur B me odd number ka antar hai, isliye inme se ek even hai. Isi wajah se bhaag exact hai.

Humne kaise test kiya:

- Brute force ne har chhota tukda jaancha, jisme sirf negative numbers wale aur zero paar karne wale tukde bhi hain.
- Odd l + r wale tests pehle bhaag dene ko pakadte hain. 10^9 ke paas wale numbers `int` ko pakadte hain. Bahut saare chaude tukde loop ko pakadte hain.
- Do sabse bade totals, 500000000500000000 aur −500000000500000000, alag se test hote hain.

Aam galtiyan:

- Loop me numbers jodna (bahut dheema).
- Product ke liye `int` lena, ya `l` aur `r` ko `int` me padh kar bina cast ke guna karna.
- `(l + r) / 2 * (r - l + 1)` likhna.
- Chaudai r − l lena.

Is chapter ke related sawaal: `stair-sum-queries` (lagataar numbers ka ek aur jod jo formula ek kadam me deta hai) aur `divisor-multiples-sum` (jahan double loop ke kadam ginna hi poori samasya hai).

Interview follow-ups:

- **Agar tukde ke sirf even numbers ginein to?** Ye numbers step 2 wali list banate hain. Yahi proof kisi bhi fixed step d wali list par chalta hai: total (pehla + aakhri) · (kitne) / 2 hai, jahan kitne = (aakhri − pehla) / d + 1.
  Jaise, 4 se 12 tak ke even numbers 4, 6, 8, 10, 12 hain. Yahan kitne = (12 − 4) / 2 + 1 = 5, aur total (4 + 12) · 5 / 2 = 40. Haath se jod kar jaancho: 4 + 6 + 8 + 10 + 12 = 40.
- **Agar total modulo 10^9 + 7 print karna ho?** Tab safely pehle bhaag do: A aur B me jo even ho, use aadha karo, dono factors ka modulo 10^9 + 7 lo aur guna karo. Ya 2 ke inverse se guna karo.
- **Agar tukda khaali ho sake, l = r + 1 ke saath?** Tab B = 0 aur formula 0 deta hai, jo bina numbers ka sahi total hai. Formula ko koi special case nahi chahiye.
- **Squares ke total, l^2 + … + r^2, ka kya?** Yahi idea ek alag base formula ke saath chalta hai. 1 se n tak ke squares ka jod n(n + 1)(2n + 1) / 6 hai, aur l se r tak ka total r par wo value minus l − 1 par wo value hai.
- **Agar `l` aur `r` 10^18 tak ja sakein?** Tab product lagbhag 10^36 tak jaata hai. C++ me `__int128`, Java me `BigInteger`, ya Python ke saade integers lo.

**Revision card:** l + … + r = (l + r) · (r − l + 1) / 2; ek factor hamesha even; 64-bit me pehle guna, phir bhaag; sabse bada total 500000000500000000.

**Loop kaam ginta hai. Formula use chhod deta hai. Pehle kadam gino, tab pata chalega kaunsa chahiye.**
