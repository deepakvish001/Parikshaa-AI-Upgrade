## Samasya

**`n` codes diye hain, har ek theek `L` symbols lamba. Wo jode `i < j` gino jinke codes theek 1 jagah alag hain. Barabar codes 0 jagah alag hain aur nahi ginte.**

```
Input:
5 3
KA1
KA7
KB7
MA7
KA1

Output:
4
```

`KA7` pehle `KA1` se sirf jagah 3 par alag hai, aur doosre `KA1` se bhi waise hi: 2 jode. `KA7` aur `KB7` sirf jagah 2 par alag hain. `KA7` aur `MA7` sirf jagah 1 par alag hain. `KA1` ki 2 copies barabar hain, to wo humara chaha joda nahi. Baaki har joda, jaise `KA1` aur `KB7`, 2 jagah alag hai. Jawab 4 hai.

## Samasya samjho

Turant code par mat koodo. Pehle "theek 1 jagah alag" ke baare me pakka karte hain.

Same length `L` ke 2 codes `x` aur `y` **jagah dar jagah** compare hote hain: jagah 1 jagah 1 se, jagah 2 jagah 2 se, aur aise hi. Wo jagahen gino jahan symbols alag hain. Humein wo jode chahiye jahan ye ginti **theek 1** ho. 0 nahi (barabar codes), 2 ya zyada nahi.

Isse kuch baatein nikalti hain:

- **Code ke andar kram maayne rakhta hai.** `MH12` aur `MH21` ke symbols same hain, par jagah 3 aur 4 dono alag hain, to wo 2 jagah door hain.
- **Barabar codes list me hain, aur wo 1-off jode nahi.** Par wo phir bhi maayne rakhte hain: agar `KA1` do baar hai aur `KA7` ek baar, to `KA7` **har** copy ke saath 1-off joda banata hai. Jode list ki jagahon `i < j` ke hain, alag codes ke nahi.
- **1-off hona "transitive" nahi hai.** `AAA` aur `AAB` 1-off hain, `AAB` aur `ABB` 1-off hain, par `AAA` aur `ABB` 2 jagah door hain. To hum codes ko bas parivaaron me baant kar har parivaar ke andar jode nahi gin sakte; humein kuch zyada sambhal kar chahiye.

Hal ka dhaancha, hal jaanne se pehle:

```
read codes -> for every pair i < j: count differing places -> if exactly 1, count it -> print
```

### Input ke baare me sawaal

- Kitne codes? **10^5 tak.**
- Kitne lambe? **10 jagah tak,** aur `n · L ≤ 5 · 10^5`, to 10 jagahon ke saath zyada se zyada 5 · 10^4 codes hain.
- Kaunse symbols? **Unme se 36:** `A` se `Z` aur `0` se `9`.
- Kya codes dohra sakte hain? **Haan,** aur tests ise bahut use karte hain.
- Kya saare codes ki length same hai? **Haan, theek `L`.** To ek code ki jagah `q` hamesha doosre ki jagah `q` ke saamne hoti hai; koi khiskaav nahi, koi padding nahi aur ye sawaal nahi ki code kahan shuru hota hai.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? `L = 1` ke saath koi bhi 2 alag codes theek 1 jagah alag hain. 36 symbols par faile 10^5 codes ke saath ye lagbhag `C(10^5, 2) · 35 / 36` hai, karib **4.9 · 10^9**. Ye `2^31 - 1` se aage hai, to ginti ko 64 bits chahiye.
- Kya ye 0 ho sakta hai? **Haan,** jaise jab saare codes barabar hon, ya jab har joda kam se kam 2 jagah alag ho.

> **Note:** "Theek 1" wali problems aksar ek aasaan "kam se kam 1" ya "zyada se zyada 1" wali problem chhupaati hain, saath me ek sudhaar. Yahan "shayad 1 jagah chhodkar har jagah milna" ginna aasaan hai, aur sudhaar wo jode hain jo har jagah milte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `KA1 KA7 KB7 MA7 KA1` (L = 3) → 4.

**Kyun ye example?** Isme 3 me se har jagah par 1-off jode hain, aur ek duplicate (`KA1` do baar). Ye dono dikhata hai ki duplicate joda nahi ginna chahiye aur har copy phir bhi doosre codes ke saath joda banati hai.

**Example 2:** `AB AB AB AC` (L = 2) → 3.

**Kyun ye example?** 3 barabar codes 3 barabar jode banaate hain, jo nahi ginne, aur `AC` unme se har ek ke saath 1-off joda banata hai. Ye us sudhaar ka sabse saaf test hai jo humein chahiye hoga.

**Example 3:** `DL01 DL10 DL11 UP01` (L = 4) → 2.

**Kyun ye example?** Isme aise codes hain jo paas **dikhte** hain par 2 jagah door hain: `DL01` aur `DL10` (jagah 3 aur 4), `DL01` aur `UP01` (jagah 1 aur 2). Sirf `DL11` 2 doosron se 1-off hai.

Chalo Example 1 par index 0 se shuru karte hain, seedha tareeka: har joda jagah dar jagah compare karo. `5 · 4 / 2 = 10` jode hain.

- `KA1`–`KA7`: sirf jagah 3 par alag. **1-off.**
- `KA1`–`KB7`: jagah 2 aur 3. 2 jagah.
- `KA1`–`MA7`: jagah 1 aur 3. 2 jagah.
- `KA1`–`KA1`: koi jagah nahi. 0 jagah.
- `KA7`–`KB7`: jagah 2. **1-off.**
- `KA7`–`MA7`: jagah 1. **1-off.**
- `KA7`–`KA1`: jagah 3. **1-off.**
- `KB7`–`MA7`: jagah 1 aur 2. 2 jagah.
- `KB7`–`KA1`: jagah 2 aur 3. 2 jagah.
- `MA7`–`KA1`: jagah 1 aur 3. 2 jagah.

4 jode, jaisa expected tha.

Observations:

- **1 joda compare karna zyada se zyada `L` kadam hai,** par lagbhag `n^2 / 2` jode hain.
- **1-off jode ki 1 khaas jagah hai:** jahan wo alag hain. Baaki har jagah wo barabar hain.
- **Agar hum us khaas jagah ko dhak dein, to 2 codes same dikhenge.** Jagah 3 dhakne par `KA1` aur `KA7` dono `KA*` hain.
- **Ek tay jagah `p` ke liye, "`p` dhakne ke baad barabar" exact-match ka sawaal hai,** aur exact matches map acche se ginta hai.

### Brute force

```
ans = 0
for i = 1 to n:
    for j = i + 1 to n:
        diff = number of places q with c[i][q] != c[j][q]
        if diff == 1: ans = ans + 1
print ans
```

Ye saaf taur par sahi hai: ye statement hi hai, 2 loops aur ek ginti ke roop me.

Kitna slow hai? `n · (n - 1) / 2` jode hain. `n = 10^5` ke liye ye lagbhag **5 · 10^9** jode hain, aur har ek kam se kam 1 comparison leta hai, `L` tak. Agar hum joda doosra farak dikhte hi rok bhi dein, to is loop ka C++ version hamare 10^5-code tests par 7 second se zyada leta hai, limit ka 7 guna se zyada. Chhote tests par ye checker hai, hamara `brute.py`.

> **Note:** Jab jode "lagbhag barabar" hon, to "lagbhag barabar" ko "kisi badlaav ke baad bilkul barabar" ki tarah kehne ki koshish karo, aur wo kuch badlaav list karo. Tab har code kuch **keys** banata hai, aur 2 codes theek tab paas hain jab wo ek key share karein. Share ki hui keys ginna map ka kaam hai, aur ye kabhi jodon ko ek-ek karke nahi dekhta.

### Optimal

Chalo 1 jagah ko star se dhakte hain. Code `c` aur jagah `p` ke liye, `cover(c, p)` maano `c` jisme jagah `p` ki jagah `*` hai. Jaise `cover(KA1, 3) = KA*` aur `cover(KA1, 1) = *A1`.

Ab codes ke ek jode `x`, `y` ko dekho aur poochho: kitni jagahon `p` ke liye `cover(x, p) = cover(y, p)` hai?

- Agar `x` aur `y` **theek 1** jagah `d` par alag hain: `d` dhakne se akela farak chhup jaata hai, to `cover(x, d) = cover(y, d)`. Koi aur jagah dhakne se `d` dikhta rehta hai, to wo alag hi rehte hain. **Theek 1 jagah `p` unhe milaati hai.**
- Agar `x` aur `y` **2 ya zyada** jagah alag hain: 1 jagah dhakne se kam se kam 1 farak dikhta rehta hai. **Koi jagah unhe nahi milaati.**
- Agar `x` aur `y` **barabar** hain: koi bhi jagah dhakne se wo barabar rehte hain. **Saari `L` jagahen unhe milaati hain.**

To agar hum har jagah `p` ke liye wo jode ginein jo `p` dhakne ke baad milte hain, aur saari `p` par jodein, to milta hai:

```
total = (number of 1-off pairs) · 1 + (number of equal pairs) · L
```

Badalkar:

```
answer = total - L · (number of equal pairs)
```

Dono hisse "barabar keys wale jode gino" hain. Ek tay `p` ke liye, har code ka `cover(c, p)` key se ginti wale map me daalo; `g` baar dikhi key `g · (g - 1) / 2` jode deti hai. Ye `L` me se har jagah ke liye karo. Phir barabar jode ginne ke liye khud codes ke saath ek baar aur karo.

Chalo ise Example 1, `KA1 KA7 KB7 MA7 KA1`, `L = 3`, par chalaate hain.

**Jagah 1 dhako:** `*A1 *A7 *B7 *A7 *A1`. Ginti: `*A1` 2, `*A7` 2, `*B7` 1. Jode: 1 + 1 = **2**.

**Jagah 2 dhako:** `K*1 K*7 K*7 M*7 K*1`. Ginti: `K*1` 2, `K*7` 2, `M*7` 1. Jode: 1 + 1 = **2**.

**Jagah 3 dhako:** `KA* KA* KB* MA* KA*`. Ginti: `KA*` 3, `KB*` 1, `MA*` 1. Jode: 3 = **3**.

`total = 2 + 2 + 3 = 7`.

**Barabar codes:** `KA1` 2, `KA7` 1, `KB7` 1, `MA7` 1. Barabar jode: **1**.

`answer = 7 - 3 · 1 = 4`. Ye haath ki ginti se mel khaata hai.

Chalo dekhte hain 7 kahan se aaya, joda dar joda, taaki formula par bharosa ho. 4 asli 1-off jode har ek theek 1 jagah par mile: `KA7`–`MA7` jagah 1 par, `KA7`–`KB7` jagah 2 par, aur 2 jode `KA7`–`KA1` jagah 3 par. Ye 7 me se 4 hain. Baaki 3 milaan joda `KA1`–`KA1` hai, jo saari 3 jagahon par mila: `*A1` me, `K*1` me aur `KA*` me. 4 + 3 = 7. `L · 1 = 3` ghataana theek unhe hataata hai.

Example 2, `AB AB AB AC`, `L = 2`:

- Jagah 1 dhako: `*B *B *B *C`: `*B` 3 → 3 jode.
- Jagah 2 dhako: `A* A* A* A*`: 4 → 6 jode.
- `total = 9`. Barabar codes: `AB` 3 → 3 jode. `answer = 9 - 2 · 3 = 3`.

`AB` copies ke 3 jode har ek do baar gine gaye (har jagah ek baar), 9 me se 6. Baaki 3 asli 1-off jode `AB`–`AC` hain.

Example 3, `DL01 DL10 DL11 UP01`, `L = 4`, me koi duplicate nahi, to sudhaar 0 hai aur akele covers ko 2 dena chahiye:

- Jagah 1 dhako: `*L01 *L10 *L11 *P01`: sab alag, 0 jode.
- Jagah 2 dhako: `D*01 D*10 D*11 U*01`: sab alag, 0 jode.
- Jagah 3 dhako: `DL*1 DL*0 DL*1 UP*1`: `DL*1` do baar (`DL01` aur `DL11` se), 1 joda.
- Jagah 4 dhako: `DL0* DL1* DL1* UP0*`: `DL1*` do baar (`DL10` aur `DL11` se), 1 joda.

`total = 2`, koi barabar code nahi, jawab 2. Dekho ki `DL01` aur `UP01` kabhi nahi milte: wo jagah 1 aur 2 par alag hain, aur har cover unme se ek ko dikhta chhodta hai.

**Ye sahi kyun hai?** Upar ke 3 cases se, har 1-off joda `total` me theek 1 jodta hai, har barabar joda theek `L`, aur baaki har joda 0. To `total - L · (equal pairs)` theek 1-off jodon ki ginti hai.

Ab lalchaane wale galat mod.

Pehla hai `total` par ruk jaana. Ye pyaara, chhota program hai: har jagah ke liye use dhako, milte jode gino, jodo. Example 3 par koi duplicate nahi aur ye 2 print karta hai, sahi jawab. Example 1 par ye 7 print karta hai. **Par ye galat jawab deta hai!** Barabar codes har cover ke neeche milte hain. Seekh: jab kuch key ke zariye gino, to poochho ki kaunse jode **1 se zyada** keys share karte hain. Wo ek se zyada baar gine jaate hain.

Doosra galat mod hai duplicates ko dekh kar unhe **ek baar** ghataana: `total - (equal pairs)`. Ye natural fix lagta hai, "barabar jode hatao". Example 2 par ye `9 - 3 = 6` deta hai. Barabar jode ek baar nahi gine gaye the; wo `L` baar gine gaye, har dhaki jagah par ek baar. Fix ko saari `L` copies hataani chahiye. Ise pakadne wala jaldi ka check: sirf barabar codes wali list, jaise `AB AB AB AB`. Jawab 0 hona chahiye, aur `total` `L · 6` hai.

Teesra galat mod type hai. `L = 1` ke liye har alag codes ka joda ginta hai, 10^5 codes ke liye lagbhag 4.9 · 10^9. `int` total ghoomkar wrap hota hai. Line `k * (k - 1) / 2` bhi `int` me overflow hoti hai jab `k` 10^5 ke paas ho, kyunki bhaag se pehle `k * (k - 1)` lagbhag 10^10 hai. Java me `(long) k * (k - 1) / 2` likho, cast pehle factor par, jo S4 ki 10 aam galtiyon ka `(long) a * b` placement wala item hai.

Ek aur lalchaane wala idea hai, aur dekhna faaydemand hai ki wo kyun fail hota hai. "Jo codes 1 door hain unhe ek group me daalo, phir har group ke andar jode gino." Dikkat ye hai ki 1 door hona chain nahi banta: `AAA`–`AAB` aur `AAB`–`ABB` 1-off hain, to grouping saare 3 ko saath daal degi, aur phir `AAA`–`ABB` bhi ginegi, jo 2 jagah door hai. Dhaki keys isse bachti hain kyunki har key **sirf 1 jagah ke liye** apna group hai: `AA*` me `AAA` aur `AAB` hain, `A*B` me `AAB` aur `ABB`, aur kisi key me `AAA` aur `ABB` dono nahi. Ek code ek saath `L` groups me hota hai, har dhaki jagah ka ek, aur jode sirf group ke andar gine jaate hain.

Chautha galat mod slow wala hai, jodon ka loop. Ye sahi aur chhota hai, aur bade tests par 7 second se zyada chalta hai.

**Har key ka kharcha kya hai?** `cover(c, p)` banana `L` symbols copy karta hai, aur hum ye `L` jagahon aur `n` codes ke liye karte hain: `n · L^2` symbol copies, zyada se zyada `5 · 10^5 · 10 = 5 · 10^6`. Phir har key map me jaati hai: hash map ke saath har key par expected `O(L)`, tree map ke saath `O(L log n)`. Dono tarah ye kuch million kadam hain, brute force ke 5 · 10^9 se bahut neeche.

C++ me keys sasti banane ka ek saaf tareeka hai: har code ko ek number me badlo. 36 symbols aur `*` ke saath code ko base 37 me likho: `KA1` ban jaata hai `K · 37^2 + A · 37 + 1`, jahan `A = 0, ..., Z = 25, 0 = 26, ..., 9 = 35` aur `* = 36`. 10 jagah ka code `37^10` se neeche hai, lagbhag 4.8 · 10^15, jo `long long` me aata hai. Phir har jagah `p` `n` numbers ki list deti hai, aur list ko **sort** karna barabar keys ko bagal-bagal rakhta hai: `g` barabar numbers ki lambi line `g · (g - 1) / 2` jode deti hai. Bilkul hashing nahi, to test ke liye attack karne ko kuch nahi, aur `long long` numbers sort karna bahut tez hai. Hamara C++ reference yahi karta hai; C reference dhaki strings ko seedha sort karta hai.

Base-37 number surakshit key kyun hai, jisme 2 alag dhake codes ek number share na karein? Kyunki ye bas base 37 me digits ki tarah likha code hai, aur har digit 0 aur 36 ke beech hai. Same base aur same ginti ke digits me likhe 2 numbers tabhi barabar hain jab har digit barabar ho, bilkul 2 decimal numbers ki tarah. To ye aisa hash nahi jo takra sake; ye usi string ki alag spelling hai. Isiliye humein 36 nahi, 37 digit values chahiye: `*` aisa digit hona chahiye jo koi asli symbol use na kare, warna `KA*` kisi asli code se takra sakta hai.

**C++: base-37 keys aur sorting.**

```cpp
long long total = 0;
vector<long long> keys(n);
for (int p = 0; p < L; p++) {
    for (int i = 0; i < n; i++) {
        long long k = 0;
        for (int q = 0; q < L; q++) k = k * 37 + (q == p ? 36 : sym(codes[i][q]));
        keys[i] = k;
    }
    total += equalPairs(keys);
}
for (int i = 0; i < n; i++) {
    long long k = 0;
    for (int q = 0; q < L; q++) k = k * 37 + sym(codes[i][q]);
    keys[i] = k;
}
long long ans = total - (long long)L * equalPairs(keys);
cout << ans << "\n";
```

Yahan `sym` `A..Z` ko 0..25 aur `0..9` ko 26..35 par le jaata hai, aur `equalPairs` list sort karke `g` barabar values ki har lambi line ke liye `g · (g - 1) / 2` jodta hai. Cast `(long long)L * ...` yahan sahi hone ke liye zaroori nahi, kyunki `equalPairs` pehle se `long long` lautaata hai, par ye surakshit aadat hai.

**Java: dhaki strings ek `HashMap<String, Integer>` me.**

```java
long total = 0;
for (int p = 0; p < L; p++) {
    HashMap<String, Integer> cnt = new HashMap<>();
    for (String c : codes) {
        char[] k = c.toCharArray();
        k[p] = '*';
        cnt.merge(new String(k), 1, Integer::sum);
    }
    for (int k : cnt.values()) total += (long) k * (k - 1) / 2;
}
HashMap<String, Integer> same = new HashMap<>();
for (String c : codes) same.merge(c, 1, Integer::sum);
long eqpairs = 0;
for (int k : same.values()) eqpairs += (long) k * (k - 1) / 2;
System.out.println(total - (long) L * eqpairs);
```

`String.hashCode` ek tay formula hai, to test same hash wale kai codes chun sakta hai. Java ka `HashMap` ise sambhaal leta hai: jab ek bucket lamba hota hai, wo `compareTo` se ordered chhote tree me badal jaata hai, jo `String` ke paas hai, to lookups `O(log n)` rehte hain. Har ginti `k` `int` me aati hai, par `k * (k - 1)` hamesha nahi, isiliye pehle factor par `(long)` cast.

## Code likho

Agar dhakne ka idea aur sudhaar saaf hain, to code 2 loops hai. Pehle sanity checks:

- Kya har key theek 1 jagah dhakti hai, aur kya tum saari `L` jagahon ke liye keys banaate ho?
- Kya `g` baar dikhi key ke jode `g · (g - 1) / 2` gine jaate hain, 64 bits me?
- Kya barabar codes `L` baar ghataaye jaate hain, ek baar nahi?
- Kya map ya sorting chune hue codes ke khilaaf surakshit hai?
- `L = 1` ke saath, kya program "alag codes ke jode" print karta hai? (Jagah 1 dhako: saari keys `*` hain, total `C(n, 2)`; barabar jode ek baar ghataao, kyunki `L = 1`.)

[[code-tabs]]

Python, Java aur JavaScript dhaki strings ko hash map me ginte hain. C++ har dhake code ko base-37 number me badalta hai aur sort karta hai; C dhaki strings ko `qsort` aur `memcmp` se sort karta hai. Sab aakhir me barabar codes ke jodon ka `L` guna ghataate hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur 3 covers aur sudhaar dekhte hain.

[[visual:plate-dry-run]]

Jagah 1 dhakna 2 milte jode deta hai, jagah 2 2, jagah 3 3. Total 7 me barabar `KA1` codes ka joda 3 baar hai; `3 · 1` ghataane se 4 bachta hai.

**Time complexity:** keys banaane ke liye `O(n · L^2)`, saath me `O(n · L)` map operations (hashing ke saath har ek expected `O(1)`, ya sorting ke saath har jagah `O(L log n)`). `n · L = 5 · 10^5` aur `L = 10` ke liye ye lagbhag 5 · 10^6 symbol kadam hain, brute force ke 5 · 10^9 jode checks ke saamne.

**Space complexity:** ek baar me 1 jagah ki keys ke liye `O(n · L)`.

Sabse bade jawab par ek jaldi sanity check: `L = 1` aur 36 symbols par faile 10^5 codes ke saath har symbol lagbhag 2,778 baar aata hai. Saare jode: `C(100000, 2) = 4999950000`. Barabar codes ke jode: lagbhag `36 · C(2778, 2)`, karib 1.4 · 10^8. Jawab farak hai, lagbhag 4.86 · 10^9, `2^31 - 1` ke do guna se zyada. Isiliye 32-bit Java hal us test par fail hota hai.

Dilchasp observations:

- **"Theek 1 farak" = "1 jagah dhakne ke baad barabar", minus poore barabar jode.** Dhaki keys paas hone ke sawaal ko exact matches me badal deti hain.
- **Har joda utni baar ginta hai jitni keys wo share karta hai.** Likho ki har kism ka joda kitni keys share karta hai (1-off: 1, barabar: `L`, door: 0) aur sudhaar nikal aata hai.
- **Duplicates hi poori mushkil hain.** Unke bina covers ka jod hi jawab hai.
- **Codes numbers ban sakte hain.** `*` ko 37wa symbol maankar base 37 string keys ko `long long` keys banata hai, jo tez sort hoti hain aur hash-attack nahi ho sakti.
- **Overflow `k * (k - 1)` ke andar chhupta hai,** sirf total me nahi.

Is problem ke tests banaane par ek note. Random codes lagbhag kabhi 1 door nahi hote: 36 symbols aur `L = 5` ke saath, 2 random codes kisi di hui jagah par 1/36 chance se milte hain, to 1-off hona bahut kam hai, aur random test ka jawab 0 ke paas hoga jo galat program bhi print kar sakta hai. Isliye hamare generator me ek "near" mode hai: wo kuch base codes chunta hai aur har code ko ek base bana deta hai jisme 0, 1 ya 2 jagahen badli hon. Isse kai 1-off jode, kai 2-off jode aur kuch barabar codes milte hain, wahi mel jahan saare galat mod dikhte hain. "dups" mode upar se exact copies jodta hai, aur "twins" mode sirf 2 symbols use karta hai, to codes apne aap paas hote hain. Sirf `L = 1` wale tests saade random codes par chalte hain, kyunki wahan alag codes ka har joda ginta hai.

Humne kaise test kiya:

- Brute force, har joda compare karke, har chhota test check karta hai.
- Duplicates wale samples aur edge tests "koi ghataav nahi" aur "ek baar ghataao" wale khayal pakadte hain.
- 4 barabar codes wala edge test 0 print karna chahiye.
- Chain `AAA AAB ABB` check karti hai ki paas hone ko transitive nahi maana gaya.
- `L = 1` aur 10^5 codes wale tests lagbhag 4.9 · 10^9 dete hain aur 32-bit totals pakadte hain.
- 10^5 codes wale tests jodon ke loop ko 7 second se zyada chalaate hain, uski limit ka 7 guna se zyada.

Aam galtiyan:

- Dhake milaan jodna aur barabar codes bhoolna (S4 hashing patterns chapter ka key-signature pattern, double count ke saath).
- Barabar jode `L` baar ki jagah ek baar ghataana.
- "1-off" ko transitive maanna aur "milte-julte" codes ke groups ke andar jode ginna.
- `int` total, ya `int` me nikla `k * (k - 1) / 2`: S4 ki 10 aam galtiyon ke overflow aur `(long) a * b` placement items.
- Default hash wala `unordered_map<string, int>` jahan test strings chun sakta hai: hashing pitfalls chapter ka anti-hash item.

Is ladder ke related problems: `letter-block-swaps` (word ka signature, barabari ke liye compare), `same-slope-saplings` (barabar keys wale jode, har item ki 1 key), aur `fair-turns-stretches` (barabar prefix balance ke jode).

Interview follow-ups:

- **Agar 2 codes zyada se zyada 2 jagah alag ho sakein?** 2 jagah dhakne se har code ki `C(L, 2)` keys banti hain. Doori 1 wale jode unme se `L - 1` share karte hain, barabar jode saari `C(L, 2)`, aur doori 2 wale jode theek 1. Milaan gino aur har kism ke liye hal karo, wahi inclusion-exclusion idea zyada cases ke saath.
- **Agar codes ki length alag ho aur 1-off joda "1 symbol joda gaya" bhi ho sake?** Tab keys "code jisme se 1 symbol hataaya gaya" hain, aur 2 codes 1 insertion door hain jab chhota lambe ke kisi deletion ke barabar ho. Ye classic spelling-suggestion trick hai.
- **Agar jode list karne hon, ginne nahi?** Har jagah ke liye codes ko key se group karo; group ke andar alag codes ka har joda 1-off joda hai. Output khud lagbhag 5 · 10^9 lines ka ho sakta hai, to practice me tum sirf groups print karoge.
- **Agar camera 2 padosi symbols swap bhi kar sake, to `MH12` aur `MH21` ginne chahiye?** Har code ke liye har padosi jode ko swap karke bani keys jodo, aur un codes ka dhyaan rakhkar share ki keys gino jo khud apna swap hain (jaise `MH11`). Tareeka wahi hai: chhote badlaav list karo, har ek ki key banao.
- **Agar `L` 1,000 ho aur `n` chhota?** Length `L` ki `n · L` keys banaana `n · L^2` kharcha hai. Code ka rolling hash use karo, aur 1 symbol ka hissa badalkar har dhaka hash `O(1)` me pao, jisse `O(n · L)` milta hai.

**Revision card:** har jagah `p` ke liye key = code jisme `p` par `*`; har `p` ke liye barabar keys par `g · (g - 1) / 2` jodo; barabar codes saari `L` jagahon par milte hain, to `L · (equal pairs)` ghataao; 64-bit, aur `k * (k - 1)` se pehle cast.

**Lagbhag barabar jode ginne ke liye, har item ki kuch keys banao taaki "lagbhag barabar" ban jaaye "ek key share karna", phir har kism ke jode ko uski share ki keys se gino aur jo zyada gina gaya use ghataao.**
