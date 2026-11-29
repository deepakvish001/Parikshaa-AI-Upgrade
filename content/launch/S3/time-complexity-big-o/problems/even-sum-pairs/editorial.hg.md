## Samasya

**Kavya ke mela stall par `n` tokens hain, aur token `i` par number `a_i` likha hai. Positions ke un jodon `i < j` ko gino jinke liye `a_i + a_j` even hai.**

```
Input:
5
3 8 5 6 1

Output:
4
```

Even numbers hain 8 aur 6. Odd numbers hain 3, 5 aur 1. Jeetne wale jode hain (8, 6), (3, 5), (3, 1) aur (5, 1). In sabka jod even hai: 14, 8, 4 aur 6. Baaki har jodi me 1 even number aur 1 odd number milta hai, aur uska jod odd hota hai. Isliye jawab 4 hai.

Ye samasya is sawaal ke baare me hai: "kya mera loop bahut dheema hai?" Seedha hal har jodi check karta hai. Wo sahi hai, aur chhote `n` ke liye theek hai. `n = 2·10^5` ke liye use lagbhag 2·10^10 checks chahiye, aur ye bahut zyada hai. Hum ginenge ki wo kitne steps leta hai, dekhenge ki wo kyun fail hota hai, aur phir use aise hal se badlenge jo har number sirf ek baar padhta hai.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Interview me code likhne se pehle input ke baare me poochho. Yahan do sabse kaam ke sawaal hain "`n` kitna bada hai?" aur "jawab kitna bada ho sakta hai?" Pehla sawaal algorithm tay karta hai. Doosra sawaal type tay karta hai.

Statement ko tod kar dekho:

- **Jodi matlab 2 alag positions.** Koi token khud ke saath jodi nahi banata. Jodi (3, 5) aur jodi (5, 3) ek hi jodi hain, kyunki hum sirf `i < j` ginte hain.
- **Positions, values nahi.** Agar do tokens dono par 7 likha hai, to bhi wo 2 alag tokens hain. Unki jodi ginti me aati hai.
- **"Even" jod ke baare me hai.** Jod kitna bada hai, isse matlab nahi. Matlab sirf isse hai ki wo 2 se divide hota hai ya nahi.
- **Ek number print karna hai.** Jeetne wale jodon ki ginti.

Hal pata nahi, par dhaancha pata hai:

```
count = number of (i, j) with i < j and (a[i] + a[j]) % 2 == 0
```

### Input ke sawaal

- `n` kitna bada ho sakta hai? **2·10^5 tak.** Yahi number hamara algorithm tay karega.
- Har `a_i` kitna bada ho sakta hai? **10^9 tak.** Ye 32-bit `int` me aata hai.
- Kya `a_i` 0 ho sakta hai? **Haan.** 0 even number hai, isliye wo 2 ya 8 jaisa hi bartav karta hai.
- Kya `n` 1 ho sakta hai? **Haan.** Tab koi jodi hi nahi, aur jawab 0 hai.

### Jawab ke size ke sawaal

Kul kitne jode hain? Position 1 baad ki `n − 1` positions ke saath jodi bana sakti hai. Position 2 `n − 2` ke saath. Aise hi neeche 0 tak. Inka jod `n(n − 1)/2` hai.

`n = 2·10^5` ke liye ye 200000 · 199999 / 2 = 19999900000 hai. Ye lagbhag 2·10^10 hai. Agar saare numbers even hain, to har jodi jeetti hai, aur jawab theek yahi number hai.

32-bit `int` zyada se zyada 2147483647 rakhta hai, jo lagbhag 2.1·10^9 hai. Jawab isse lagbhag 10 guna bada ho sakta hai. Isliye jawab ko 64-bit type chahiye: C++ me `long long`, Java me `long`. Python ke integers kabhi overflow nahi hote. JavaScript me saadha `Number` 2^53 tak exact hai, jo lagbhag 9·10^15 hai, isliye 2·10^10 wahan safe hai.

Ek akele jod `a_i + a_j` ka kya? Wo zyada se zyada 2·10^9 = 2000000000 hai. Ye 2147483647 se thoda neeche hai, isliye jod bhi `int` me aa jaata hai. Jaanna achha hai, par hum dekhenge ki hume do numbers jodne ki zaroorat hi nahi padti.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `3 8 5 6 1` → 4.

**Kyun ye example?** Ye sample hai. Isme even aur odd dono numbers hain, isliye dono tarah ke jeetne wale jode dikhte hain: evens ki 1 jodi aur odds ke 3 jode.

**Example 2:** `0 1000000000 7 7 7 13` → 7.

**Kyun ye example?** Isme extreme values 0 aur 10^9 hain. Dono even hain, isliye 1 jodi banate hain. Isme repeated values bhi hain: teen 7 wale 3 alag tokens hain. 13 ke saath 4 odd tokens hote hain, aur 4 odd tokens se 6 jode bante hain. Kul 1 + 6 = 7.

**Example 3:** `42` → 0.

**Kyun ye example?** 1 token ke saath koi jodi nahi. Program ko yahan 0 print karna chahiye, crash nahi aur 1 bhi nahi.

**Example 4:** `2 4 6 10` → 6.

**Kyun ye example?** Har number even hai, isliye har jodi jeetti hai. 4 tokens hain, aur kul 4 · 3 / 2 = 6 jode. Sabse bade jawab ka roop yahi hai.

**Example 5:** `1 2 3 4 5 6` → 6.

**Kyun ye example?** Even aur odd baari-baari aate hain. Evens 2, 4, 6 hain aur 3 jode banate hain. Odds 1, 3, 5 hain aur 3 jode banate hain. Tokens ka kram bilkul matter nahi karta; sirf ye ki har tarah ke kitne hain.

### Jod even kab hota hai?

Dekho examples me common kya hai. Har jeetne wali jodi 2 evens ya 2 odds thi. Har haarne wali jodi 1 even aur 1 odd thi. Ye hamesha sach hai:

- even + even even hai. Example: 8 + 6 = 14.
- odd + odd even hai. Example: 3 + 5 = 8.
- even + odd odd hai. Example: 8 + 3 = 11.

Kyun? Even number ko `2p` likho aur odd number ko `2q + 1`. Tab:

- `2p + 2r = 2(p + r)`, 2 ka multiple.
- `(2q + 1) + (2s + 1) = 2(q + s + 1)`, ye bhi 2 ka multiple.
- `2p + (2q + 1) = 2(p + q) + 1`, jo remainder 1 chhodta hai.

To **`a_i + a_j` tabhi even hai jab `a_i` aur `a_j` ki parity same ho.** Parity matlab "even ya odd". Yahi ek baat poori samasya ki chaabi hai. Brute force dekhte waqt ise yaad rakho.

### Brute force

Seedha tareeka statement ko shabd-shabd follow karta hai. Har jodi try karo aur check karo:

```
count = 0
for i = 0 to n - 1:
    for j = i + 1 to n - 1:
        if (a[i] + a[j]) % 2 == 0:
            count = count + 1
```

Ye sahi hai. Chalo iske steps gino, kyunki is chapter ka point yahi hai. Andar wala test har jodi ke liye ek baar chalta hai, to wo `n(n − 1)/2` baar chalta hai.

| n | checks n(n − 1)/2 | 10^8 checks per second par time |
|---|---|---|
| 10 | 45 | turant |
| 1000 | 499500 | turant |
| 10^4 | lagbhag 5·10^7 | lagbhag aadha second |
| 10^5 | lagbhag 5·10^9 | lagbhag 50 seconds |
| 2·10^5 | lagbhag 2·10^10 | lagbhag 200 seconds |

C++ ke liye time limit 1 second hai. Agar computer hamare andaaze se 10 guna tez bhi ho, to bhi 200 seconds 20 seconds hi rahenge. Ye TLE hai, aur loop ke andar ki koi chhoti trick ise nahi bacha sakti. Loop bahut zyada steps karta hai, dheeme steps nahi.

Table ye bhi dikhata hai ki quadratic loop kaise bartav karta hai. Jab `n` 10 guna badhta hai, 10^4 se 10^5, to kaam 100 guna badhta hai. Jab `n` double hota hai, kaam 4 guna badhta hai. Practice me O(n²) ka matlab yahi hai.

> **Note:** Double loop likhne se pehle sabse bada `n` `n²` me daalo aur lagbhag 10^8 se compare karo. Yahan (2·10^5)² = 4·10^10. Uska aadha bhi 2·10^10 hai, lagbhag 200 guna zyada. Ek bhi line likhne se pehle tum jaante ho ki loop fail hoga.

To hume jodon ko ek-ek karke dekhna band karna hoga. Par hamare paas parity wali baat hai. Chalo use use karte hain.

### Optimal

Parity wali baat kehti hai ki asli values matter nahi karti. Sirf unki parity matter karti hai. To pehla kadam hai **classify** karna: numbers par ek baar chalo, aur gino kitne even hain aur kitne odd. In gintiyon ko `E` aur `O` kaho. Dhyan do ki `E + O = n`.

Doosra kadam hai jodon ko list kiye bina **ginna**.

- Evens ki jeetne wali jodi `E` even tokens me se koi bhi 2 hain.
- Odds ki jeetne wali jodi `O` odd tokens me se koi bhi 2 hain.
- Mixed jodi kabhi nahi jeetti.

`k` tokens me se 2 tokens chunne ke kitne tareeke hain? `k` tokens me se har ek baaki `k − 1` tokens me se har ek ke saath jodi bana sakta hai. Isse `k(k − 1)` ordered choices milte hain. Par har jodi do baar gini gayi, ek baar (x, y) ki tarah aur ek baar (y, x) ki tarah. To jodon ki ginti `k(k − 1)/2` hai.

Ye division hamesha exact hai. `k` aur `k − 1` me se ek even hai, isliye unka product even hai.

Jawab hai:

`answer = E(E − 1)/2 + O(O − 1)/2`

Chalo ise sample `3 8 5 6 1` par check karte hain. Evens 8 aur 6 hain, to `E = 2`. Odds 3, 5 aur 1 hain, to `O = 3`. Tab `E(E − 1)/2` = 2 · 1 / 2 = 1, aur `O(O − 1)/2` = 3 · 2 / 2 = 3. Jawab 1 + 3 = 4. Match karta hai.

Example 2 par `E = 2` (0 aur 10^9) aur `O = 4` (7, 7, 7, 13). Hume 1 + 6 = 7 milta hai. Example 3 par `E = 1` aur `O = 0`. Tab `E(E − 1)/2` = 1 · 0 / 2 = 0, aur `O(O − 1)/2` = 0 · (−1) / 2 = 0. Jawab 0 hai, aur formula 0 ya 1 ki ginti khud sambhal leta hai. Koi special case nahi chahiye.

Formula ka ek achha check hai. Har jodi ya to even jodi hai, ya odd jodi, ya mixed jodi. Mixed jode `E · O` hain, kyunki koi bhi even token kisi bhi odd token ke saath ja sakta hai. To ye teeno milkar saare jode hone chahiye:

`E(E − 1)/2 + O(O − 1)/2 + E · O = n(n − 1)/2`

Sample ke liye: 1 + 3 + 2 · 3 = 10, aur 5 · 4 / 2 = 10. Chalta hai. General proof ke liye right side me `n = E + O` daalo aur expand karo.

**Koshish: "jode" ko `E · E / 2` ginna.**

**Lekin ye galat jawab deta hai!** Kuch log yaad rakhte hain "jode square ka lagbhag aadha" aur `E · E / 2` likhte hain. `E = 2` ke liye ye 1 ki jagah 2 deta hai. `E = 3` ke liye ye 3 ki jagah 4 deta hai (4.5 ko neeche round karke). Square `E · E` me token ki khud ke saath jodi bhi shaamil hai, aur wo exist nahi karti. Isi galti ka doosra roop hai saare `i ≤ j` ginna, jo `E(E + 1)/2` deta hai. Sample par wo 4 ki jagah 3 + 6 = 9 print karta hai. Statement me `i < j` ki ek wajah hai.

**Koshish: `E` aur `O` ko `int` me rakhna.**

**Lekin ye galat jawab deta hai!** Gintiyan khud `int` me aati hain: wo zyada se zyada 2·10^5 hain. Dikkat product me hai. C++ aur Java me, agar `E` `int` hai, to `E * (E - 1)` 32 bits me nikalta hai, chahe result ko `long long` ya `long` me rakho. `E = 2·10^5` ke liye asli product 39999800000 hai. Ye 2147483647 se bahut upar hai, isliye wrap ho jaata hai. Program ek normal dikhne wala galat number print karta hai. 2·10^5 size ke all-even input par aise ek program ne 19999900000 ki jagah 672547168 print kiya.

Wrap kab shuru hota hai? Product `E(E − 1)` pehli baar `E = 46342` par 2147483647 ke paar jaata hai. `E = 46341` ke liye product 2147441940 hai, jo abhi bhi aata hai. To bug har chhote test par chhupa rehta hai aur tabhi dikhta hai jab ek parity ke kam se kam 46342 tokens hon.

> **Note:** Result ka type operands ke type se tay hota hai, left wale variable se nahi. `long long ans = e * (e - 1) / 2;` me `int e` ho to bhi guna 32 bits me hota hai. Gintiyon ko `long long` (C++) ya `long` (Java) banao, ya `1LL * e * (e - 1) / 2` aur `1L * e * (e - 1) / 2` likho.

**Kya hume `a_i % 2` chahiye bhi?** Haan, aur yahan ye safe hai, kyunki har `a_i` kam se kam 0 hai. Negative numbers ke saath C++ aur Java me `-3 % 2` `-1` hai, 1 nahi. Tab check `x % 2 == 1` negative odd numbers ko chhod dega. Hamare constraints ise rokte hain, par safe aadat hai even ke liye `x % 2 == 0` check karna aur baaki sab ko odd maanna. References theek yahi karte hain.

## Code likho

Agar do kadam, classify aur count, saaf hain, to ye hissa aasaan hai. Pehle sanity checks:

- Kya hum saare `n` numbers padhte hain, bhale hi sirf 2 counters rakhte hain?
- Kya counters aur jawab C++ (`long long`) aur Java (`long`) me **64-bit** hain?
- Kya formula `E(E − 1)/2` hai, `E · E / 2` nahi aur `E(E + 1)/2` nahi?
- Kya input tez hai? C++ me `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` lo. Java me `BufferedReader` ke upar `StreamTokenizer` lo, `Scanner` kabhi nahi. 2·10^5 numbers ko dheeme reader se padhna poore algorithm se zyada mehnga pad sakta hai.
- Java me kya `StreamTokenizer` exact hai? Wo har number ko `double` me rakhta hai. `double` 2^53 tak ke poore numbers ke liye exact hai, aur hamari values zyada se zyada 10^9 hain, isliye yahan safe hai. 10^18 ke paas ki values ke liye ye safe nahi hota.
- JavaScript me saadhe numbers theek hain: jawab zyada se zyada lagbhag 2·10^10 hai, 2^53 se bahut neeche.

[[code-tabs]]

Dhyan do ki hal array kabhi store nahi karta. Har number padha jaata hai, uski parity note hoti hai, aur phir use bhool jaate hain. To extra memory 2 counters hai, `n` kitna bhi bada ho.

## Jaancho aur seekho

Chalo code ko sample `3 8 5 6 1` par chalate hain aur counters dekhte hain.

[[visual:even-pairs-dry-run]]

Value 3 odd hai, to `odd` 1 ho jaata hai. Value 8 even hai, to `even` 1 ho jaata hai. Phir 5 se `odd` 2, 6 se `even` 2, aur 1 se `odd` 3 hota hai. Loop ke baad code 2 · 1 / 2 = 1 evens ki jodi aur 3 · 2 / 2 = 3 odds ke jode nikalta hai, aur 4 print karta hai.

Ab visual ke bina sabse bade test ke baare me socho: 2·10^5 even numbers. Loop 2·10^5 baar chalta hai aur `E` = 200000 aur `O` = 0 par khatam hota hai. Formula 200000 · 199999 / 2 = 19999900000 deta hai. Brute force ne yahi number dhoondhne ke liye 19999900000 checks kiye hote; humne 2·10^5 steps aur 1 guna kiya. Ye lagbhag 100000 guna kam kaam hai.

**Time complexity:** O(n). Classify karne ke liye ek pass, phir formula ke liye O(1).

**Space complexity:** Input padhne ke alawa O(1). Hum 2 counters rakhte hain, array nahi.

Dilchasp baatein:

- **Pehle classify, phir count.** Jab jodi ki shart har element ki sirf ek chhoti property par nirbhar ho (yahan: uski parity), to elements ko us property se group karo. Phir groups ke andar ya beech jode formula se gino.
- **`k(k − 1)/2` formula har jagah hai.** Kamre me handshakes, league me matches jahan har koi har kisi se ek baar khelta hai, aur double loop `for i, for j > i` ke steps, sab ek hi ginti hain.
- **Brute force ab bhi kaam ka hai.** Ye seedha sahi program hai. Ise chhote random tests par tez wale ke saath chalao. Agar kabhi dono alag hon, to tez wale me bug hai.

Aam galtiyan:

- Saare jodon par double loop. Sahi hai par O(n²), aur `n = 2·10^5` par TLE.
- C++ ya Java me `int` counters. Product `E(E − 1)` `E = 46342` se wrap hota hai.
- `E · E / 2` ya `E(E + 1)/2`. Dono token ki khud ke saath jodi ginte hain.
- Ordered jode `E(E − 1)` ginna, 2 se divide kiye bina. Isse har jawab double ho jaata hai.
- Java me 2·10^5 numbers ke liye `Scanner`. Wo dheema hai, aur zaroorat bhi nahi.

Is chapter ke related problems: `same-badge-pairs` (wahi "pehle classify, phir count" idea, 2 ki jagah 10^6 tak groups ke saath) aur `running-best-score` (ek aur case jahan input par ek pass double loop ki jagah leta hai).

Interview follow-ups:

- **Odd jod wale jode gino.** Ye theek mixed jode hain, isliye jawab `E · O` hai. Sample ke liye ye 2 · 3 = 6 hai. Check: 4 + 6 = 10 = 5 · 4 / 2.
- **Wo jode gino jinka jod 3 se divide hota hai.** Remainder mod 3 se classify karo, gintiyan `c0`, `c1` aur `c2`. Remainder 0 wale do numbers chalte hain, aur remainder 1 wala number remainder 2 wale number ke saath chalta hai. To jawab `c0(c0 − 1)/2 + c1 · c2` hai. Remainder 1 wale do numbers nahi chalte, kyunki 1 + 1 = 2.
- **Even jod wale triples `i < j < k` gino.** 3 numbers ka jod tab even hai jab usme 0 ya 2 odd numbers hon. 3 evens chunne se `E(E − 1)(E − 2)/6` milta hai, aur 2 odds aur 1 even chunne se `O(O − 1)/2 · E`. Dono jodo. `n = 2·10^5` par jawab lagbhag 1.3·10^15 tak ja sakta hai, jo abhi bhi 64 bits me aata hai.
- **Agar numbers ek-ek karke aayein aur har ek ke baad jawab print karna ho?** `E` aur `O` rakho. Jab naya even number aaye, wo pehle ke `E` evens me se har ek ke saath nayi jodi banata hai, to jawab me `E` jodo aur phir `E` me 1 jodo. Odds ke liye bhi yahi. Har update O(1) hai.

**Revision card:** even jod matlab same parity. Ek pass me `E` evens aur `O` odds gino, phir jawab `E(E − 1)/2 + O(O − 1)/2` hai. Ye lagbhag 2·10^10 ho sakta hai, isliye `long long` / `long` lo; `int` product `E = 46342` se wrap hota hai. Saare jodon par brute force O(n²) hai aur `n = 2·10^5` par lagbhag 2·10^10 checks chahiye.

**Jab jodi ko sirf ye matlab ho ki har element kis group me hai, to har jodi mat dekho: groups gino.**
