## Samasya

**`t` dinon me se har din ke liye, codes `a[1..n]` diye hain, 2 numbers print karo: seal 1, saare `n(n + 1) / 2` stretches ke checksums `a[l] ^ ... ^ a[r]` ka XOR, aur seal 2, saare pairs `i < j` par `a[i] ^ a[j]` ka XOR.**

```
Input:
2
5
3 5 6 1 4
4
7 2 9 4

Output:
1 0
0 8
```

Din 1 par seal 1 `3 ^ 6 ^ 4 = 1` hai aur seal 2 0. Din 2 par seal 1 0 hai aur seal 2 `7 ^ 2 ^ 9 ^ 4 = 8`. Sirf yahi codes kyun bachte hain, yahi poori problem hai.

## Samasya samjho

Turant code par mat koodo. Dono seals bahut saare numbers ke XOR hain, aur wo bahut hain: `2 · 10^5` tiffins wale din me lagbhag `2 · 10^10` stretches hain. To sabse pehle dekhte hain ki ek bada XOR asal me karta kya hai.

- **Stretch** jagahen `l` se `r` tak hai jahan `1 ≤ l ≤ r ≤ n`. Length 1 ke `n` stretches hain, length 2 ke `n - 1`, aur aise hi, kul `n + (n - 1) + ... + 1 = n(n + 1) / 2`.
- **Stretch ka checksum** uske codes ka XOR hai.
- **Seal 1** in saare checksums ko XOR karti hai.
- **Seal 2** jagahon ke har pair `i < j` ke liye `a[i] ^ a[j]` XOR karti hai. `n(n - 1) / 2` pairs hain.

Ye raha Sample 3 poora, codes `1 2 4` ke saath `n = 3`:

| stretch | codes | checksum |
|---|---|---|
| 1..1 | 1 | 1 |
| 2..2 | 2 | 2 |
| 3..3 | 4 | 4 |
| 1..2 | 1, 2 | 3 |
| 2..3 | 2, 4 | 6 |
| 1..3 | 1, 2, 4 | 7 |

Seal 1 hai `1 ^ 2 ^ 4 ^ 3 ^ 6 ^ 7`. Step-ba-step: `1 ^ 2 = 3`, `3 ^ 4 = 7`, `7 ^ 3 = 4`, `4 ^ 6 = 2`, `2 ^ 7 = 5`. To seal 1 5 hai. Aur `5 = 1 ^ 4`: jagah 1 aur 3 ke codes. Code 2 gaayab ho gaya.

Pairs hain `(1, 2)`, `(1, 3)`, `(2, 3)`, values `1 ^ 2 = 3`, `1 ^ 4 = 5`, `2 ^ 4 = 6` ke saath. Seal 2 `3 ^ 5 ^ 6 = 0` hai. Har code gaayab ho gaya.

**XOR ki 2 baatein jo sab samjhaati hain:**

- **XOR ko order ya grouping ki parwaah nahi.** `x ^ (y ^ z) = (x ^ y) ^ z` aur `x ^ y = y ^ x`. To checksums ka bada XOR bas codes ka bada XOR hai, har code utni baar likha jitni baar wo aata hai.
- **Code ko khud se XOR karo to 0.** `x ^ x = 0`. To 2 copies cancel hoti hain, 3 copies 1 chhodti hain, 4 copies cancel hoti hain, aur aise hi. **Code theek tab bachta hai jab wo odd baar aaye.**

Sample 3 me code 2 4 stretches ke andar hai (2..2, 1..2, 2..3, 1..3), even ginti, to wo cancel hota hai. Codes 1 aur 4 har ek 3 stretches ke andar hain, odd ginti, to wo bachte hain.

> **Note:** Interview me pehle poochho "XOR stretches par hai ya subsets par?". Stretches lagaataar hote hain; subsets jagahon ka koi bhi chunaav. Gintiyan bilkul alag hain, aur jawab bhi.

Hal ka dhaancha, hal jaane se pehle:

```
read t days -> for each day: for each place, count how often its code appears, keep it if the count is odd -> print 2 seals
```

### Input ke sawaal

- Kitne din? **1 se 10^4 tak,** aur saare dinon par tiffins ka total zyada se zyada `2 · 10^5`.
- Ek din me kitne tiffins? **1 se 2 · 10^5 tak.** 1 tiffin allowed hai.
- Code kitna bada? **0 se `2^30 - 1` tak.** Codes repeat ho sakte hain.
- Jagahen 0 se gini jaati hain ya 1 se? **1 se.** Neeche ka ginti formula isi par tika hai.
- Kya alag jagahon par barabar codes alag gine jaate hain? **Haan.** Har jagah apna tiffin hai. Do barabar codes jo dono bachte hain ek doosre ko cancel karte hain, to codes `5 5 5` wale din seal 1 `5 ^ 5 = 0` hai, jagah 1 aur 3 se.

### Output ke sawaal

- Kitni lines? **Har din ki 1,** 2 numbers ke saath.
- Seal kitni badi ho sakti hai? `2^30` se chhote numbers ka XOR bhi `2^30` se chhota hai, to **zyada se zyada `2^30 - 1`**, aur `int` use rakhta hai.
- Kya seal 0 ho sakti hai? **Haan,** aksar. 1 tiffin wale har din seal 2 0 hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch din haath se hal karte hain.

**Example 1:** Sample 1, din 1: `n = 5`, codes `3 5 6 1 4` → `1 0`.

**Kyun ye example?** `n` odd hai. 5 me se 3 codes seal 1 me bachte hain aur seal 2 me koi nahi, to ye 1 din me dono tarah ka cancel hona dikhata hai.

**Example 2:** Sample 1, din 2: `n = 4`, codes `7 2 9 4` → `0 8`.

**Kyun ye example?** `n` even hai, aur tasveer palat jaati hai: seal 1 0 hai aur har code seal 2 me bachta hai. Jo rule sirf odd `n` par chalta hai wo yahan fail hota hai.

**Example 3:** Sample 3: `n = 3`, codes `1 2 4` → `5 0`.

**Kyun ye example?** Ye itna chhota hai ki saare 6 stretches aur saare 3 pairs haath se list ho jaayen, jaisa humne oopar kiya, to koi bhi formula seedhi definition se check ho sakta hai.

**Example 4:** Sample 2: `n = 1`, code `13` → `13 0`.

**Kyun ye example?** Sabse chhota din. Akela stretch khud wahi tiffin hai, aur koi pair hai hi nahi, to seal 2 kuch-nahi ka XOR hai, jo 0 hai.

Ab Example 1 ke liye gino ki har jagah kitne stretches me hai. Stretch `l..r` jagah `i` ko tab rakhta hai jab `l ≤ i ≤ r`. Chalo jagah 1 se shuru karte hain:

- Jagah 1: `l` 1 hi hona chahiye, aur `r` 1, 2, 3, 4 ya 5 ho sakta hai. Ye `1 · 5 = 5` stretches hain.
- Jagah 2: `l` 1 ya 2 ho sakta hai, aur `r` 2 se 5 (4 choices). `2 · 4 = 8`.
- Jagah 3: `l` 1 se 3, `r` 3 se 5. `3 · 3 = 9`.
- Jagah 4: `4 · 2 = 8`.
- Jagah 5: `5 · 1 = 5`.

| jagah `i` | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| code | 3 | 5 | 6 | 1 | 4 |
| isse wale stretches | 5 | 8 | 9 | 8 | 5 |
| odd? | haan | nahi | haan | nahi | haan |

Bachne wale codes 3, 6 aur 4 hain, aur seal 1 `3 ^ 6 ^ 4 = 1` hai. Ye match karta hai.

Pairs ke liye: jagah `i` baaki `n - 1 = 4` jagahon me se har ek ke saath pair me hai, to har code 4 baar aata hai. 4 even hai, to har code cancel hota hai, aur seal 2 0 hai. Ye bhi match karta hai.

Observations:

- **Sirf har ginti ki parity maayne rakhti hai.** Hume checksums khud kabhi nahi chahiye, sirf ye ki har code kitni baar likha gaya.
- **Jagah `i` `i · (n - i + 1)` stretches me hai.** Left end ke `i` choices hain (`1..i`) aur right end ke `n - i + 1` (`i..n`), aur choices ka har pair 1 stretch hai.
- **Har code `n - 1` pairs me hai.** Uska saathi baaki koi bhi jagah hai.
- **Gintiyan symmetric hain.** Jagah `i` aur jagah `n + 1 - i` ki ginti ek hai, to table dono siron se ek jaisi padhi jaati hai.

**Pehle ek galat mod.** Code me arrays 0 se shuru hote hain, to haath likhta hai `for i in 0..n-1: if i * (n - i + 1) is odd: keep a[i]`. Example 1 par gintiyan ban jaati hain `0 · 6 = 0`, `1 · 5 = 5`, `2 · 4 = 8`, `3 · 3 = 9`, `4 · 2 = 8`: ye array positions 1 aur 3 ke codes rakhta hai, jo 5 aur 1 hain, aur `5 ^ 1 = 4` print karta hai. **Par ye galat jawab deta hai!** Seal 1 1 hai. Formula `i · (n - i + 1)` left ends `1..i` ginta hai, to use `i` 1-based jagah chahiye. 0-based index ke saath ginti `(i + 1) · (n - i)` hai. **Seekh: jab ginti ka formula "`l` aur `r` ke kitne choices" se aata hai, to likh lo ki wo kaunsi numbering maanta hai, aur ek baar badlo.**

**Ek doosra galat mod.** Example 1 ke baad koi yaad rakhta hai "seal 1 odd jagahon ke codes ka XOR hai" aur use hamesha use karta hai. Example 2 par ye `7 ^ 9 = 14` deta hai. **Par ye galat jawab deta hai!** Wahan seal 1 0 hai. `n = 4` ke saath gintiyan `1 · 4 = 4`, `2 · 3 = 6`, `3 · 2 = 6`, `4 · 1 = 4` hain, sab even. **Seekh: 1 example par dikha pattern ek andaaza hai. Nikaalo ki wo kab sach hai; yahan ye is par tika hai ki `n` odd hai ya nahi.**

**Ek teesra galat mod, ginti me hi.** "Jagah `i` tak `i` jagahen hain aur uske baad `n - i`, to wo `i · (n - i)` stretches me hai." Example 1 ke liye ye `4, 6, 6, 4, 0` deta hai, sab even, aur seal 1 0 hoti. **Par ye galat jawab deta hai!** Right end `r` khud `i` bhi ho sakta hai, to `n - i + 1` choices hain, `n - i` nahi. Ek jaldi wala check ise pakad leta hai: `n = 1` ke saath formula kehta hai ki akela tiffin `1 · 0 = 0` stretches me hai, jabki wo saaf taur par 1 me hai. **Seekh: har ginti formula ko sabse chhote case par test karo, jahan tum aankh se gin sako.**

### Brute force

Seedha tareeka definition follow karta hai. Har left end `l` ke liye right ki taraf XOR chalao, aur har checksum ko seal 1 me milaao. Seal 2 ke liye har pair XOR karo.

```
s1 = 0
for l = 1..n:
    cur = 0
    for r = l..n:
        cur = cur ^ a[r]      (cur is the checksum of l..r)
        s1 = s1 ^ cur
s2 = 0
for i < j: s2 = s2 ^ (a[i] ^ a[j])
```

Ye saaf taur par sahi hai: ye har stretch aur har pair par ek baar jaata hai. Har seal ke liye ise lagbhag `n² / 2` steps bhi chahiye. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` steps hain, aur C++ version hamare sabse bade test par 1 second ki limit ke saamne 15 seconds se zyada leta hai. Chhote dinon ke liye ye achha checker hai.

Barbaadi kahan hai? Har code seal 1 me ausatan lagbhag `n² / 6` baar likha jaata hai, aur un copies me se lagbhag sab ek doosre ko cancel kar deti hain. Hum arbon checksums sirf phenkne ke liye banaate hain. Copies seedha ginna unhe banane se bahut sasta hai.

### Optimal

**Seal 1.** Code `a[i]` `i · (n - i + 1)` baar aata hai. Wo seal 1 me theek tab rehta hai jab ye ginti odd ho. Guna theek tab odd hai jab dono factors odd hon, to hume chahiye:

- `i` odd, aur
- `n - i + 1` odd, yaani `n - i` even, yaani `n` aur `i` ki parity ek ho.

Milaakar: `i` odd aur `n` odd. To:

- **Agar `n` even hai, koi code nahi bachta, aur seal 1 0 hai.**
- **Agar `n` odd hai, seal 1 odd jagahon `1, 3, 5, ..., n` ke codes ka XOR hai.**

Check: Example 1 (`n = 5`, odd) jagah 1, 3, 5 rakhta hai. Example 2 (`n = 4`, even) 0 deta hai. Example 3 (`n = 3`) jagah 1 aur 3 rakhta hai: `1 ^ 4 = 5`. Example 4 (`n = 1`) jagah 1 rakhta hai: 13. Sab sahi.

**Seal 2.** Code `a[i]` pairs me `n - 1` baar aata hai, har saathi ke liye ek baar. To:

- **Agar `n - 1` odd hai (`n` even), har code bachta hai: seal 2 saare codes ka XOR hai.**
- **Agar `n` odd hai, har code cancel hota hai: seal 2 0 hai.**

Check: Example 1 (`n = 5`) 0 deta hai, Example 2 (`n = 4`) `7 ^ 2 ^ 9 ^ 4 = 8` deta hai, Example 3 0 deta hai, Example 4 0 deta hai. Sab sahi.

Chalo pakka karne ke liye Example 2 ko ek baar definition se jaanchte hain. 6 pairs dete hain `7 ^ 2 = 5`, `7 ^ 9 = 14`, `7 ^ 4 = 3`, `2 ^ 9 = 11`, `2 ^ 4 = 6` aur `9 ^ 4 = 13`. Unka XOR: `5 ^ 14 = 11`, `11 ^ 3 = 8`, `8 ^ 11 = 3`, `3 ^ 6 = 5`, `5 ^ 13 = 8`. Seal 2 8 hai. In 6 pairs me har code 3 baar likha hai, aur 3 copies 1 chhodti hain.

Code ko case split ki zaroorat bhi nahi. Wo ginti nikaal kar uski parity test kar sakta hai, jo idea jaisa hi padha jaata hai:

```
s1 = 0, allx = 0
for i = 1..n:
    cnt = i * (n - i + 1)
    if cnt is odd: s1 = s1 ^ a[i]
    allx = allx ^ a[i]
s2 = allx if n - 1 is odd else 0
```

**Seal 1 ko dekhne ka ek aur tareeka, prefix XOR se.** Maan lo `P[0] = 0` aur `P[i] = a[1] ^ ... ^ a[i]`. Tab `l..r` ka checksum `P[r] ^ P[l - 1]` hai, is chapter ke range XOR problems ki tarah. To seal 1 saare pairs `0 ≤ x < y ≤ n` par `P[x] ^ P[y]` ka XOR hai. Ye theek seal 2 hai, par `n + 1` numbers `P[0..n]` ke liye! Pair rule se har `P` `n` baar aata hai. Agar `n` even hai, sab cancel: seal 1 0 hai. Agar `n` odd hai, seal 1 `P[0] ^ P[1] ^ ... ^ P[n]` hai. Aur us XOR me `a[i]` `P[i], P[i + 1], ..., P[n]` ke andar hai, jo `n - i + 1` prefixes hain, odd theek tab jab `i` odd ho (odd `n` ke liye). Wahi jawab, alag raaste se pahuncha. Jab 2 raaste milte hain, to us jagah par bharosa kar sakte ho.

Example 3 par prefixes `P = 0, 1, 3, 7` hain. `n = 3` odd hai, to seal 1 `0 ^ 1 ^ 3 ^ 7 = 5` hai, wahi value jo humne 6 stretches ki table se paayi.

**Ek tasveer jo madad karti hai.** Gintiyon `i · (n - i + 1)` ko ek pahaadi ki tarah banao: dono siron par chhoti aur beech me sabse oonchi. `n = 5` ke liye pahaadi `5, 8, 9, 8, 5` hai. `n = 4` ke liye `4, 6, 6, 4`. Ab har ginti ko parity se rango. Jab `n` even hai, `i` aur `n - i + 1` ki parity hamesha alag hai (unka jod `n + 1` odd hai), to unme se ek even hai aur har ginti even: poori pahaadi grey. Jab `n` odd hai, `i` aur `n - i + 1` ki parity ek hai, aur odd jagahen ek-chhod-ek pattern me jal uthti hain.

> **Note:** Ginti `i · (n - i + 1)` `n = 2 · 10^5` par lagbhag `10^10` tak pahunch sakti hai, `int` ki lagbhag `2.1 · 10^9` ki limit se aage. `cnt` ke liye `long long` (C++) ya `long` (Java) use karo. C++ me signed `int` overflow undefined behaviour hai, to parity test kuch bhi kar sakta hai. (Java me `int` `2^32` modulo wrap hota hai, jo parity rakhta hai, par wrap hui value negative ho sakti hai, aur tab `cnt % 2` -1 hai, 1 nahi, to test `cnt % 2 == 1` chupchaap fail hota hai.) Guna se bach bhi sakte ho: `i % 2 == 1 && (n - i + 1) % 2 == 1` test karo.

**C++.**

```cpp
long long s1 = 0, allx = 0;
for (long long i = 1; i <= n; i++) {
    long long v;
    cin >> v;
    long long cnt = i * (n - i + 1);
    if (cnt % 2 == 1) s1 ^= v;
    allx ^= v;
}
long long s2 = ((n - 1) % 2 == 1) ? allx : 0;
```

`i` bhi `long long` hai, to `i * (n - i + 1)` 64 bits me nikalta hai. Agar `i` `int` hota, to 2 `int`s ka guna store hone se pehle overflow ho jaata.

**Java.**

```java
long s1 = 0, allx = 0;
for (long i = 1; i <= n; i++) {
    long v = in.nextLong();
    long cnt = i * (n - i + 1);
    if (cnt % 2 == 1) s1 ^= v;
    allx ^= v;
}
long s2 = ((n - 1) % 2 == 1) ? allx : 0;
```

Yahan `cnt % 2 == 1` safe hai kyunki `cnt` kabhi negative nahi. Jo value negative ho sakti hai uske liye Java ka `%` odd numbers par -1 deta hai, to aam taur par `(cnt & 1) == 1` zyada safe test hai.

**Ye sahi kyun hai?** XOR associative aur commutative hai, to seal 1 saare codes ki saari copies ke XOR ke barabar hai, kisi bhi order me. Ek hi code ki copies jodon me cancel hoti hain, to har code tab khud ko deta hai jab uski copies odd hon, aur even hon to kuch nahi. Copies ki ginti seal 1 ke liye `i · (n - i + 1)` aur seal 2 ke liye `n - 1` hai, jaisa oopar gina.

**Complexity ke dabbe.** Brute force O(n²) hai. Prefix XOR har checksum ko O(1) banata hai, par stretches phir bhi O(n²) hain. Kya hash map madad karega, jaise XOR `k` wale stretches ginne me? Wo stretches ginta hai; hume koi akela checksum chahiye hi nahi. Kyunki har code ko O(1) kaam chahiye, aur hume har code padhna hai, har din O(n) sabse achha mumkin hai.

## Code likho

Agar parity rule saaf hai, to code ek akela loop hai. Pehle sanity checks:

- Kya `i · (n - i + 1)` me jagah `i` 1-based hai?
- Kya `cnt` (ya guna) 64 bits me nikalta hai?
- Kya odd test tumhari language ke liye sahi hai (non-negative value par `% 2 == 1`, ya `& 1`)?
- Kya seal 2 saare codes ka XOR sirf tab hai jab `n` even ho?
- Kya `s1` aur `allx` har din ki shuruaat me reset hote hain?
- Kya output har din 2 numbers wali 1 line hai, 1 buffer me bana?

**Input size ke baare me.** Statement `2^30 - 1` tak ke `2 · 10^5` codes allow karta hai, jo lagbhag 2.2 MB input hota, test size cap se zyada. To sabse lambe tests chhote codes (1024 se neeche) use karte hain, aur `2^30` ke paas ke codes wale tests me tiffins kam hain. Program nahi badalta: wo dono tarah numbers hi padhta hai. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java `In` class.

**Ise brute force se jaancho.** 30 tak tiffins wale dinon ke liye double loop turant chalta hai. Random stress test 0-based ginti turant pakadta hai. "Hamesha odd jagahen" tabhi pakadta hai jab kuch dinon me `n` even ho, aur "seal 2 ke liye sabka XOR" tabhi jab kuch dinon me `n` odd ho, to pakka karo ki random sizes me dono hon. Isi liye hamare tests me aise din hain jo sab even hain aur aise jo sab odd.

[[code-tabs]]

C++ aur Java versions har code loop ke andar padhte hain aur array kabhi store nahi karte, kyunki code sirf ek baar chahiye. C version guna ki parity waise hi test karta hai. JavaScript me `i * (n - i + 1)` `2^53` se neeche rehta hai, to guna Number ki tarah exact hai, aur codes `2^30` se neeche hain, to 32-bit `^` bhi exact hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Har jagah ke liye hum uski ginti dekhte hain aur ye ki uska code seal 1 me rehta hai ya nahi; har din ke ant me dono seals.

[[visual:rack-seals-dry-run]]

Din 1 par gintiyan `5, 8, 9, 8, 5` hain, aur seal 1 `3, 3, 5, 5, 1` chalti hai. Har code 4 pairs me hai, to seal 2 0 hai. Din 2 par gintiyan `4, 6, 6, 4` hain, sab even, to seal 1 0 rehti hai, aur har code 3 pairs me hai, to seal 2 8 hai.

**Time complexity:** har din O(n), kul O(total n) = O(2 · 10^5). Brute force ko 1 bade din ke liye lagbhag `2 · 10^10` steps chahiye.

**Space complexity:** input ke alawa O(1), kyunki har code ek baar use hokar bhula diya jaata hai.

Dilchasp observations:

- **Contribution ginna.** Har checksum nikaalne ki jagah poochho "har code kitni baar andar hai?" Ye stretches par O(n²) jod ko O(n) bana deta hai, aur sums ke liye bhi chalta hai, ginti ko weight banaakar.
- **XOR ko sirf parity chahiye.** Jod ke liye hume pakki ginti `i · (n - i + 1)` chahiye hoti; XOR ke liye sirf ye ki wo odd hai ya nahi.
- **Even `n` seal 1 mita deta hai.** Kyunki `i + (n - i + 1) = n + 1` odd hai, ek factor hamesha even hai.
- **Seal 1 prefix XORs ki seal 2 hai.** Checksum `P[r] ^ P[l - 1]` stretches ko prefixes ke pairs me badal deta hai.
- **2 seals kabhi dono nonzero nahi hoti.** Even `n` ke liye seal 1 0 hai; odd `n` ke liye seal 2 0 hai.
- **Wahi tark bit-ba-bit bhi chalta hai.** Seal 1 ki bit `b` un stretches ki ginti ki parity hai jinke checksum me bit `b` set hai. Har bit ke liye unhe ginna bhi jawab deta, O(30 · n) me. Yahan har code ki ginti zyada aasaan hai, par har bit wala nazariya wahi hai jo tab bhi chalta hai jab sawaal XOR ki jagah jod ho.

Humne ise kaise test kiya:

- Brute force ne, har stretch aur har pair, har chhota test check kiya.
- Odd `n` aur even `n` wale din, alag tests me, dono "hamesha" rules pakadte hain.
- Har random din 0-based ginti pakadta hai, kyunki wo odd gintiyan doosri jagahon par khiska deti hai.
- 1 tiffin wale din bina pairs ke seal 2 = 0 check karte hain.
- Bit 29 wale aur `2^30 - 1` ke barabar codes range ka oopari hissa check karte hain.
- `2 · 10^5` tiffins wale din O(n²) loops pakadte hain.

Aam galtiyan:

- 1-based ginti me 0-based index.
- "Odd jagahen" ko har `n` ka rule maan lena.
- Har `n` ke liye seal 2 me saare codes ka XOR print karna.
- C++ me `i * (n - i + 1)` 32-bit `int` me nikaalna.
- Dinon ke beech seals reset karna bhoolna.

Is chapter ke related problems: `range-xor-of-readings` (doosre nazariye me use hua prefix XOR `P[r] ^ P[l - 1]`), `stretches-with-even-xor-bits` (stretches ko milaane ki jagah unke XOR ki parity se ginna) aur `xor-pair-sum-total` (phir pairs, par unke XORs ka jod, jahan har bit ki pakki gintiyan maayne rakhti hain).

Interview follow-ups:

- **Agar checksums ka XOR nahi, jod chahiye to?** Tab parity kaafi nahi. Har bit par kaam karo: bit `b` ke liye un stretches ko gino jinke checksum me bit `b` set hai, prefix XOR parities se, aur `count · 2^b` jodo.
- **Stretches nahi, saare subsets ke checksums ka XOR?** Har code `2^(n - 1)` subsets me hai, jo `n ≥ 2` ke liye even hai, to jawab 0 hai jab tak `n = 1` na ho.
- **Agar sirf theek length `k` ke stretches ginein to?** Jagah `i` aise `min(i, k, n - k + 1, n - i + 1)` stretches me hai; wo codes rakho jahan ye number odd ho.
- **Agar XOR stretches ke XORs ka nahi, sums ka ho to?** Tab codes khud cancel nahi hote, aur problem bahut mushkil ho jaati hai; har element ki ginti seedhe kaam nahi karti.
- **Agar 1 code badle aur seals phir poochhi jaayen to?** Odd `n` ke liye seal 1 odd jagahon par XOR hai, to odd jagah ka code badalne se seal 1 `old ^ new` se badalti hai, aur even jagah ka badlaav kuch nahi karta. Even `n` ke liye seal 2 bhi `old ^ new` se badalti hai. Har badlaav O(1).

**Revision card:** jagah `i` `i · (n - i + 1)` stretches aur `n - 1` pairs me hai; code XOR me tabhi rehta hai jab uski ginti odd ho; seal 1 = even `n` ke liye 0, odd `n` ke liye odd jagahon ka XOR; seal 2 = even `n` ke liye sabka XOR, odd `n` ke liye 0; O(n).

**Jab ek hi values ke bahut se combinations XOR karo, to combinations mat banao: gino ki har value kitni baar aati hai, aur odd ginti wali values rakho.**
