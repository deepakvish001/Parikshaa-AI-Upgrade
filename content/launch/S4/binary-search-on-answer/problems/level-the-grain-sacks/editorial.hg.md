## Samasya

**`n` gehun ke bore ek line me khade hain, bora 1 darwaze ke paas. Ek move bore `i ≥ 2` se 1 kilo nikaal kar bore `i - 1` me daalta hai. Kitne bhi moves ke baad sabse bhaari bore ka sabse kam mumkin wazan print karo.**

```
Input:
4
3 1 9 4

Output:
5
```

Dikkat bora 3 hai: usme 9 kilo hain. Unme se 4 kilo, 1 kilo karke, bore 2 me daalo. Line `3 5 5 4` ban jaati hai, aur sabse bhaari bora 5 ka hai. Koi bhi moves isse behtar nahi kar sakte, aur hum theek dekhenge kyun.

## Samasya samjho

Move ko dhyan se padho, kyunki sab kuch usi par tika hai.

- Ek move bore `i` se **1 kilo** nikaalta hai aur bore `i - 1` me daalta hai. Sirf us padosi me, sirf darwaze ki taraf.
- Bore 1 ke aage koi bora nahi. **Koi move bore 1 se kabhi gehun nahi nikaalta.** Wo sirf le sakta hai.
- Bora `n`, peeche ki deewar wala, uske peeche koi bora nahi. **Wo sirf de sakta hai.**
- Gehun 1 bore se aage bhi ja sakta hai, par kadam kadam: bore 5 se bore 2 tak 1 kilo bhejne ke liye Shamim 3 moves karta hai, boron 4 aur 3 se hokar.
- Total kabhi nahi badalta. Gehun sirf jagah badalta hai.

Print kya karna hai? Moves nahi, aur boron ki aakhri line bhi nahi. Sirf 1 number: sabse achhi aakhri line me sabse bhaari bore ka wazan.

Ye Sample 1 pehle aur baad me:

| sack | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| before | 3 | 1 | 9 | 4 |
| after (best) | 3 | 5 | 5 | 4 |

Bore 3 ne bore 2 ko 4 kilo diye. Baaki kuch nahi hila.

> **Note:** Direction ka dhyan rakho. Bahut log pehle "padosiyon ke beech gehun chalao" padhte hain aur sochte hain ki gehun dono taraf ja sakta hai. Tab answer bas average hota, upar round karke. Yahan gehun sirf darwaze ki taraf jaata hai, aur yahi ek niyam problem ko dilchasp banata hai: darwaze ke paas ka bhaari bora bilkul madad nahi pa sakta.

Program ka dhaancha, idea jaanne se pehle:

```
read n and a[1..n] -> find the smallest x such that "every sack can end with at most x" is possible -> print x
```

### Questions about the input

- Kitne bore? **1 se 2 · 10^5 tak.**
- Ek bora kitna bhaari? **0 se 10^9 kilo tak.** Bora khaali bhi ho sakta hai.
- Kya line sorted hai? **Nahi.** Wazan line ke order me aate hain, darwaza pehle.
- Total kitna bada ho sakta hai? **`2 · 10^5 · 10^9 = 2 · 10^14` tak.** Ye 32-bit `int` me fit nahi hota, isliye wazan ke har sum ko `long long` (C++) ya `long` (Java) chahiye.

### Questions about the output

- Kitne numbers? **Theek 1.**
- Kya wo 0 ho sakta hai? **Haan, jab har bora khaali ho.**
- Kya wo aaj ke har bore se bada ho sakta hai? **Nahi.** Ek bhi move na karna allowed hai, isliye answer zyada se zyada aaj ka sabse bhaari bora hai.
- Kya wo aaj ke bore 1 se chhota ho sakta hai? **Nahi.** Bora 1 kabhi gehun nahi khota.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch lines haath se solve karte hain.

**Example 1:** Sample 1, bore `3 1 9 4` → 5.

**Kyun ye example?** Bhaari bora beech me hai. Uske aage halke bore hain jo uska extra gehun le sakte hain, isliye answer 9 se kaafi kam hai. Ye is page ka dry run bhi hai.

**Example 2:** Sample 2, bore `6 2 0 0 1` → 6.

**Kyun ye example?** Yahan sabse bhaari bora, bora 1 hai. Gehun usse nikal nahi sakta, isliye answer 6 hai, halaanki baaki bore lagbhag khaali hain aur average sirf 2 hai. Jo program total ko barabar baantta hai wo yahan 2 print karta hai.

**Example 3:** Sample 3, bore `0 0 1000000000` → 333333334.

**Kyun ye example?** Saara gehun peeche ki deewar par hai, isliye use saare 3 boron me faila sakte hain. Par `10^9` 3 ka multiple nahi, isliye 1 bora baaki se 1 kilo zyada rakhta hai. Answer **upar** round hota hai. Numbers bhi bade hain, jo sums ke baare me yaad dilate hain.

Example 1 se shuru karo aur bas try karo. Sabse bhaari bora 9 kilo wala bora 3 hai. Kya sabse bhaari bora 4 kilo par khatam ho sakta hai?

- Bore 4 me 4 hain. Theek hai, wo kuch aage nahi deta.
- Bore 3 me 9 hain. Use 5 kilo hatane hain, aur bahar jaane ka ek hi raasta hai, aage, bore 2 me.
- Bore 2 me ab `1 + 5 = 6` hain. Bahut zyada: use 2 kilo bore 1 me dene hain.
- Bore 1 me ab `3 + 2 = 5` hain. Wo kuch aage nahi de sakta. 5, 4 se zyada hai, to **4 mumkin nahi**.

Aur 5?

- Bore 4 me 4: kuch nahi deta.
- Bore 3 me 9: 4 deta hai.
- Bore 2 me `1 + 4 = 5`: kuch nahi deta.
- Bore 1 me 3: theek. **5 mumkin hai.**

To answer 5 hai. Dekho humne kya kiya: humne moves par bilkul search nahi kiya. Humne ek target wazan `x` fix kiya aur uske baare me haan/naa sawaal poochha.

Observations:

- **Faisla karna optimise karne se aasaan hai.** "Sabse chhota sabse bhaari bora kya hai?" ko seedhe pakadna mushkil hai. "Kya har bora zyada se zyada `x` kilo par khatam ho sakta hai?" ka jawab peeche ki deewar se ek walk deti hai.
- **Peeche wale bore ka faisla majboori hai.** Bora `n` sirf de sakta hai, aur sirf bore `n - 1` ko. Agar usme `x` se zyada hai, to use theek extra aage dena hai. Zyada dena sirf aage ke boron ko bhaari karega, aur usme kuch wapas nahi aata.
- **Yahi baat har bore ke liye sach hai, peeche se ek ek karke.** Jab pata hai ki bore `i` ko peeche se kitna milta hai, uska total fix hai, aur use theek utna aage dena hai jitna `x` se upar hai, ya kuch nahi.
- **Agar `x` chalta hai, to `x + 1` chalta hai.** Wahi moves har bore ko zyada se zyada `x` par chhodte hain, jo zyada se zyada `x + 1` bhi hai. Isliye "kya `x` se ho sakta hai?" ke jawab `x` badhne par `no, no, ..., no, yes, yes, ..., yes` jaise dikhte hain.

**Pehle ek galat mod.** Bahut logon ka pehla idea: "gehun chal sakta hai, to sab average par le aao". Example 2 ka total 5 boron par 9 hai, aur `ceil(9 / 5) = 2`. **Par ye galat answer deta hai!** Bore 1 me 6 kilo hain, aur koi move bore 1 se gehun nahi nikaalta, isliye sabse bhaari bora kam se kam 6 hai. **Seekh: average tabhi lower bound hai jab gehun har bore se har bore tak pahunch sake. Yahan gehun ek taraf behta hai, isliye aage ke boron ka har group, bore 1 se `i`, apna average rakhta hai jo neeche nahi ja sakta.**

**Doosra galat mod.** Koi ek `x` ke liye walk likhta hai, par darwaze se peeche ki taraf: bora 1 apna extra bore 2 ko deta hai, bora 2 bore 3 ko, aur aise hi. Example 2 par `x = 2` ke saath, bore 1 me 6 hain aur wo bore 2 ko 4 "deta" hai, bora 2 4 deta hai, bora 3 2 deta hai, bora 4 0 deta hai, aur bora 5 1 par khatam: walk kehti hai "yes". **Par ye galat answer deta hai!** Wo walk gehun ko peeche le jaati hai, jo koi move allow nahi karta. **Seekh: check ko moves ki direction follow karni chahiye. Us bore se chalo jo sirf de sakta hai, peeche ki deewar wala, us bore ki taraf jo sirf le sakta hai.**

### Brute force

Check ab saaf hai. Sabse seedha poora program 0 se upar har wazan try karta hai aur pehle chalne wale par rukta hai:

```
for x = 0, 1, 2, ...:
    carry = 0
    for i = n down to 2:
        v = a[i] + carry
        carry = max(0, v - x)
    if a[1] + carry <= x: print x, stop
```

Ye sahi hai: wo pehla `x` lautata hai jiske liye check yes kehta hai, aur humne dikhaya ki check bilkul sahi hai.

Ye kitna dheema hai? `x` wala loop `answer + 1` baar chalta hai, aur har baar saare `n` bore chalta hai. Answer `10^9` ke kareeb ho sakta hai (lagbhag `10^9` ke 7 · 10^4 bore lo). Ye lagbhag `10^9 · 7 · 10^4 = 7 · 10^13` steps hain, 1 second ki limit ke saamne ghanton ka kaam. Chhote wazan ke saath bhi, maan lo answer `5 · 10^4` ke paas aur `10^5` bore, ye `5 · 10^9` steps hain, phir bhi kai seconds.

Barbaadi kahan hai? Hum jaante hain ki check ke jawab `no ... no yes ... yes` hain. Har `x` ko ek ek karke jaanchna us order ka koi faayda nahi uthata.

### Optimal

**Answer par binary search.** Check monotone hai, isliye pehla chalne wala `x` hum usi "first true" template se dhoondh sakte hain jo ye module har jagah use karta hai.

**Faisle ka sawaal.** "Kya Shamim har bore ko zyada se zyada `x` kilo ka bana sakta hai?" Ise hum `canLevel(x)` kehte hain.

**Check sahi kyun hai.** Peeche ki deewar se ek variable `carry` ke saath chalo, wo kilo jo bore `i` se bore `i - 1` me daalne hi padenge.

1. `carry = 0` se shuru karo: bore `n` me peeche se kuch nahi aata.
2. Bore `i` par (`n` se 2 tak), uska gehun `v = a[i] + carry` hai: apna gehun plus jo peeche wale bore ko dena pada.
3. Agar `v > x`, to bore ko kam se kam `v - x` aage dena hai, kyunki bahar ka raasta sirf aage hai. Zyada dena kabhi madad nahi karta: extra gehun sirf aage ke boron ko bhaari karega. To `carry = v - x` rakho.
4. Agar `v ≤ x`, bora kuch nahi deta: `carry = 0`.
5. Bora 1 kuch aage nahi de sakta, isliye `x` theek tab chalta hai jab `a[1] + carry ≤ x`.

Har kadam utna **kam se kam** gehun deta hai jitna niyam majboor karte hain. Agar ye kam se kam majboori wala gehun bhi bore 1 ko bahut bhaari kar de, to koi plan nahi chal sakta. Agar nahi karta, to walk khud ek plan hai: pehle bore `n` ke moves karo, phir bore `n - 1` ke, aur aise hi. Jab bora `i` apna `carry` daalta hai, usme pehle se `v ≥ carry` kilo hain, isliye use kabhi wo gehun dene ko nahi kaha jaata jo uske paas nahi.

**Check monotone kyun hai.** Agar har bora zyada se zyada `x` par khatam ho sakta hai, to bilkul wahi moves har bore ko zyada se zyada `x + 1` par chhodte hain. Walk me bhi seedha dikhta hai: bada `x` har `carry` ko chhota ya barabar karta hai, isliye bora 1 halka ya barabar khatam hota hai.

**Range `lo..hi`.**

- `lo = 0`: koi bora 0 kilo se kam nahi, isliye koi answer 0 se neeche nahi.
- `hi = max(a)`: ek bhi move na karna sabse bhaari bore ko `max(a)` par chhodta hai, isliye `canLevel(max(a))` hamesha true hai. Answer kabhi `hi` se upar nahi, aur search ko hamesha ek true value milti hai.

Kya range aur tight ho sakti hai? Haan. Bora 1 kabhi gehun nahi khota, isliye answer kam se kam `a[1]` hai, aur total `n` boron me faila hai, isliye kam se kam `ceil(total / n)` hai. `lo = max(a[1], ceil(total / n))` se shuru karna bhi sahi hai, aur ek ya 2 checks bachata hai. Par risk ke laayak nahi: bounds me har extra formula off-by-one ki ek aur jagah hai, aur `0..max(a)` par search waise bhi zyada se zyada 31 checks leta hai. Zaroori hai dono bounds ke peeche ka niyam: **`lo` aisi value ho jiske neeche koi answer na ho, aur `hi` aisi value ho jo pakka chale.** Agar `hi` aisi value hoti jo fail ho sakti, jaise average, to loop bina kabhi `ans` save kiye khatam ho sakta tha.

**Template.** First true: jab `canLevel(mid)` true ho, `ans = mid` save karo aur left dekho (`hi = mid - 1`); jab false ho, har chhota `x` bhi fail hai, to right jao (`lo = mid + 1`).

```
lo = 0, hi = max(a), ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if canLevel(mid): ans = mid, hi = mid - 1
    else: lo = mid + 1
print ans
```

Chalo ise Example 1 (`3 1 9 4`) par upar wali walk se chalate hain.

- `lo = 0, hi = 9`. `mid = 4`: bora 4 0 deta hai, bora 3 5 deta hai, bore 2 me 6 aur wo 2 deta hai, bore 1 me 5 > 4. **No**: `lo = 5`.
- `lo = 5, hi = 9`. `mid = 7`: bora 3 2 deta hai, bore 2 me 3 aur wo 0 deta hai, bore 1 me 3. **Yes**: `ans = 7`, `hi = 6`.
- `lo = 5, hi = 6`. `mid = 5`: bora 3 4 deta hai, bore 2 me 5 aur wo 0 deta hai, bore 1 me 3. **Yes**: `ans = 5`, `hi = 4`.
- `lo = 5 > hi = 4`: ruko. 5 print karo.

Example 2 (`6 2 0 0 1`): `lo = 0, hi = 6`. `mid = 3`: walk bore 1 ko 6 > 3 par khatam karti hai, no, `lo = 4`. `mid = 5`: bora 1 6 > 5 par, no, `lo = 6`. `mid = 6`: bora 1 6 par, yes, `ans = 6`. 6 print karo.

Example 3 (`0 0 1000000000`): `hi = 10^9`, aur lagbhag 30 checks baad search 333333334 par tik jaata hai. `x = 333333333` ke saath, bora 3 666666667 deta hai, bore 2 me utna aata hai aur wo 333333334 deta hai, aur bora 1 333333334 > 333333333 par khatam: no. `x = 333333334` ke saath, bora 1 333333332 par khatam: yes.

**Doosra nazariya: prefix averages.** Pehle `i` bore dekho, bore 1 se `i`. Gehun is group me bore `i + 1` se aa sakta hai, par koi move usme se gehun nahi nikaalta, kyunki gehun kabhi peeche nahi jaata. To unka total, `P[i] = a[1] + ... + a[i]`, sirf badh sakta hai. Kam se kam `P[i]` kilo rakhne wale `i` boron me ek bora kam se kam `ceil(P[i] / i)` ka hoga. To

`answer ≥ max over i of ceil(P[i] / i)`.

Example 1 me prefix totals 3, 4, 13, 17 hain, aur bounds 3, 2, 5, 5: sabse bada 5 hai, answer. Example 2 me sirf `i = 1` ka bound 6 hai. Pata chalta hai ki ye bound hamesha pahuncha jaata hai, isliye problem ka 1-pass formula bhi hai.

Ye ek line hai jahan bound beech se aata hai: `1 1 20 0 0 0`. Prefix totals 1, 2, 22, 22, 22, 22 hain, aur bounds 1, 1, 8, 6, 5, 4. Sabse bada 8 hai, pehle 3 boron se. Peeche ke 3 khaali bore 20 kilo ke liye jagah jaise lagte hain, par wo bore 3 ke **peeche** hain, aur gehun kabhi peeche nahi jaata, isliye wo madad nahi kar sakte. Check bhi yahi kehta hai: `x = 7` ke saath, khaali bore kuch nahi dete, bora 3 13 deta hai, bore 2 me 14 aur wo 7 deta hai, aur bora 1 8 > 7 par khatam, no. `x = 8` ke saath, bora 3 12 deta hai, bore 2 me 13 aur wo 5 deta hai, aur bora 1 6 par khatam, yes. Jo program saare 6 boron par average leta hai wo `ceil(22 / 6) = 4` print karta hai, jo bahut chhota hai. Hamara brute checker yahi formula use karta hai. Phir bhi hum problem answer par binary search se solve karte hain, kyunki check ko kadam kadam saabit karna aasaan hai, aur wahi pattern agli problem solve karta hai jahan koi formula nahi.

> **Note:** Tumhe half-open form `lo = 0, hi = max(a) + 1, while (lo < hi)` bhi dikh sakta hai jo aakhir me `lo` lautata hai. Wo wahi first true dhoondhta hai, par uska `hi` exclusive bound hai aur loop ki condition alag hai. Is module me hum ek hi form rakhte hain, closed `lo..hi` `while (lo <= hi)` aur ek `ans` variable ke saath, taaki "minimise the maximum" ka code hamesha ek jaisa dikhe.

**C++.**

```cpp
bool canLevel(const vector<long long>& a, long long x) {
    long long carry = 0;   // kilos that must be poured from sack i into sack i - 1
    for (int i = (int)a.size() - 1; i >= 1; i--) {
        long long v = a[i] + carry;
        carry = v > x ? v - x : 0;
    }
    return a[0] + carry <= x;
}

// in main:
long long lo = 0, hi = *max_element(a.begin(), a.end());
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (canLevel(a, mid)) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

**Java.**

```java
static boolean canLevel(long[] a, long x) {
    long carry = 0;   // kilos that must be poured from sack i into sack i - 1
    for (int i = a.length - 1; i >= 1; i--) {
        long v = a[i] + carry;
        carry = v > x ? v - x : 0;
    }
    return a[0] + carry <= x;
}

// in main:
long lo = 0, ans = hi;   // hi = the heaviest sack, found while reading
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (canLevel(a, mid)) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

**Carry ke liye `long` kyun?** Carry wo gehun hai jo kai boron se ikattha hua. Test `0 0 0 0 0 10^9 10^9 10^9 10^9 10^9` me `x` lagbhag `5 · 10^8` ke saath, carry har bhaari bore par `5 · 10^8` badhta hai aur unme se 4 ke baad `2^31 - 1 ≈ 2.1 · 10^9` paar kar jaata hai. C++ me signed `int` overflow undefined hai; Java me wo negative number par wrap ho jaata hai, check ko bora 1 "chhota" dikhta hai aur wo bahut chhote wazan ke liye yes keh deta hai. `long` lagbhag `9.2 · 10^18` tak rakhta hai, aur carry kabhi total, `2 · 10^14`, se zyada nahi.

**Hamare sabse bade tests me kitne steps?** Sabse bade tests me `10^5` se kam wazan ke `10^5` bore hain, ya `10^9` ke paas ke wazan ke `7 · 10^4` bore. Pehli tarah ko `10^5` boron ke lagbhag 17 checks chahiye, `2 · 10^6` steps se kam. Doosri ko `7 · 10^4` boron ke lagbhag 30 checks, lagbhag `2.1 · 10^6` steps. Python program bhi second ke ek hisse me khatam hota hai.

**Complexity boxes.** Brute force O(n · answer) hai, answer `10^9` tak. Binary search ko `log2(10^9 + 1) ≈ 30` checks chahiye, har ek O(n). Kya hum O(n · log(max a)) ko hara sakte hain? Prefix-average formula O(n) hai, to haan, par sirf isliye ki is problem ka formula hai. Binary search zyada se zyada 30 guna zyada leta hai, jo `n = 2 · 10^5` ke liye lagbhag `6 · 10^6` steps hai.

## Code likho

Plan ek chhota check hai aur uske chaaron taraf module ka template. Likhne se pehle sanity checks:

- Kya check peeche ki deewar (aakhri index) se bore 2 (index 1) tak chalta hai, aur bore 1 ko sirf aakhir me dekhta hai?
- Kya carry `v > x` par `v - x` aur warna 0 hai, kabhi negative nahi?
- Kya `carry`, `v`, `lo`, `hi`, `mid` aur `ans` 64-bit hain?
- Kya `hi = max(a)` hai, ek value jo pakka chalti hai, aur `lo = 0`?
- Kya search yes par `ans = mid` save karke left jaata hai?
- Kya `mid = lo + (hi - lo) / 2` hai, taaki wo kabhi overflow na ho?

**Input size.** `2 · 10^5` tak numbers, isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class. Output 1 number hai.

**Brute force ke saath test karo.** `n ≤ 8` aur 20 tak ke wazan ke saath ek stress loop, "0 se har `x` try karo" se compare karke, dono galat mod jaldi pakad leta hai: average tab fail hota hai jaise hi bora 1 bhaari ho, aur darwaze se walk tab fail hoti hai jaise hi darwaze ke paas bhaari bora ho aur uske peeche halke bore.

[[code-tabs]]

5 programs ek jaise hain: wazan padho, `lo = 0` aur `hi = max(a)` rakho, aur carry check ke saath first-true loop chalao. JavaScript seedhe numbers use karta hai: har carry zyada se zyada `2 · 10^14` hai, `2^53` se bahut neeche, isliye numbers exact rehte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalayein aur binary search ke 3 checks dekhein, peeche ki deewar se bore dar bore.

[[visual:grain-sacks-dry-run]]

Search 4 jaanchta hai (no: bora 1 5 par khatam hota), phir 7 (yes), phir 5 (yes), aur 5 print karta hai.

**Time complexity:** O(n · log(max a)). Search range me zyada se zyada `10^9 + 1` values hain, isliye wo zyada se zyada 31 checks karta hai, aur har check `n` boron par ek walk hai. `n = 2 · 10^5` ke liye ye lagbhag `6 · 10^6` steps hain.

**Space complexity:** Wazan ke liye O(n). Check ko khud sirf carry chahiye.

Dilchasp observations:

- **Jab koi cheez sirf ek taraf chal sakti hai, us sire se chalo jo sirf de sakta hai.** Uska faisla majboori hai, phir agle ka faisla majboori hai, aur aise hi.
- **Check utna kam se kam gehun deta hai jitna dena majboori hai.** Isi se check ka "no" ek asli "namumkin" banta hai: agar kam se kam majboori wala gehun bhi bore 1 ke liye zyada hai, to kuch nahi chalta.
- **Aage ke boron ka group sirf gehun pa sakta hai.** Isse har `i` ke liye lower bound `ceil(P[i] / i)` milta hai, aur in bounds me sabse bada answer hai.
- **"Minimise the maximum" first true ka asli ghar hai.** Chhota `x` fail hota hai, bada `x` chalta hai, aur hume boundary chahiye.

Humne kaise test kiya:

- Brute force, prefix-average formula, jise chhoti lines par "har `x` try karo" se cross-check kiya, ne har chhota test jaancha.
- Bhaari bora 1 aur uske peeche lagbhag khaali bore barabar average wale answer ko pakadte hain.
- Aage bhaari bore aur peeche halke galat direction wali walk ko pakadte hain.
- Peeche `10^9` ke 5 bore, 5 khaali boron ke peeche, carry ko `2^31 - 1` ke paar le jaate hain aur `int` carry ko pakadte hain.
- Saare khaali bore (answer 0), 1 bora, 2 bore, aur saare bore `10^9` par (answer `10^9`) range ke sire jaanchte hain.
- `10^9` ke paas ke wazan wale 7 · 10^4 tak bore "har `x` try karo" program ko ghanton chalate hain, isliye use TLE milta hai.

Aam galtiyan:

- Saare boron ka average, upar round karke, print karna, jo ye bhool jaata hai ki gehun sirf aage jaata hai.
- Check ko darwaze se chalana, jo gehun ko galat taraf le jaata hai.
- Carry ya sums ko 32-bit `int` me rakhna.
- `hi` ko `max(a)` se chhota rakhna, jaise average par, jisse search ko shayad kabhi true value na mile.
- Average ko neeche round karna: `0 0 7` ko 3 chahiye, 2 nahi.

Is chapter ki related problems: `raise-lowest-wall` (budget ke saath "maximise the minimum", ek last true), `chapter-split-for-k-readers` (sabse bada block minimise karo, greedy check ke saath ek aur first true), aur `sweet-boxes-split-k-times` (splits gin kar sabse bada box minimise karo).

Interview follow-ups:

- **Agar gehun dono taraf ja sakta?** Tab koi bhi failaav mumkin hai, aur answer `ceil(total / n)` hai.
- **Agar ek move bore `i` se bore `i - 1` tak gehun sirf tab le ja sake jab bora `i` bhaari ho?** Halke bore se 1 kilo le jaana waise bhi maximum ki madad nahi karta, isliye answer wahi hai.
- **Agar har move 1 rupaye ka ho aur Shamim ke paas `B` moves ka budget ho?** Tab check ko moves bhi ginne honge: bore `i` se bore `i - 1` tak carry ka har kilo 1 move hai, to carries jodo aur `B` se compare karo. Check `x` me phir bhi monotone hai.
- **Agar boron ki aakhri line bhi print karni ho?** `x = answer` ke saath check ek baar aur chalao aur likho ki har bora kitne par khatam hota hai: boron 2 se `n` ke liye `min(v, x)`, aur bore 1 ke liye `a[1] + carry`.
- **Kya O(n) mil sakta hai?** Haan: answer `max over i of ceil(P[i] / i)` hai. Ye saabit karna ki bound hamesha pahuncha jaata hai ek achhi exercise hai, aur upar wala check theek wahi proof hai.

**Revision card:** faisla "har bora ≤ `x`?"; peeche ki deewar se 64-bit carry ke saath check, `carry = max(0, a[i] + carry - x)`, yes jab `a[0] + carry ≤ x`; monotone kyunki wahi moves `x + 1` ke liye chalte hain; `0..max(a)` par first true; O(n · log(max a)).

**Jab koi cheez sirf ek taraf beh sakti hai, target fix karo, us sire se shuru karo jo sirf de sakta hai, aur har majboori wale kadam ko agla kadam tay karne do.**
