## Samasya

**Boriyan `w[1..n]` baari-baari chadhti hain: Ramu odd jagahen 1, 3, 5, ... leta hai, Shamu even jagahen 2, 4, 6, .... Lagaatar boriyon ke wo daur `l..r` gino jinme Ramu ki boriyon aur Shamu ki boriyon ka kul wazan same ho.**

```
Input:
6
2 3 1 4 6 2

Output:
4
```

Barabar daur ye hain:

- bori 1 se 3: Ramu ke paas bori 1 aur 3, `2 + 1 = 3`; Shamu ke paas bori 2, `3`.
- bori 4 se 6: Ramu ke paas bori 5, `6`; Shamu ke paas bori 4 aur 6, `4 + 2 = 6`.
- bori 1 se 6: Ramu `2 + 1 + 6 = 9`, Shamu `3 + 4 + 2 = 9`.
- bori 2 se 5: Ramu ke paas bori 3 aur 5, `1 + 6 = 7`; Shamu ke paas bori 2 aur 4, `3 + 4 = 7`.

Ye 4 hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki daur ke andar kaunsi bori kiski hai, kyunki problem apni trick yahin chhupaati hai.

Maalikana **poori line me jagah** par tay hota hai, daur ke andar ki jagah par nahi. Bori 3 Ramu ki hai chahe daur bori 1 se shuru ho, bori 3 se ya bori 2 se. To daur `2..5` me pehli bori, bori 2, Shamu ki hai, aur daur `3..5` me pehli bori, bori 3, Ramu ki. Daur baariyon ko "dobara shuru" nahi karta.

Daur **koi bhi** `l ≤ r` hai. `n` boriyon ke saath `n · (n + 1) / 2` daur hain. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10** hai.

Daur barabar hai jab `l..r` me Ramu ka total `l..r` me Shamu ke total ke barabar ho. Kuch baatein nikalti hain:

- **Akeli bori kabhi barabar nahi.** Wo 1 bhai ki hai, aur uska wazan kam se kam 1 hai, to doosre bhai ke paas 0 hai.
- **Barabar daur ki length odd ho sakti hai.** Example me bori 1 se 3: Ramu ki 2 boriyan aur Shamu ki 1, aur phir bhi barabar, `2 + 1 = 3`. Barabar kilo ki baat hai, boriyon ki ginti ki nahi.
- **Wazan positive hain,** par isse problem monotone nahi banti: daur lamba karne se wo barabar, gair-barabar, aur phir barabar ho sakta hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read w -> for every stretch l..r: Ramu's kilos == Shamu's kilos ? -> count -> print
```

### Input ke baare me sawaal

- Kitni boriyan? **1 se 2 · 10^5 tak.**
- Kitni bhaari? **Har ek 1 se 10^9 kg tak.** Koi zero wazan nahi, koi negative wazan nahi.
- Ek total kitna bada ho sakta hai? **Ek bhai ke liye lagbhag `10^5 · 10^9 = 10^14` tak.** Farak bhi, Ramu minus Shamu, itna bada ho sakta hai. Iske liye 64-bit type chahiye.

### Output ke baare me sawaal

- Jawab kitna bada ho sakta hai? Jab saari boriyan same wazan ki hon, har even-length daur barabar hai. Ye lagbhag `n^2 / 4` daur hain: `n = 2 · 10^5` ke liye lagbhag **10^10**. Iske liye bhi 64 bits chahiye.
- Kya ye 0 ho sakta hai? **Haan,** jaise jab Shamu ki boriyan hamesha apne pehle wali Ramu ki bori se bhaari hon.
- Kya same wazan wale 2 daur do baar ginte hain? **Haan.** Daur ek joda `(l, r)` hai; alag jode alag daur hain.

> **Note:** Is problem me 2 numbers `2^31 - 1` se aage jaate hain: chalte total aur jawab. Code se pehle dono likh lo. Input `int` me aate hain, aur yahi overflow ko chhootne laayak banata hai. Ye S4 ki 10 aam galtiyon me pehli hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `2 3 1 4 6 2` → 4.

**Kyun ye example?** Isme odd length ka barabar daur hai (bori 1 se 3), bori 1 se shuru hone wale barabar daur hain aur kuch jo nahi, aur aapas me chadhe barabar daur hain. Ye is editorial ka mukhya example hai.

**Example 2:** `5 5 5 5` → 4.

**Kyun ye example?** Barabar wazan ke saath, barabar ka matlab "Ramu ki utni boriyan jitni Shamu ki", yaani even length. 4 even-length daur 1 se 2, 2 se 3, 3 se 4 aur 1 se 4 hain. Ye bhi dikhata hai ki barabar daur bagal-bagal ke 2 barabar dauron se ban sakta hai: 1 se 4 hai 1 se 2 plus 3 se 4.

**Example 3:** `4 9 5 2 2` → 3.

**Kyun ye example?** Bori 1 se 3 barabar hai (`4 + 5 = 9`), bori 4 se 5 barabar hai (`2 = 2`), aur unka jod, 1 se 5, bhi barabar hai. 3 me se 2 barabar daur bori 1 se shuru hote hain, jo ek jaal ke liye maayne rakhta hai jo hum aage dekhenge.

Chalo Example 1 par index 0 se shuru karte hain aur seedha tareeka chalaate hain. Har pehli bori `l` ke liye `r` ko daayen chalao aur 2 total rakho.

- `l = 1`: `r = 1`: R 2, S 0. `r = 2`: R 2, S 3. `r = 3`: R 3, S 3, **barabar**. `r = 4`: R 3, S 7. `r = 5`: R 9, S 7. `r = 6`: R 9, S 9, **barabar**.
- `l = 2`: `r = 2`: R 0, S 3. `r = 3`: R 1, S 3. `r = 4`: R 1, S 7. `r = 5`: R 7, S 7, **barabar**. `r = 6`: R 7, S 9.
- `l = 3`: `r = 3`: R 1, S 0. `r = 4`: R 1, S 4. `r = 5`: R 7, S 4. `r = 6`: R 7, S 6.
- `l = 4`: `r = 4`: R 0, S 4. `r = 5`: R 6, S 4. `r = 6`: R 6, S 6, **barabar**.
- `l = 5`: R 6, phir R 6 S 2. `l = 6`: S 2.

4 barabar daur, jaisa expected tha.

Observations:

- **2 total 1 number ban sakte hain.** Hum sirf poochhte hain "kya R barabar S?", jo hai "kya `R - S` barabar 0?". Chalo `d = R - S` rakhte hain: Ramu ki boriyon par wazan plus, Shamu ki par minus.
- **Signs ke saath, barabar daur wo daur hai jiska signed total 0 hai.** Example 1 me signed wazan `+2 -3 +1 -4 +6 -2` hain, aur 4 barabar daur theek wahi hain jinka jod 0 hai: `+2 -3 +1`, `-4 +6 -2`, poori line, aur `-3 +1 -4 +6`.
- **"Daur ka jod 0 hai" ek range sum ka sawaal hai.** Aur range sums prefix sums ke farak hain.

### Brute force

Upar wala haath ka run, code ki tarah:

```
ans = 0
for l = 1 to n:
    d = 0
    for r = l to n:
        d = d + (w[r] if r is odd else -w[r])
        if d == 0: ans = ans + 1
print ans
```

Ye saaf taur par sahi hai: ye har daur ek baar dekhta hai, aur `d` us daur ke liye theek Ramu ka total minus Shamu ka total hai.

Kitna slow hai? Andar ka loop `n - l + 1` baar chalta hai, to kul `n · (n + 1) / 2` baar. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10** kadam hain. Tez C++ loop second me lagbhag 10^9 simple kadam karta hai, to isme 1 second ki limit ke saamne 10 se 20 second lagte hain. Hamare tests ise naapte hain: sabse bade tests par is loop ka C++ version 10 second se zyada chalta hai. Chhote tests par ye checker hai, hamara `brute.py`.

> **Note:** Jab brute force har daur check kare aur check ho "koi total 0 ke barabar" (ya "k ke barabar"), to agla sawaal hamesha hai: kya prefix sum har daur ko 2 numbers ka farak bana sakta hai? Agar haan, to "barabar" ban jaata hai "2 prefix values barabar hain", aur ye map ke liye ginti ka kaam hai.

### Optimal

Chalo har bori ko ek sign dete hain. Ramu ki boriyan plus ginti hain, Shamu ki minus:

```
s[i] = +w[i]  if i is odd   (Ramu's sack)
s[i] = -w[i]  if i is even  (Shamu's sack)
```

Ab `i` boriyon ke baad ka **balance** define karo, signed wazanon ka prefix sum:

```
bal[0] = 0
bal[i] = bal[i - 1] + s[i]
```

`bal[i]` hai "boriyan 1 se `i` tak, Ramu ke kilo minus Shamu ke kilo". Daur `l..r` ka signed total ek range sum hai, to 2 prefix sums ka farak hai:

```
s[l] + s[l + 1] + ... + s[r] = bal[r] - bal[l - 1]
```

Daur barabar hai jab ye 0 ho. To:

**Daur `l..r` theek tab barabar hai jab `bal[r] = bal[l - 1]`.**

Yahi poori trick hai. Barabar daur ginna wahi hai jo `0..n` me jagahon ke jode `p < q` ginna jinme `bal[p] = bal[q]` (`p = l - 1` aur `q = r` lo). Har aisa joda 1 barabar daur hai, aur har barabar daur 1 aisa joda.

Dekho maalikane ke niyam ka kya hua. Daur ke andar boriyan ab bhi poori line me apni jagah wale bhai ki hain, aur signs `s[i]` ye pehle se le jaate hain. Kuch dobara shuru nahi hota. Isiliye **poori line** ke prefix sums har daur ke liye kaam karte hain.

Chalo Example 1 ke balance nikaalte hain. Signed wazan `+2 -3 +1 -4 +6 -2`:

```
i:       0   1   2   3   4   5   6
bal[i]:  0   2  -1   0  -4   2   0
```

Ab barabar values dhoondho. Value 0 jagah 0, 3 aur 6 par hai. Value 2 jagah 1 aur 5 par. Baaki har value ek baar aati hai.

- 0 jagah 0 aur 3 par: daur 1 se 3.
- 0 jagah 0 aur 6 par: daur 1 se 6.
- 0 jagah 3 aur 6 par: daur 4 se 6.
- 2 jagah 1 aur 5 par: daur 2 se 5.

4 jode, wahi 4 barabar daur jo haath se mile. `g` baar dikhi value `g · (g - 1) / 2` jode deti hai: 0 3 deta hai, 2 1 deta hai.

1 pass me barabar jode kaise ginein? `i = 1, 2, ..., n` chalo. Jab hum `bal[i]` nikaalte hain, same balance wali har pichhli jagah bori `i` par khatam hone wala barabar daur banaati hai. To hum jodte hain ki ye balance pehle kitni baar dikha, phir use ek baar aur likhte hain:

```
seen = map with {0: 1}          (bal[0] = 0, seen once)
bal = 0; ans = 0
for i = 1 to n:
    bal = bal + (w[i] if i is odd else -w[i])
    ans = ans + seen[bal]       (0 if never seen)
    seen[bal] = seen[bal] + 1
print ans
```

Chalo Example 1 map ke saath chalaate hain:

- shuru: `seen = {0: 1}`, ans 0.
- `i = 1`, `+2`: bal 2. 0 baar dikha. ans 0. `seen = {0: 1, 2: 1}`.
- `i = 2`, `-3`: bal -1. 0 baar dikha. ans 0. `seen[-1] = 1`.
- `i = 3`, `+1`: bal 0. **1** baar dikha (jagah 0). ans 1. `seen[0] = 2`.
- `i = 4`, `-4`: bal -4. 0 baar dikha. ans 1.
- `i = 5`, `+6`: bal 2. **1** baar dikha (jagah 1). ans 2. `seen[2] = 2`.
- `i = 6`, `-2`: bal 0. **2** baar dikha (jagah 0 aur 3). ans 4. `seen[0] = 3`.

Hum 4 print karte hain.

**Map `{0: 1}` se kyun shuru hota hai?** Kyunki `bal[0] = 0` ek asli jagah hai: iska matlab hai "bori 1 se pehle". Bori 1 se shuru hone wala barabar daur joda `(0, r)` hai. Example 1 me 4 me se 2 barabar daur bori 1 se shuru hote hain. Example 3 me 3 me se 2. Shuruaati entry ke bina ye sab kho jaate hain.

Chalo Example 3, `4 9 5 2 2`, bhi check karte hain, signed `+4 -9 +5 -2 +2`: balance `0 4 -5 0 -2 0`. Value 0 jagah 0, 3 aur 5 par hai: 3 jode, daur 1 se 3, 1 se 5 aur 4 se 5. Baaki sab ek baar aata hai. Jawab 3 mel khaata hai.

**Ye sahi kyun hai?** Har barabar daur `l..r` barabar balance wala joda `(l - 1, r)` deta hai, aur barabar balance wala har joda `p < q` barabar daur `p + 1..q` deta hai. Chaal har jode ko theek ek baar ginti hai: jab wo `q` par pahunchti hai, map batata hai ki kitne `p < q` ka same balance hai, shuruaati entry ke zariye `p = 0` samet. To `ans` barabar dauron ki ginti hai.

Ab lalchaane wale galat mod.

Pehla hai `seen[0] = 1` bhoolna. Tab map khaali shuru hota hai, aur code utna hi saaf dikhta hai. Example 1 par ye sirf 2 ka joda aur jagah 3 aur 6 ka joda dhoondhta hai, aur 2 print karta hai. **Par ye galat jawab deta hai!** Jagah 0 wale jode, bori 1 se shuru hone wale daur, gayab hain. Seekh, har "prefix sum + map" ginti jaisi: khaali prefix bhi ek prefix hai. Loop se pehle `bal[0]` map me daalo.

Doosra galat mod Example 2 se aata hai. Barabar wazan ke saath barabar ka matlab even length hai, aur koi isse niyam bana leta hai: "barabar daur dono bhaiyon ko same ginti ki boriyan deta hai". To wo sirf same parity ki jagahon ko jodta hai (dono even ya dono odd), yaani even-length daur. `1 2 1` par ye poora daur chhod deta hai: Ramu ki 2 boriyan, Shamu ki 1, aur `1 + 1 = 2`. Statement saaf kehta bhi hai: daur me boriyon ki ginti odd ho sakti hai. Seekh: 1 dostana example se niyam tay mat karo; niyam ko aise case par aazmao jahan wazan alag hon.

Teesra galat mod `bal` ka type hai. Har wazan `int` me aata hai, to `int bal` theek lagta hai. Par Ramu ki saari boriyan 10^9 ke paas aur Shamu ki 1 ke paas ho sakti hain. Tab `bal` har 2 boriyon par lagbhag 10^9 badhta hai aur 5 boriyon ke baad `2^31 - 1` se aage nikal jaata hai. Java me, aur C++ me bhi practice me, ye ghoomkar wrap hota hai. Wrap hona sirf "galat number" nahi: theek `2^32` ke farak wale 2 alag balance wrap ke baad **barabar** ban jaate hain, aur map phir ek aisa barabar daur ginta hai jo barabar hai hi nahi. Hamara edge test isi ke liye bana hai: uske balance 0 hain aur phir, 9 boriyon ke baad, theek `4294967296 = 2^32`. Sahi jawab 0 hai; 32-bit balance 1 kehta hai.

Chautha galat mod slow wala hai: chalte balance ke saath brute force, `O(n^2)`. Ye sahi hai aur likhne me accha lagta hai, aur `n = 2 · 10^5` par lagbhag 2 · 10^10 kadam maangta hai.

Paanchva idea jo log aazmaate hain wo 2 pointers wali chalti window hai: jab tak Ramu aage hai daur ko daayen badhao, jab tak Shamu aage hai baayen se chhota karo. Ye "positive numbers ka daur jiska total theek `k` ho" ke liye kaam karta hai, kyunki wahan bori jodne se total hamesha bada hota hai. Yahan ye fail hota hai. Signed wazan odd jagahon par positive aur even jagahon par negative hain, to bori jodna balance ko kisi bhi taraf dhakel sakta hai, aur hataana bhi. Example 1 me daur 2 se 5 barabar hai, par bori 2 se chalte hue balance -3, -2, -6, 0 jaata hai: jo window "peeche" hote hi chhoti hoti, wo -3 par haar maan leti. Seekh: windows ko aisa total chahiye jo window badhne par sirf ek taraf chale. Jab signs mil jaayein, prefix sums aur map use karo.

Hash map ke bina bhi ek tareeka hai: saare `n + 1` balance nikaalo, unhe **sort** karo, aur `g` barabar values ki har lambi line ko `g · (g - 1) / 2` gino. Ye `O(n log n)` hai aur isme hashing nahi, to koi hash attack nahi ho sakta. Hamara C program yahi karta hai.

**C++: `long long` me balance aur ek `map`.**

```cpp
map<long long, long long> seen;
seen[0] = 1;
long long bal = 0;
long long ans = 0;
for (int i = 1; i <= n; i++) {
    long long x;
    cin >> x;
    bal += (i % 2 == 1) ? x : -x;
    auto it = seen.find(bal);
    long long before = (it == seen.end()) ? 0 : it->second;
    ans += before;
    seen[bal] = before + 1;
}
cout << ans << "\n";
```

Hum jaan-boojhkar `map`, ek balanced tree, use karte hain. Wazan test deta hai, to balance bhi test hi chunta hai. `unordered_map` aur uske default hash ke saath aisa test banaya ja sakta hai ki saare balance kuch hi buckets me girein, aur har lookup slow ho jaaye. Ye hashing pitfalls chapter ka "unordered_map anti-hash" jaal hai. `map` har kadam par `O(log n)` hai values kuch bhi hon. Agar `unordered_map` chahiye, to use random custom hash do.

Hum `find` se padhte hain aur ek baar likhte hain. Gayab key par `seen[bal]` bhi 0 lautaata (aur use insert karta), jo yahan nuksaandeh nahi kyunki hum turant baad use insert karte hi hain; `map[key]` ka side effect tabhi chot karta hai jab tum aisi keys padho jinhe store karna hi nahi tha.

**Java: wahi `long` aur `HashMap<Long, Integer>` ke saath.**

```java
HashMap<Long, Integer> seen = new HashMap<>();
seen.put(0L, 1);
long bal = 0;
long ans = 0;
for (int i = 1; i <= n; i++) {
    long x = in.nextLong();
    bal += (i % 2 == 1) ? x : -x;
    int before = seen.getOrDefault(bal, 0);
    ans += before;
    seen.put(bal, before + 1);
}
System.out.println(ans);
```

`L` ke saath `seen.put(0L, 1)` dekho: `put(0, 1)` key ke roop me `Integer` 0 box karta, aur `Integer` key kabhi `Long` key ke barabar nahi hoti, to `long` `bal` ke saath lookup `getOrDefault(bal, 0)` use kabhi nahi dhoondhta. Java ka `HashMap` lambi collision chains ko trees me badal deta hai, to buri keys par bhi har kadam `O(log n)` rehta hai. Ek balance ki ginti `int` me aati hai (zyada se zyada `n + 1`), par `ans` `long` hona chahiye.

## Code likho

Agar balance ka idea saaf hai, to code ek chhota loop hai. Pehle sanity checks:

- Kya odd jagahen jodti hain aur even ghataati hain, poori line me jagah use karke?
- Kya loop se pehle `bal[0] = 0` ginti 1 ke saath map me hai?
- Kya ginti maujooda balance likhne se **pehle** padhi jaati hai?
- Kya `bal` aur `ans` 64-bit hain?
- Java me, kya shuruaati key `0L`, ek `Long`, hai?
- Kya map chuni hui values ke khilaaf surakshit hai (tree map, sorting, ya randomised hash)?

[[code-tabs]]

Python, C++, Java aur JavaScript programs balance se ginti wale map ke saath ek baar chalte hain. C program `n + 1` balance sort karta hai aur lambi lines ginta hai. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 10^14 tak ke balance aur lagbhag 10^10 ka jawab surakshit hain. Python integers kabhi overflow nahi hote.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur balance ko upar-neeche jaate dekhte hain.

[[visual:balance-dry-run]]

Balance 0, 2, -1, 0, -4, 2, 0 jaata hai. Har baar jab wo kisi aisi value par girta hai jo pehle thi, to pichhli har yatra ek barabar daur band karti hai: bori 3 par 1, bori 5 par 1, bori 6 par 2.

**Time complexity:** tree map ya sorting ke saath `O(n log n)`, hash map ke saath expected `O(n)`. `n = 2 · 10^5` ke liye ye lagbhag 2 · 10^5 map kadam hain, kuch million basic operations, brute force ke 2 · 10^10 ke saamne.

**Space complexity:** map ya sorted array ke liye `O(n)`.

Dilchasp observations:

- **Barabari ke liye compare hone wale 2 total 0 se compare hone wala 1 signed total ban jaate hain.** Ek taraf ko `+` do aur doosri ko `-`.
- **"Daur ka jod 0 hai" matlab "2 prefix sums barabar hain".** `bal[r] - bal[l - 1] = 0`.
- **Barabar jode ginna map ke saath 1 pass hai:** ginti padho, jodo, phir likho.
- **Khaali prefix ek asli jagah hai.** `seen[0] = 1` pehli bori se shuru hone wale daur ginta hai.
- **Wrap-around alag values ko barabar bana sakta hai.** Key me overflow sirf galat number nahi deta; jhoothe milaan banata hai.
- **Barabar kilo ki baat hai, boriyon ki ginti ki nahi,** to odd lengths mumkin hain.

Sabse bade jawabon par ek jaldi sanity check: `n` barabar wazanon ke saath barabar daur theek even-length wale hain. Balance `0, w, 0, w, ...` baari-baari aate hain, to value 0 `n / 2 + 1` even jagahon par aati hai aur `w` `n / 2` odd jagahon par (even `n` ke liye). `n = 10` ke liye ye 6 zeros aur `w` ki 5 copies hain: `6 · 5 / 2 + 5 · 4 / 2 = 15 + 10 = 25`, hamare output_edge test ka expected output. `n = 2 · 10^5` ke liye wahi formula deta hai `100001 · 100000 / 2 + 100000 · 99999 / 2 = 5000050000 + 4999950000 = 10000000000`, theek 10^10, isiliye jawab ko 64 bits chahiye. 2 · 10^5 barabar boriyon wala hamara boundary test yahi number check karta hai.

Humne kaise test kiya:

- Brute force, har daur aazmaakar, har chhota test check karta hai.
- Jin samples aur edge tests me barabar daur bori 1 se shuru hote hain wo `seen[0] = 1` ke bina wala map pakadte hain.
- Odd-length barabar daur, jaise `1 2 1` aur generator ka "odd" mode, "sirf even length" wala khayal pakadte hain.
- Jis test ka balance theek `2^32` tak pahunchta hai wo Java me 32-bit balance pakadta hai.
- Saare wazan barabar wale tests lagbhag `n^2 / 4` barabar daur dete hain, 10^9 se zyada, aur 32-bit jawab pakadte hain.
- `n = 2 · 10^5` wale tests `O(n^2)` loop ko 10 second se zyada chalaate hain, uski limit ke 10 guna se zyada.

Aam galtiyan:

- Shuruaati entry `seen[0] = 1` bhoolna, prefix sums with hash map wale S4 chapter ki classic chook.
- Sirf even-length daur ginna.
- `int` balance ya `int` jawab: S4 ki 10 aam galtiyon ka overflow item.
- Har daur ke andar baariyan dobara shuru karna, jaise har daur ki pehli bori Ramu ki ho.
- Test ki chun sakne wali values par default hash wala `unordered_map`: hashing pitfalls chapter ka anti-hash item.
- Java me `Long` lookups ke saath `Integer` key wala `seen.put(0, 1)`.

Is ladder ke related problems: `same-slope-saplings` (barabar keys ke jode gino, jahan key 1 element se banti hai), `one-off-plate-codes` (strings se bani keys ke zariye jode gino), aur `distinct-kite-counts` (ek aur pehle-gino problem, isme twist ye ki kya dohra sakta hai).

Interview follow-ups:

- **Agar pita ko ginti ki jagah sabse lamba barabar daur chahiye?** Har balance ki **pehli** jagah store karo; jagah `r` par, jagah `p` par pehli baar dikha balance length `r - p` deta hai. Sabse bada rakho.
- **Agar daur tab barabar ho jab Ramu Shamu se theek `k` kg zyada uthaaye?** Tab `bal[r] - bal[l - 1] = k`, to `r` par `bal[r]` ki jagah `bal[r] - k` dhoondho. Ye usi map ka complement roop hai.
- **Agar 3 log baari-baari hon, aur saare 3 ka total same hona chahiye?** 2 balance use karo, (person 1 minus person 2, person 2 minus person 3), aur is jode ko key banaakar barabar jode gino, jaise `map` me `pair<long long, long long>`.
- **Agar sawaalon ke beech wazan badlein?** Tab har sawaal ko balance phir chahiye; updates ke saath Fenwick tree prefix sums rakhta hai, par updates ke saath barabar prefix values ginna bahut mushkil hai aur offline tricks maangta hai.
- **Agar sirf barabar daur ka hona maayne rakhe?** Us pehle balance par ruko jo set me pehle se hai, jo map ki jagah set ke saath wahi chaal hai.

**Revision card:** odd jagahen `+`, even jagahen `-`; `bal[0] = 0`; daur `l..r` barabar ⇔ `bal[r] = bal[l - 1]`; `seen = {0: 1}` ke saath chalo, `ans += seen[bal]`, phir `seen[bal]++`; 64-bit `bal` aur `ans`; tree map, sorting, ya random hash.

**Jab daur ki 2 taraf barabar honi chahiye, unhe ulte signs do: "barabar total" ban jaata hai "2 barabar prefix sums", aur unhe ginna map ke saath ek pass hai jo khaali prefix yaad rakhkar shuru hota hai.**
