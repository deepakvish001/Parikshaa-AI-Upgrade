## Samasya

**`n` lock codes `a[1..n]` aur `q` sawaal `(l, r)` diye hain, har sawaal ke liye bitwise XOR `a[l] ^ a[l + 1] ^ ... ^ a[r]` print karo.**

```
Input:
5 3
5 3 6 2 7
1 3
2 4
3 5

Output:
0
7
3
```

Lockers 1 se 3 `5 ^ 3 ^ 6` dete hain. Pehle `5 ^ 3 = 6`, phir `6 ^ 6 = 0`, to key 0 hai. Lockers 2 se 4 `3 ^ 6 ^ 2 = 7` dete hain, aur lockers 3 se 5 `6 ^ 2 ^ 7 = 3`.

## Samasya samjho

Turant code par mat koodo. Ye samasya lesson ke range sum jaisi dikhti hai, ek badlaav ke saath: operation XOR hai, `+` nahi. Range-sum formula copy karne se pehle hume check karna hoga ki ye XOR ke liye bhi chalta hai. Wahi check poori samasya hai.

Pehle, XOR karta kya hai. Ye har bit par alag se kaam karta hai. 1 bit ke liye:

```
0 ^ 0 = 0
0 ^ 1 = 1
1 ^ 0 = 1
1 ^ 1 = 0
```

To `x ^ y` ka ek bit tabhi 1 hai jab 2 bits **alag** hon. Poore numbers ke liye bits ko line me rakho aur har column par ye niyam lagao. Jaise, binary me `5 = 101` aur `3 = 011`. Column dar column: `1 ^ 0 = 1`, `0 ^ 1 = 1`, `1 ^ 1 = 0`. To `5 ^ 3 = 110 = 6`.

Jo baatein hume chahiye:

- **`x ^ 0 = x`.** 0 se XOR kuch nahi badalta, 0 jodne jaisa.
- **`x ^ x = 0`.** Ek number ka khud se XOR 0 hai, kyunki har bit ek barabar bit se milta hai.
- **Order maayne nahi rakhta.** `x ^ y = y ^ x`, aur `(x ^ y) ^ z = x ^ (y ^ z)`, to bahut saare codes ka XOR kisi bhi order me ho sakta hai.
- **Bits ke ek column ke liye, bahut saare numbers ka XOR tabhi 1 hai jab unme se odd ginti ke numbers me wahan 1 ho.** 1s ka har jodaa cancel hokar 0 banta hai.

Kaam ki details:

- **Block me dono sire shaamil hain.** Lockers 2 se 4 ka matlab lockers 2, 3 aur 4.
- **Lockers 1 se numbered hain.** Code me array 0-based hai, to locker `i` `a[i - 1]` hai.
- **1 locker ke block ki key `a[l]` hai.** 1 number ka XOR wahi number hai.
- **Bahut saare sawaal, lockers ki ek line jo kabhi nahi badalti.**

Hal ka dhaancha:

```
read n, q and a -> prepare something once -> for each question (l, r): print a[l] ^ ... ^ a[r]
```

> **Note:** Coding rounds me XOR har jagah hai: bina jode wala 1 number dhoondhna, bina temporary ke swap, checksums, aur parity. Upar ki 4 baatein yaad kar lo, aur un par bharosa karne se pehle unhe `5 ^ 3` jaise chhote numbers par test karo.

### Input ke sawaal

- Kitne lockers? **1 se 4 · 10^4 tak.**
- Code kitna bada hai? **0 se 2^30 − 1 = 1073741823 tak.** Har code 30 bits me aata hai.
- Kya code 0 ho sakta hai? **Haan.** Code 0 XOR me kuch nahi badalta.
- Kya codes repeat ho sakte hain? **Haan,** aur barabar codes ek doosre ko cancel karte hain.
- Kitne sawaal? **1 se 3 · 10^4 tak,** hamesha `1 ≤ l ≤ r ≤ n` ke saath.

### Output ke sawaal

- Kitni lines? **Theek `q`,** sawaalon ke order me.
- Key kitni badi ho sakti hai? **2^30 se kam.** XOR kabhi aisa bit nahi banata jo kisi code me na ho, to agar har code 30 bits me aata hai, to har key bhi. `int` (2^31 − 1 tak) kaafi hai; yahan kabhi 64 bits nahi chahiye, unhi codes ke range sum ke ulat.
- Kya key 0 ho sakti hai? **Haan,** jaise jab block me ek hi code 2 baar aaye.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch blocks haath se kholte hain.

**Example 1:** codes `5 3 6 2 7`, sawaal `(1, 3)`, `(2, 4)`, `(3, 5)` → `0`, `7`, `3`.

**Kyun ye example?** Codes chhote hain, to hum har XOR binary me check kar sakte hain. Pehli key 0 hai jabki koi code 0 nahi: `5 ^ 3 = 6` aage wale 6 se cancel hota hai. Aur 3 blocks overlap karte hain, to dikhta hai kitna kaam dohraaya jaata hai.

**Example 2:** codes `12 10 12 7`, sawaal `(1, 1)`, `(1, 3)`, `(2, 4)` → `12`, `10`, `1`.

**Kyun ye example?** 1 locker ka block, aur ek block jo locker 1 se shuru hota hai. Block `(1, 3)` me 2 codes 12 cancel hote hain, jo `x ^ x = 0` ko kaam karte dikhata hai.

**Example 3:** codes `1073741823 536870912 1`, sawaal `(1, 3)`, `(2, 2)` → `536870910`, `536870912`.

**Kyun ye example?** Pehle code me saare 30 bits set hain, sabse bada code jo ho sakta hai. XOR bit 29 aur bit 0 hatata hai, par unhi codes ka OR saare 30 bits rakhta aur 1073741823 print karta. Ye XOR ko OR se alag karta hai.

Chalo index 0 se shuru karte hain aur Example 1 ka sawaal `(2, 4)` dheere dheere karte hain. Locker 2 `a[1] = 3` hai, locker 3 `a[2] = 6` hai, locker 4 `a[3] = 2` hai:

- key = 0.
- key = `0 ^ 3 = 3` (binary `011`).
- key = `3 ^ 6`: `011 ^ 110 = 101 = 5`.
- key = `5 ^ 2`: `101 ^ 010 = 111 = 7`.

Key 7 hai. Key ko 0 se shuru karna sahi hai, kyunki `0 ^ x = x`. Ye jod ko 0 se shuru karne jaisa hi hai.

Observations:

- **Ek sawaal aasan hai.** 0 se shuru karo aur block ke codes XOR karo.
- **Sawaal kaam baant-te hain.** Blocks `(2, 4)` aur `(3, 5)` dono lockers 3 aur 4 ko XOR karte hain.
- **Worst case bada hai.** 3 · 10^4 sawaal, har ek 4 · 10^4 lockers dhakta hai.
- **XOR un baaton me `+` jaisa hai jo maayne rakhti hain.** Iska ek "kuch nahi" value hai (0, jaise `+` ke liye 0), koi bhi order chalta hai, aur har value undo ho sakti hai. `+` ke liye undo ghatav hai. XOR ke liye undo khud XOR hai, kyunki `(x ^ y) ^ y = x ^ (y ^ y) = x ^ 0 = x`.

Wo aakhri observation batata hai ki lesson ka prefix idea yahan bhi chalna chahiye. Pehle seedhe tareeke ka hisaab lagate hain.

### Brute force

```
for each question (l, r):
    key = 0
    for j from l to r:
        key = key ^ a[j]
    print key
```

Ye sahi hai: ye theek block ke codes ko order me XOR karta hai, 0 se shuru karke.

Kharch saare blocks ki kul lambai hai. Ek block me 4 · 10^4 lockers ho sakte hain, aur 3 · 10^4 sawaal hain, to 4 · 10^4 · 3 · 10^4 = 1.2 · 10^9 XOR steps tak. Ye Python ke liye bahut zyaada slow hai, aur 1 ya 2 second me har bhasha ke liye khatra. Hamara `brute.py` chhote tests check karne ke liye yahi idea use karta hai.

**Complexity ke dabbe.** Brute force O(n · q) hai. Behtar dabba O(n + q) hai: table banane ke liye ek pass, phir har sawaal O(1). Range sums ke liye wo table prefix sum hai. Chalo XOR ke saath wahi cheez banate hain.

### Optimal

`px[i]` ko **pehle `i` codes** ka XOR maano, "abhi koi code nahi" ke liye `px[0] = 0` ke saath:

```
px[0] = 0
px[i] = px[i - 1] ^ a[i]
```

Example 1 ke liye:

```
i:      0  1  2  3  4  5
a[i]:      5  3  6  2  7
px[i]:  0  5  6  0  2  5
```

Ek check karo: `px[3] = px[2] ^ a[3] = 6 ^ 6 = 0`.

Ab chaabi wala step. Range sum ke liye `pre[r] - pre[l - 1]` isliye chalta hai kyunki `pre[r]` "lockers 1..`l - 1`" plus "lockers `l..r`" hai, aur ghatav pehla hissa hata deta hai. XOR ke liye:

```
px[r]     = (a[1] ^ ... ^ a[l - 1]) ^ (a[l] ^ ... ^ a[r])
px[l - 1] = (a[1] ^ ... ^ a[l - 1])
```

2 ko XOR karo. Hissa `a[1] ^ ... ^ a[l - 1]` 2 baar aata hai, aur `x ^ x = 0` use hata deta hai. Jo bachta hai wo theek block hai:

```
a[l] ^ ... ^ a[r] = px[r] ^ px[l - 1]
```

Chalo Example 1 check karte hain:

- `(1, 3)`: `px[3] ^ px[0] = 0 ^ 0 = 0`. Sahi.
- `(2, 4)`: `px[4] ^ px[1] = 2 ^ 5 = 010 ^ 101 = 111 = 7`. Sahi.
- `(3, 5)`: `px[5] ^ px[2] = 5 ^ 6 = 101 ^ 110 = 011 = 3`. Sahi.

Aur Example 2, codes `12 10 12 7`: `px = 0 12 6 10 13`. Sawaal `(1, 1)` `px[1] ^ px[0] = 12 ^ 0 = 12` hai. Sawaal `(1, 3)` `px[3] ^ px[0] = 10` hai. Sawaal `(2, 4)` `px[4] ^ px[1] = 13 ^ 12 = 1` hai. Saare 3 milte hain.

**Ise dekhne ka doosra tareeka, bit dar bit.** Bits ka ek column lo, maano bit 2. Block me key ka wahan 1 tabhi hai jab block ke odd ginti ke codes me wahan 1 ho. `px[r]` jaanta hai ki lockers 1..`r` ki ginti odd hai ya nahi, aur `px[l - 1]` lockers 1..`l - 1` ke liye wahi jaanta hai. Block ki ginti 2 gintiyon ka antar hai. Antar tabhi odd hai jab ek ginti odd aur doosri even ho, yaani theek tab jab 2 bits alag hon, yaani theek wahi jo `^` nikaalta hai. To prefixes ka XOR bits ka range sum hai, jisme sirf odd ya even gina jaata hai.

**Ye sahi kyun hai?** `px[i]` `px[i - 1]` se ek ek code karke banta hai, to definition se ye `a[1..i]` ka XOR hai. Ek sawaal ke liye `px[r] ^ px[l - 1]` me `a[1..l - 1]` ka har code 2 baar hai, jo cancel ho jaate hain kyunki XOR me koi bhi order chalta hai aur `x ^ x = 0`, aur `a[l..r]` ka har code ek baar. To ye block ki key ke barabar hai.

Ab lalchaane wale galat raaste.

Pehla galat raasta range-sum formula ko jaisa hai waisa copy karna hai: `px[r] - px[l - 1]`. **Lekin ye galat jawab hai!** Ghatav jod ko undo karta hai, XOR ko nahi. Example 1 par sawaal `(2, 4)` `px[4] - px[1] = 2 - 5 = -3` deta hai, par key 7 hai. Key kabhi negative nahi ho sakti, to negative output saaf ishaara hai. Kabhi kabhi ghatav sanyog se sahi hota hai, jab `px[l - 1]` ke bits `px[r]` ke bits ka hissa hon, jaise `px[3] - px[0] = 0 - 0 = 0`. Isiliye kuch kismat wale tests paas ho sakte hain. Seekh: **undo operation se match karna chahiye**. `+` `-` se undo hota hai, `^` `^` se undo hota hai, aur kuch operations, jaise `max` ya OR, undo ho hi nahi sakte.

> **Note:** Prefix array range ka jawab O(1) me tabhi deta hai jab operation undo ho sake. Sum aur XOR ho sakte hain. Max, min aur OR nahi: lockers 1..r ka max aur lockers 1..l-1 ka max jaanne se lockers l..r ka max pata nahi chalta.

Doosra galat raasta XOR ki jagah OR (`|`) use karta hai. OR bhi bit dar bit kaam karta hai, par `1 | 1 = 1`, to ek baar set hua bit hamesha set rehta hai. Prefix OR sirf bits paa sakta hai, kabhi kho nahi sakta, to `l` se pehle ke lockers hataaye nahi ja sakte. Aisa program lockers 1..`r` ka OR print karta hai. Example 3 par ye 536870910 ki jagah 1073741823 print karta hai.

Teesra galat raasta index hai. Jo program `px[0] = a[0]` rakhta hai, yaani lockers 1..1 ka XOR, uske paas "koi code nahi" ka slot nahi hai. Tab `px[i]` lockers 1..`i + 1` rakhta hai, aur formula ko `px[r - 1] ^ px[l - 2]` chahiye, jo `l = 1` par `px[-1]` padhta hai. Ek aam "fix" `px[r - 1] ^ px[l - 1]` likhta hai, jo crash nahi hota par locker `l` ko bhi cancel kar deta hai, to uska code kho jaata hai. Example 1 par sawaal `(2, 4)` tab sirf lockers 3 aur 4 ka XOR deta hai: `6 ^ 2 = 4`, 7 nahi. Extra slot `px[0] = 0` ye sab bachata hai, theek lesson jaisa.

**C++: prefix XOR.**

```cpp
vector<int> px(n + 1, 0);
for (int i = 1; i <= n; i++) {
    px[i] = px[i - 1] ^ a[i - 1];
}
// a question (l, r):
int ans = px[r] ^ px[l - 1];
```

`a` ek 0-based `vector<int>` me padha jaata hai, to locker `i` `a[i - 1]` hai. `px` me `n + 1` slots hain aur sab 0 se shuru hote hain, jo `px[0] = 0` deta hai. `int` safe hai: har code aur har key 2^30 se kam hai. Bade expressions me brackets ka dhyaan rakho: C++ aur Java me `^` `==` se kamzor bandhta hai, to `x ^ y == 0` ka matlab `x ^ (y == 0)` hai, jo Java me compile bhi nahi hota. `(x ^ y) == 0` likho.

**Java: wahi steps.**

```java
int[] px = new int[n + 1];
for (int i = 1; i <= n; i++) {
    px[i] = px[i - 1] ^ a[i - 1];
}
// a question (l, r):
int ans = px[r] ^ px[l - 1];
```

`new int[n + 1]` 0 se shuru hota hai, to `px[0] = 0` phir muft me milta hai. Codes fast `In` reader se padhe jaate hain. 4 · 10^4 codes aur 6 · 10^4 sawaal ke numbers kul 10^5 numbers hain, jo `Scanner` se slow hai.

**Python aur JavaScript.** Python ka `^` uske integers par usi tarah kaam karta hai, aur wo kabhi overflow nahi hote. JavaScript ka `^` pehle dono taraf ko 32-bit signed integers me badalta hai. 2^30 se kam codes positive aur exact rehte hain, to yahan `^` safe hai. 2^32 tak ke codes ke saath JavaScript XOR negative numbers print kar sakta hai, aur tab result ko unsigned padhne ke liye tum `>>> 0` jodoge.

## Code likho

Formula ek line ka hai, to khatra details me hai. Sanity checks:

- Kya `px` me `n + 1` slots hain, `px[0] = 0` ke saath?
- Kya ye `^` se bana hai, `+` se nahi aur `|` se nahi?
- Kya 0-based array me locker `i` `a[i - 1]` ki tarah padha gaya?
- Kya har jawab `px[r] ^ px[l - 1]` hai, `^` ke saath, `-` nahi?
- Kya har us XOR ke aas paas brackets hain jo compare ho ya doosre operators ke saath mile?
- Kya numbers fast padhe gaye aur jawab ek saath print hue?

[[code-tabs]]

C++ aur Java code line dar line milte hain: codes padho, ek pass me `px` banao, phir har sawaal ka jawab ek XOR se do. C version codes padhte padhte hi `px` banata hai, to wo `a` ko kabhi store nahi karta. JavaScript version `px` ke liye `Int32Array` use karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain, codes `5 3 6 2 7`. Pehle `px` locker dar locker bharta hai, phir har sawaal 2 slots ke ek XOR me badal jaata hai.

[[visual:prefix-xor-dry-run]]

`px` aakhir me `0 5 6 0 2 5` banta hai, aur 3 keys `0 ^ 0 = 0`, `2 ^ 5 = 7` aur `5 ^ 6 = 3` hain. Output 0, 7, 3 hai, wahi jo haath se aaya.

**Time complexity:** `px` banane me O(n), phir har sawaal O(1), to kul O(n + q). n = 4 · 10^4 aur q = 3 · 10^4 ke liye ye lagbhag 7 · 10^4 steps hain, brute force ke 1.2 · 10^9 ke saamne.

**Space complexity:** `px` ke liye O(n).

Dilchasp observations:

- **Prefix trick ko aisa operation chahiye jo undo ho sake.** Sum ghatav se undo hota hai. XOR XOR se undo hota hai. Isiliye dono ke range jawab O(1) me milte hain.
- **XOR bina carry ka jod hai.** Bits ka har column modulo 2 joda jaata hai. To prefix XOR ek saath 30 bit range sums hai, jisme sirf odd ya even rakha jaata hai.
- **`px[r] ^ px[l - 1] = 0` ka matlab hai ki block ke codes cancel ho jaate hain.** Ye "XOR 0 wala block dhoondho" ko "2 barabar prefix values dhoondho" me badal deta hai, jo hashing ki samasya hai.
- **XOR sabse bade bit se aage nahi badh sakta.** 2^30 se kam codes 2^30 se kam keys dete hain, to koi 64-bit type nahi chahiye, unhi codes ke jod ke ulat.

Humne kaise test kiya:

- Brute force, har block ko ek ek karke XOR karke, ne har chhota test check kiya.
- Wo blocks jahan `px[r] < px[l - 1]` ghatav wale version se negative number print karwate hain.
- Saare 30 bits set wale codes, aur 2 ki powers, XOR ko OR se alag karte hain.
- Locker 1 se shuru hone wale blocks, aur dono siron par ek locker wale blocks, gayab `px[0]` slot ko pakadte hain.
- Barabar jodon me aane wale codes bahut saari keys 0 dete hain.
- 3 · 10^4 sawaalon ke saath 4 · 10^4 codes padhne aur print karne ki speed check karte hain.

Aam galtiyan:

- Range sums ki aadat se `px[r] - px[l - 1]` likhna.
- Jahan `^` chahiye wahan `|` ya `&` use karna.
- `px` ko sirf `n` lamba banana, `px[0] = a[0]` ke saath.
- C++ ya Java me bina brackets ke `x ^ y == 0` likhna.
- Java me 10^5 numbers `Scanner` se padhna.

Is chapter ki related problems: `rainfall-range-totals` (wahi idea `+` aur `-` ke saath), `vowel-count-queries` (letters ka prefix count) aur `even-readings-in-range` (har value par test ke saath prefix count).

Interview follow-ups:

- **Kitne blocks ki key 0 hai?** Block `(l, r)` ki key tabhi 0 hai jab `px[r] = px[l - 1]`. `px[0..n]` me barabar jode gino, ek hash map se jo batata hai ki har value kitni baar aa chuki hai. Ye O(n) hai.
- **Kitne blocks ki key `k` hai?** Wahi idea: har `r` ke liye pehle ke wo `px[j]` gino jinke liye `px[j] = px[r] ^ k`.
- **Agar sawaalon ke beech koi lock code badal jaaye?** Saadhe prefix array ko har badlaav par O(n) chahiye. Fenwick tree XOR ke saath bhi utna hi chalta hai jitna `+` ke saath, aur har badlaav aur har sawaal par O(log n) deta hai.
- **Agar sawaal block ka OR maange?** OR undo nahi hota, to prefixes madad nahi karte. 30 prefix counts rakho, har bit ka ek: ek bit OR me tabhi hai jab block me uski ginti kam se kam 1 ho.
- **XOR 2 variables ko bina teesre ke swap kyun kar sakta hai?** `x ^= y; y ^= x; x ^= y;` sirf `x ^ x = 0` aur `x ^ 0 = x` use karta hai. Ise `x = 5`, `y = 3` par aazmao.

**Revision card:** `px[0] = 0`, `px[i] = px[i - 1] ^ a[i]`; jawab `px[r] ^ px[l - 1]`; O(n + q); XOR khud ko undo karta hai, ghatav XOR ko undo nahi karta, aur OR undo nahi ho sakta; keys 2^30 se kam rehti hain, to `int` kaafi hai.

**Prefix array har us operation ke liye chalta hai jise undo kar sako: pehle undo dhoondho, range formula usi se nikalta hai.**
