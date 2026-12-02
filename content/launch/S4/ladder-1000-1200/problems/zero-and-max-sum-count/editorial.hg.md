## Samasya

**`n` students me se har ek 0 se `2^k - 1` tak ka ek code likhta hai. Saare codes ka bitwise AND 0 hona chahiye, aur aisi lists me codes ka total jitna ho sake bada hona chahiye. Aisa karne wali lists gino, modulo `10^9 + 7`. `n` aur `k` dono 10^18 tak ho sakte hain, aur 10^4 tak shows hain.**

```
Input:
2
3 2
2 5

Output:
9
32
```

3 students aur 2 switches ke saath sabse acchi lists ka total 6 hai, jaise `3 3 0` ya `1 2 3`, aur aisi 9 lists hain. 2 students aur 5 switches ke saath 32 hain.

## Samasya samjho

Is statement ki 2 parten hain. Pehli bits ki paheli hai: kaunsi lists "sabse acchi" hain? Doosri ginti aur hisaab ki problem hai: wo kitni hain, aur ek bahut badi ginti ko prime ke modulo kaise nikaalein? Chalo ek ek karke lete hain, aur jab tak pehli part saaf na ho, code ko haath nahi lagaate.

Code 0 se `2^k - 1` tak ka number hai, yaani theek `k` bits. Bit `j - 1` switch `j` hai. To `k = 2` ke saath codes `00`, `01`, `10` aur `11` hain, yaani 0, 1, 2 aur 3.

Niyam 1: saare `n` codes ka AND 0 hai. AND ki koi bit tabhi 1 hoti hai jab wo bit **har** code me 1 ho. To "AND 0 hai" ka matlab: **har switch ke liye kam se kam 1 code use off rakhta hai.**

Niyam 2: niyam 1 maanne wali lists me se sirf sabse bade total wali lo. Hum 1 list nahi chunte; hum wo saari lists ginte hain jo us sabse bade total tak pahunchti hain.

Chalo case `n = 3, k = 2` ko soch kar likhte hain, brute force se nahi. Total 3 codes ka jod hai. Code ki sabse badi value 3 (`11`) hai. Agar saare 3 codes 3 hote, to AND 3 hota, aur niyam 1 tootta. Kisi code me switch 1 off hona chahiye, aur kisi code me switch 2 off. Ye karne ka sabse sasta tareeka hai har switch ko theek 1 code me off karna. Jaise `3 3 0` dono ko student 3 me off karta hai, aur `1 2 3` switch 2 ko student 1 me aur switch 1 ko student 2 me off karta hai. Dono ka total 6 hai.

Details jo output tay karti hain:

- **Kram maayne rakhta hai.** Student 1 ka 0 likhna aur student 3 ka 3 likhna ulte wale se alag list hai.
- **Hum ginte hain, phir ginti ko modulo `10^9 + 7` lete hain.** Ginti khud bahut hi badi ho sakti hai.
- **Total khud kabhi print nahi hota.** Sirf lists ki ginti.
- **Modulo ke baad ginti 0 ban sakti hai,** jab wo `10^9 + 7` ka multiple ho.

Hal ka dhaancha, hal jaanne se pehle:

```
for each show: find the count as a formula in n and k -> compute it modulo 10^9 + 7 -> print
```

### Input ke baare me sawaal

- Kitne shows? **10^4 tak.** To har show ka jawab lagbhag O(log) ya O(1) time me dena hai.
- `n` aur `k` kitne bade? **10^18 tak.** Wo 32 bits me nahi aate, to unhe `long long` ya `long` me padhte hain.
- Kya `n` 1 ho sakta hai? **Haan.** Tab 1 code ka AND khud code hai, to wo 0 hona chahiye, aur theek 1 list hai.
- Kya `k` bahut bada aur `n` chhota ho sakta hai? **Haan,** aur ulta bhi.
- Kya 2 students same code likh sakte hain? **Haan.** Codes alag hone zaroori nahi; `3 3 0` me 2 students 3 likhte hain.

### Output ke baare me sawaal

- Print hone wala number kitna bada? **`10^9 + 7` se kam,** kyunki wo remainder hai.
- Raaste ke numbers kitne bade? **Agar hum 2 remainders guna karein, to lagbhag `10^18` tak.** Ye signed 64-bit integer me aata hai (uski seema lagbhag `9.2 · 10^18` hai). Par agar `n` ko bina chhota kiye `n` se guna karein, to wo `10^36` ho sakta hai, jo kahin nahi aata.
- Kya jawab 0 ho sakta hai? **Haan,** jaise jab `n` `10^9 + 7` ka multiple ho.

> **Note:** "Ise modulo M print karo" ke saath code se pehle 2 cheezein check karo: ki har guna ke dono factors pehle se M se neeche hain, aur ki aakhri jawab 0 ho sakta hai. Aisi problems ke zyaadatar galat jawab us base se aate hain jo kabhi chhota hi nahi kiya gaya.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Statement nahi batata ki kaunsa tool use karna hai. Clues: **"bitwise AND" aur "binary"** kehte hain: har bit ke baare me alag socho, kyunki AND, OR aur XOR bit dar bit kaam karte hain. Bitwise niyam ke saath **"sabse bada sambhav total"** kehta hai: har bit total me apna vazan jodti hai, to hum bit dar bit maximise kar sakte hain. **`n` aur `k` 10^18 tak ke saath "modulo `10^9 + 7`"** kehta hai: ginti bahut bade exponent wali power ya guna hai, aur hume **fast power** chahiye, S4 ke modular arithmetic and fast power chapter se. Bit dar bit wala nazariya S4 ke bit manipulation basics chapter se aata hai.

Chalo pehle examples nikaalte hain.

**Example 1:** `n = 3, k = 2` → 9.

**Kyun ye example?** Ye itna chhota hai ki haath se likha ja sake, aur dikhata hai ki sabse acchi lists unique nahi: 9 lists sabse bade total par tie karti hain. Ye `n^k = 9` ko `k^n = 8` se alag bhi karta hai.

**Example 2:** `n = 1, k = 4` → 1, aur `n = 5, k = 1` → 5.

**Kyun ye example?** Ye 2 sire dhakta hai. 1 student ke saath akeli list code 0 hai. 1 switch ke saath 5 me se theek 1 student 0 likhta hai aur baaki 1, to ginti 5 hai. Koi bhi formula yahan 1 aur 5 dena chahiye.

**Example 3:** `n = 10^9 + 7, k = 3` → 0, aur `n = 10^18, k = 2` → 2401.

**Kyun ye example?** Ye modulo wali part test karta hai. Pehli ginti modulus ka multiple hai. Doosri ko square karne se pehle `n` chhota karna padta hai, kyunki `10^18 · 10^18` har 64-bit type ko overflow karta hai.

Chalo index 0 se shuru karke ek baar me 1 switch dekhte hain, maan lo switch 1 (bit 0), Example 1 me.

- Niyam 1 ko bit 0 off wala kam se kam 1 code chahiye.
- Maan lo 2 ya zyada codes me bit 0 off hai. Unme se ek chuno aur uski bit 0 on kar do. Bit 0 par AND abhi bhi 0 hai, kyunki ek aur code me wo abhi bhi off hai. Baaki bits nahi badalti. Total 1 badh jaata hai. To ye list sabse acchi **nahi** thi.
- To har sabse acchi list me **bit 0 theek 1 code me off hai**, aur baaki `n - 1` me on.

Yahi tark har bit `j` par chalta hai, 1 ki jagah vazan `2^j` ke saath. Aur bit `j` badalna bit `i` par kabhi asar nahi daalta, to bits independent hain.

Observations:

- **Sabse acchi list me har switch theek 1 code me off hai.** 0 codes me off niyam 1 todta hai. 2 ya zyada codes me off sabse bada total nahi.
- **Sabse bada total saari sabse acchi lists ke liye same hai:** agar saare switches on hote to har code `2^k - 1` hota, aur har switch apna vazan theek ek baar khota hai, to total `n · (2^k - 1) - (2^k - 1) = (n - 1) · (2^k - 1)` hai. `n = 3, k = 2` ke liye ye `2 · 3 = 6` hai, jaise humne paaya.
- **Sabse acchi list har switch ke liye wo 1 student chun kar tay hoti hai jiske paas wo off hai.** Switch 1 ke `n` chunaav, switch 2 ke `n` chunaav, aur aise hi, sab independent.
- **To ginti `n · n · ... · n` (`k` baar) = `n^k` hai.** `n = 3, k = 2` ke liye: `3^2 = 9`. `n = 2, k = 5` ke liye: `2^5 = 32`. `n = 1` ke liye: `1^k = 1`. `k = 1` ke liye: `n^1 = n`. Sab match karte hain.

Chalo `n^k` ko Example 1 ki list se ek baar aur check karte hain. 9 lists hain: switch 1 student 1, 2 ya 3 me off, guna switch 2 student 1, 2 ya 3 me off. Agar dono ek hi student me off hain, to wo student 0 likhta hai aur baaki 3: `0 3 3`, `3 0 3`, `3 3 0`. Agar wo alag students me off hain, to wo 2 students 1 aur 2 likhte hain (kisi kram me) aur teesra 3: `2 1 3`, `1 2 3`, aur aise hi, 6 lists. Ye `3 + 6 = 9` hai.

Ek galat padhaai ka naam lena bhi zaroori hai. Agar tum bhool jao ki niyam 2 sirf niyam 1 maanne wali lists compare karta hai, to "sabse bada total" bas har code `2^k - 1` par hai, saare switches on, aur ginti 1 hai. Us list ka AND `2^k - 1` hai, 0 nahi, to wo niyam 1 todti hai. 2 niyam saath kaam karte hain: niyam 1 kuch switches off karwaata hai, aur niyam 2 kehta hai jitne kam ho sake utne off karo.

### Brute force

2 natural dheeme hal hain. Pehla sab kuch likhta hai:

```
for every list of n codes, each from 0 to 2^k - 1:
    if AND of the list != 0: skip
    compare its total with the best so far, count the ties
```

Ye `(2^k)^n` lists hain. `n = 3, k = 2` ke liye ye 64 lists hain, theek. `n = 5, k = 5` ke liye ye `32^5` hai, lagbhag 3.4 · 10^7 lists, aur uske aage bekaar. Ye koi samajh use nahi karta, to chhote cases par formula `n^k` ki acchi jaanch hai. Hamara `brute.py` ise tab use karta hai jab zyada se zyada 200000 lists hon.

Doosra dheema hal pehle se jaanta hai ki jawab `n^k` hai, aur use saade loop se nikaalta hai:

```
ans = 1
repeat k times: ans = ans * (n mod M) mod M
```

Ye sahi hai, aur 10^6 tak ke `k` ke liye tez hai. Par `k` 10^18 ho sakta hai. 10^9 guna prati second par 1 show ke liye ye lagbhag 30 saal lega. `k = 10^10` bhi 10 seconds leta hai. Hamare tests me 1 input me 10^18 ke paas ke `k` wale 10^4 shows hain, to is loop ka koi mauka nahi. Ye hamare tests ka TLE hal hai, aur `brute.py` un chhote tests ke liye yahi karta hai jahan likhna bahut zyada hai.

### Optimal

Hume 10^18 tak ke `k` ke saath `n^k mod M` chahiye. **Repeated squaring** (fast power) ise lagbhag `log2(k)` kadmon me karta hai, `k ≤ 10^18` ke liye zyada se zyada 60.

Idea: `k` ko binary me likho. `k = 5 = 101` binary me, to `n^5 = n^4 · n^1`. Powers `n^1, n^2, n^4, n^8, ...` baar baar square karne se aati hain. Hum jawab me theek wahi powers guna karte hain jinki bit `k` me 1 hai.

```
base = n mod M
ans = 1
e = k
while e > 0:
    if e is odd: ans = ans * base mod M
    base = base * base mod M
    e = e / 2   (shift right by 1)
```

Chalo Example 1, show 2 chalaate hain: `n = 2, k = 5`. `base = 2`, `ans = 1`, `e = 5` (binary `101`).

- `e = 5` odd hai: `ans = 1 · 2 = 2`. Square: `base = 4`. Shift: `e = 2`.
- `e = 2` even hai: `ans` 2 rehta hai. Square: `base = 16`. Shift: `e = 1`.
- `e = 1` odd hai: `ans = 2 · 16 = 32`. Square: `base = 256`. Shift: `e = 0`.

Hum 5 guna ki jagah 3 kadmon ke baad 32 print karte hain. `k = 10^18` ke liye ye 10^18 ki jagah 60 kadam hain.

Aur show 1: `n = 3, k = 2` (binary `10`). `base = 3`, `ans = 1`.

- `e = 2` even hai: `ans` 1 rehta hai. `base = 9`. `e = 1`.
- `e = 1` odd hai: `ans = 9`. `base = 81`. `e = 0`.

Hum 9 print karte hain.

Ab teesra sample, show 2: `n = 10^18, k = 2`. Pehle hum base chhota karte hain. Kyunki `10^9` `10^9 + 7` se 7 kam hai, `10^9` ka remainder `-7` hai, aur `10^18 = 10^9 · 10^9` ka remainder `(-7) · (-7) = 49` hai. To `base = 49`, ek chhota sa number. Phir `e = 2` even hai: `base = 2401`, `e = 1`. Phir `e = 1` odd hai: `ans = 2401`. Hum 2401 print karte hain, aur raaste me koi number kuch hazaar se bada nahi tha. Pehle chhota kiye bina pehla hi squaring `10^36` hota.

Yahi loop ek recursion ki tarah bhi padha ja sakta hai, jis par kuch logon ko zyada bharosa hota hai: `k` even ho to `n^k = (n^(k / 2))^2`, aur `k` odd ho to `n^k = (n^(k / 2))^2 · n`, `n^0 = 1` ke saath. Har call `k` ko aadha karti hai, to lagbhag `log2(k)` calls hain. Loop wahi kaam sabse neeche wali bit se upar ki taraf karta hai, bina call stack ke.

**Guna fit kyun hote hain?** `base = n mod M` ke baad `base` hamesha `M ≈ 10^9` se neeche hai, aur `ans` bhi. `10^9 + 7` se neeche ke 2 numbers ka guna lagbhag `1.0000000140 · 10^18` se neeche hai, jo signed 64-bit seema lagbhag `9.22 · 10^18` ke andar hai. To `ans * base` aur `base * base` kabhi overflow nahi hote, **bas `n` pehle chhota kiya gaya ho.**

**Ye sahi kyun hai?** Bit wala tark dikhata hai ki har sabse acchi list me har switch theek 1 code me off hai, aur "kis switch ko kaun off rakhta hai" ka har aisa chunaav ek list deta hai jo niyam 1 maanti hai aur sabse bade total `(n - 1) · (2^k - 1)` tak pahunchti hai. Alag chunaav alag lists dete hain, kyunki list har switch ke liye batati hai ki use kaun off rakhta hai. To ginti `k` switches se `n` students tak ke functions ki ginti hai, `n^k`. Repeated squaring `n^k mod M` theek nikaalta hai, kyunki `(a · b) mod M = ((a mod M) · (b mod M)) mod M`.

Ab lubhaane wale galat mod.

Pehla hai ulti taraf se ginna. "Har student ek switch chunta hai" utna hi natural lagta hai jitna "har switch ek student chunta hai", aur `k^n` deta hai. `n = 3, k = 2` par ye `2^3 = 8` print karta hai. **Par ye galat jawab deta hai!** Asli ginti 9 hai. Seekh: "functions gino" wali problems me poochho ki chunaav kaunsi taraf karti hai. Yahan niyam hai "har switch theek 1 code me off hai", to har switch 1 student chunta hai, aur base `n` hai.

Doosra hai `n mod M` bhoolna. Chhote bases ke liye likha fast power `base = n` se shuru hota hai. `n = 10^18` ke saath pehla `base * base` `10^36` hai, jo 64-bit integer ko overflow karta hai aur `% M` lagne se pehle ghoom jaata hai. Java me ye ghoomna chupchaap hota hai aur galat number deta hai; C++ me signed overflow undefined behaviour hai. Fix 1 line hai: loop se pehle `base = n % M`.

> **Note:** Fast power me base ko pehle guna se **pehle** chhota karo, baad me nahi. Agar `n * n` pehle hi overflow ho chuka, to `(n * n) % M` bahut der hai.

Teesra ek chaalaak shortcut hai jo kinaare par galat hai. Fermat ka chhota theorem kehta hai ki jab `M` prime ho aur `n` `M` ka **multiple na ho**, to `n^(M - 1) ≡ 1 (mod M)`. To kuch learners exponent chhota karte hain: `pow(n mod M, k mod (M - 1))`. Yahan iski zaroorat nahi, kyunki fast power `k = 10^18` aaraam se sambhaal leta hai, aur ye tab tootta hai jab `n` `M` ka multiple ho: tab `n mod M = 0`, aur agar `k mod (M - 1) = 0`, to shortcut 0 ki jagah `0^0 = 1` nikaalta hai. Hamare tests me `n = 10^9 + 7, k = 10^9 + 6` hai.

**C++: chhota karo, phir `long long` me repeated squaring.**

```cpp
const long long MOD = 1000000007LL;
long long base = n % MOD;
long long e = k;
long long ans = 1;
while (e > 0) {
    if (e & 1) ans = ans * base % MOD;
    base = base * base % MOD;
    e >>= 1;
}
cout << ans << "\n";
```

Constant `1000000007LL` likha hai. `1e9 + 7` likhne se wo `double` ban jaata, aur C++ me `%` doubles par kaam nahi karta; unhe milana compile errors ya chupchaap rounding ka aam kaaran hai.

**Java: wahi `long` ke saath.**

```java
final long MOD = 1000000007L;
long base = n % MOD;
long e = k;
long ans = 1;
while (e > 0) {
    if ((e & 1) == 1) ans = ans * base % MOD;
    base = base * base % MOD;
    e >>= 1;
}
out.append(ans).append('\n');
```

Java me `n` aur `k` `nextLong()` se padhne chahiye. `Integer.parseInt` 10^18 par `NumberFormatException` ke saath fail hota hai, jo runtime error ki tarah dikhta hai.

## Code likho

Pehle sanity checks:

- Kya `n` aur `k` 64-bit integers ki tarah padhe gaye?
- Kya kisi bhi guna se pehle `n` modulo `10^9 + 7` chhota kiya gaya?
- Kya ginti `n^k` hai, `k^n` nahi?
- Kya loop `k` ki bits par chalta hai, lagbhag 60 kadam, `k` kadam nahi?
- Kya har guna modulus se neeche ke 2 numbers se bana hai?
- Kya `n = 1` 1 deta hai, aur kya modulus ka multiple 0 deta hai?

`e >>= 1` par ek baat: non-negative `e` ke liye ye `e = e / 2` jaisa hi hai, aur dono sabse neeche wali bit hata dete hain, jo loop abhi use kar chuka. Kyunki `k ≥ 1`, loop kam se kam ek baar chalta hai. `k = 1` ke liye ye `base` ko `ans` me ek baar guna karta hai aur ruk jaata hai, `n mod M` dete hue, jo 1-switch wale case se match karta hai jahan `n` me se theek 1 student 0 likhta hai.

[[code-tabs]]

Saare 5 programs `n` chhota karte hain, phir `k` ki bits par repeated squaring chalaate hain. C, C++ aur Java 64-bit integers use karte hain; har guna ke 2 factors `10^9 + 7` se neeche hain, to wo lagbhag `10^18` se neeche rehta hai. JavaScript har cheez ke liye `BigInt` use karta hai, kyunki 10^18 tak ke `n` aur `k` us 2^53 range se aage hain jahan saade JavaScript numbers exact hote hain; `10^18` ko `Number` ki tarah padhna bhi use round kar deta. Python ke integers ki koi seema nahi, par Python program phir bhi pehle `n` chhota karta hai taaki uske numbers chhote aur tez rahein.

## Jaancho aur seekho

Chalo code ko pehle sample par chalaate hain aur exponent ko bit dar bit sikudte dekhte hain.

[[visual:fast-power-dry-run]]

`3^2` ke liye 2 ki bits `10` hain: pehla kadam sirf square karta hai, doosra 9 ko guna karta hai. `2^5` ke liye 5 ki bits `101` hain: jawab 2 jama karta hai, 4 chhodta hai, phir 16 jama karta hai, aur 32 par khatam hota hai.

**Time complexity:** har show par O(log k), zyada se zyada lagbhag 60 loop kadam. 10^4 shows ke liye lagbhag 6 · 10^5 kadam. Saade loop ko har show par 10^18 tak kadam chahiye.

**Space complexity:** O(1).

Dilchasp observations:

- **AND, OR aur XOR ke niyam independent bits me bant jaate hain.** "AND 0 hai" jaisa niyam asal me `k` alag niyam hai, har bit ka 1.
- **Bit wale niyam ke saath "sabse bada total" bhi bit dar bit tay hota hai.** Har bit utni baar on honi chahiye jitna uska niyam allow kare.
- **Independent chunaav ginna power deta hai.** `n` options wale `k` chunaav `n^k` hain.
- **Base aur exponent ke kaam alag hain.** Base ko modulo `M` chhota karo; exponent ko tab tak chhota mat karo jab tak pata na ho ki base `M` ka multiple nahi.
- **Fast power "exponent ka binary" hai.** Loop `k` ki bits par sabse neeche se chalta hai, pichhle chapter ki bit tricks ki tarah.

Humne kaise test kiya:

- Formula par bharosa karne se pehle humne listing brute force ko `n^k` ke saath har `n` 1 se 6 aur `k` 1 se 5 par chalaya jahan zyada se zyada 200000 lists thi, kul 24 jode. Har joda mila. Ye S4 ke stress testing chapter ki stress-testing aadat hai: saboot batata hai kyun, stress test jaldi batata hai ki kahin chook to nahi hui.
- Listing brute force ne, jo `n^k` ke baare me kuch nahi jaanta, har chhota case check kiya, aur saade loop ne kuch lakh tak ke `k` wale chhote cases check kiye.
- `n = 3, k = 2` aur `n = 2, k = 3` `k^n` pakadte hain.
- 10^18 ke paas ka `n` chhota na kiya hua base pakadta hai.
- `10^9 + 7` ka multiple `n`, aur `k = 10^9 + 6` ke saath `n = 10^9 + 7`, exponent wala shortcut pakadte hain aur check karte hain ki 0 print ho.
- `n = 10^9 + 6`, jo prime ke modulo -1 hai, jawab 1 aur `10^9 + 6` deta hai, sabse bada sambhav output.
- `k = 30` aur `k = 31` ke saath `n = 2` 32-bit seema paar karte hain.
- 10^18 ke paas ke `k` wale 10^4 shows saade loop ko saalon tak chalaate hain.

Aam galtiyan:

- **Base aur exponent ki adla-badli.** `n^k` ki jagah `k^n`.
- **`n` chhota na karna.** `base * base` overflow karta hai: stage ki 10 galtiyon ki list wali overflow galti. C++ me ye undefined behaviour hai, Java me chupchaap ghoomna.
- **`k` ko `k % (M - 1)` se chhota karna.** Sirf tab safe jab `n` `M` ka multiple na ho.
- **`n` ya `k` ko `int` me padhna.** 10^18 usme nahi aata.
- **Modulus ko `1e9 + 7` likhna.** Ye C++ aur Java me `double` hai: C++ me uspar `%` compile nahi hota, aur Java me wo chupchaap floating point me chalta hai, jahan 10^18 ke paas ke guna apne aakhri digits kho dete hain.
- **Kahin bhi `1 << k` ya `pow(2, k)` use karna.** 10^18 tak ke `k` ke saath `1 << k` stage ki list ki `1 << 40` galti hai, kisi bhi shift ki pahunch se bahut aage.
- **10^18 ke liye JavaScript `Number` use karna.** Wo round karta hai; `BigInt` use karo.

Ye problem S4 ke bit manipulation basics chapter ka bit dar bit nazariya aur S4 ke modular arithmetic and fast power chapter ka repeated squaring use karti hai.

Is ladder ki related problems: `and-beats-xor-pairs` (ek aur AND paheli jo 1 bit dekhte hi saral ho jaati hai), `least-lcm-split` (10^9 tak ki values aur 64-bit jaal ke saath number theory), aur `exactly-k-power-packets` (jahan `n` ko powers of two me baanta jaata hai, binary ke jawab tay karne ka ek aur tareeka).

Interview follow-ups:

- **Agar niyam 2 "sabse chhota total" hota?** AND 0 ke saath sabse chhota total 0 hai, jo sirf saare codes 0 se milta hai, to ginti 1 hai.
- **Agar niyam "saare codes ka OR `2^k - 1` hai" hota aur total jitna ho sake chhota hona chahiye?** Usi tark se har switch theek 1 code me on hona chahiye, to ginti phir `n^k` hai.
- **Agar har switch kam se kam 2 codes me off hona chahiye, sabse bade total ke saath?** Tab har switch theek 2 codes me off hai, alag se chune hue: `C(n, 2)^k`, phir fast power, jahan `C(n, 2) = n · (n - 1) / 2` modulo `M` nikaalo (2 se bhaag par dhyaan: 2 ka modular inverse use karo, ya `n` chhota ho to chhota karne se pehle bhaag do).
- **Agar modulus prime na hota, maan lo `10^9`?** Fast power phir bhi chalta hai, kyunki wo sirf guna karta hai. Sirf prime maangne wale shortcuts (Fermat, inverses) kaam karna band karte hain.
- **Agar sabse bada total khud modulo `M` print karna hota?** Wo `(n - 1) · (2^k - 1)` hai, `2^k` fast power se aur `n - 1` pehle chhota karke.

**Revision card:** sabse acchi lists ⇔ har bit theek 1 code me 0 hai; bits independent, to ginti `n^k` hai; pehle `base = n % M`, phir `k` ki bits par repeated squaring, lagbhag 60 kadam; har guna ke dono factors `M` se neeche.

**Bitwise niyam `k` chhote niyam hai, har bit ka 1: 1 bit hal karo, chunaav guna karo, aur bade exponent ko fast power par chhod do.**
