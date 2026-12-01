## Samasya

**`n` bulb codes `a[1..n]` aur ek target code `x` diye hain. Wo stretches `l ≤ r` gino jinka XOR `a[l] ^ a[l + 1] ^ ... ^ a[r]` theek `x` hai.**

```
Input:
6 5
1 4 6 3 5 0

Output:
6
```

5 dikhane wale 6 stretches hain bulb 1 se 2 (`1 ^ 4 = 5`), 3 se 4 (`6 ^ 3 = 5`), 1 se 5, 5 se 5, 1 se 6 aur 5 se 6. Bulb 6 ka code 0 hai, to wo bulb 5 par khatam hone wale kisi bhi matching stretch me jud sakta hai aur stretch phir bhi 5 dikhata hai.

## Samasya samjho

Turant code par mat koodo. Problem chhoti hai, par isme 3 alag ideas chhupe hain: XOR kya karta hai, "stretch" kya hai, aur answer kitna bada ho sakta hai. Chalo ek-ek karke lete hain.

**XOR, 1 paragraph me.** XOR bit-bit par kaam karta hai. `p ^ q` ka ek bit 1 hai jab dono bits alag hon aur 0 jab same hon. To `5 ^ 3`: `101 ^ 011 = 110`, yaani 6. Hume bas 3 rules chahiye:

- `v ^ 0 = v`: 0 ke saath XOR kuch nahi badalta.
- `v ^ v = 0`: koi value apne aap se XOR ho to 0. **XOR khud ko kaat deta hai.**
- Order se farak nahi padta: `p ^ q ^ s` ko kisi bhi tarah group aur reorder kar sakte ho.

Doosra rule sabse zaroori hai. Sums me `+ v` ko `- v` se undo karte ho. XOR me `^ v` ko dobara `^ v` se undo karte ho. Ise yaad rakho; poori trick yahi hai.

**Kya gina jaata hai.** Stretch ek pair `(l, r)` hai jisme `1 ≤ l ≤ r ≤ n`. Usme kam se kam 1 bulb hai. Do stretches alag hain agar unka `l` ya `r` alag ho, chahe wo same code dikhayein. To hum positions ke pairs ginte hain, alag codes nahi.

Hal ka dhaancha, hal jaane se pehle:

```
read n, x and a[1..n] -> walk the bulbs once, keeping something small -> print 1 count
```

> **Note:** Interview me shuru karne se pehle 3 XOR rules bol kar batao. "XOR khud ko kaat deta hai" hi wajah hai ki prefix XOR prefix sums ki tarah kaam karta hai, aur interviewer sunna chahta hai ki tum jaante ho kyun, sirf ye nahi ki chalta hai.

### Input ke sawaal

- Kitne bulb? **1 se 2 · 10^5 tak.**
- Code kitna bada? **0 se 2^30 − 1 tak.** Koi negative code nahi. Code 0 ho sakta hai.
- `x` kitna bada? **Wo bhi 0 se 2^30 − 1 tak.** Ye 0 ho sakta hai.
- Kya codes repeat ho sakte hain? **Haan,** koi bhi code kai baar aa sakta hai.
- Kya kisi stretch ka XOR 2^30 − 1 se aage ja sakta hai? **Nahi.** XOR kabhi aisa bit nahi banata jo uske kisi input me na ho, to 2^30 se chhote codes ka XOR 2^30 se chhota hi rehta hai. 32-bit `int` har prefix XOR ko safely rakhta hai.

### Output ke sawaal

- Kya print hota hai? **1 integer, ginti.**
- Kya ye 0 ho sakta hai? **Haan,** jab koi stretch `x` nahi dikhata.
- Ye kitna bada ho sakta hai? Kul `n(n + 1) / 2` stretches hain. `n = 2 · 10^5` ke liye ye `20000100000` hai, lagbhag `2 · 10^10`. Agar har code 0 hai aur `x = 0`, to har ek match karta hai. **Ye 2^31 − 1 = 2147483647 se zyada hai, to ginti ko 64 bits chahiye:** C++ me `long long`, Java me `long`.

Yahan 2 alag sizes dhyan do: XOR values chhoti hain (30 bits), par ginti badi hai. Bina soche dono ko ek hi type me daal dena aasan hai. Prefix XOR `int` me safe hai; ginti nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain.

**Example 1:** Sample 1, `a = 1 4 6 3 5 0`, `x = 5` → `6`.

**Kyun ye example?** Isme length 1 ke matches hain (akela bulb 5), length 2 ke (bulb 1 se 2 aur 3 se 4) aur lambe bhi, bulb 1 se shuru hone wale matches, aur ant me ek 0 code jo 2 matches ko muft me aage badhata hai. Ye itna chhota hai ki har stretch haath se check ho sake.

**Example 2:** `a = 2 2 2 2`, `x = 0` → `4`.

**Kyun ye example?** `x = 0` khaas target hai: stretch 0 tab dikhata hai jab uske codes ek doosre ko kaat dein. Yahan even length wale stretches kat jaate hain: bulb 1 se 2, 2 se 3, 3 se 4 aur 1 se 4. Isme same prefix value kai baar bhi aati hai, jo check karta hai ki hum har pehli copy ginein, sirf 1 nahi.

**Example 3:** `a = 1 2 8`, `x = 7` → `0`.

**Kyun ye example?** Koi stretch match nahi karta. 6 stretches 1, 3, 11, 2, 10 aur 8 dikhate hain. Program ko 0 print karna hai, kuch nahi nahi.

**Example 4:** `a = 1 2 3`, `x = 0` → `1`.

**Kyun ye example?** Koi code 0 nahi, phir bhi `1 ^ 2 ^ 3 = 0`: `01 ^ 10 = 11`, aur `11 ^ 11 = 00`. Stretch bina kisi 0 ke bhi 0 dikha sakta hai. Sirf poori ladi match karti hai.

Chalo bulb 1 se shuru karte hain aur Example 1 haath se, dheere wale tareeke se ginte hain. Left end `l` fix karo, phir `r` ko running XOR ke saath right le jao:

- `l = 1`: running XOR `1`, `1 ^ 4 = 5` ✓, `5 ^ 6 = 3`, `3 ^ 3 = 0`, `0 ^ 5 = 5` ✓, `5 ^ 0 = 5` ✓. Ye 3 matches hain.
- `l = 2`: `4`, `4 ^ 6 = 2`, `2 ^ 3 = 1`, `1 ^ 5 = 4`, `4 ^ 0 = 4`. Koi match nahi.
- `l = 3`: `6`, `6 ^ 3 = 5` ✓, `5 ^ 5 = 0`, `0 ^ 0 = 0`. 1 match.
- `l = 4`: `3`, `3 ^ 5 = 6`, `6 ^ 0 = 6`. Koi match nahi.
- `l = 5`: `5` ✓, `5 ^ 0 = 5` ✓. 2 matches.
- `l = 6`: `0`. Koi match nahi.

`3 + 0 + 1 + 0 + 2 + 0 = 6`. Ye expected output se milta hai.

Observations:

- **Codes sorted nahi hain aur monotone nahi.** Running XOR bina kisi pattern ke upar-neeche jaata hai: 1, 5, 3, 0, 5, 5. To "bahut bada ho jaaye to ruko" jaisa kuch kaam nahi karta.
- **0 code XOR kabhi nahi badalta.** Use kisi matching stretch me jodne se ek aur match milta hai. To matches lagataar aa sakte hain.
- **Answer quadratic ho sakta hai.** Saare codes 0 aur `x = 0` se har stretch match karta hai. Jo bhi karein, matches ko groups me ginna hai, kabhi 1-1 karke nahi.
- **XOR khud ko kaat deta hai.** Agar bulb 1 se `r` ka XOR aur bulb 1 se `l - 1` ka XOR pata hai, to bulb 1 se `l - 1` dono me aate hain aur kat jaate hain. Jo bachta hai wo theek bulb `l` se `r` hai.

**Pehle ek galat raasta.** Ye chapter sliding window ke bade bhai ke baare me hai, to pehla natural try 2-pointer window hai: right end badhao, aur left end chhota karo "jab XOR bahut bada ho". Example 1 par `x = 5` ke saath window `[1, 1]` 1 dikhata hai, jo 5 se chhota hai, to hum `[1, 2]` tak badhte hain: 5, ek match. `[1, 3]` tak badho: 3, phir chhota, to badhte raho: `[1, 4]` 0 dikhata hai, `[1, 5]` 5 dikhata hai. **Lekin ye galat jawab hai!** Window kabhi chhoti nahi hoti, to wo `[3, 4]` ya `[5, 5]` kabhi nahi dekhti. XOR me koi order nahi: ek bulb jodne se value chhoti bhi ho sakti hai aur badi bhi, to "bahut bada" ka koi matlab nahi aur left end kab hilana hai iska koi rule nahi. **Seekh: sliding window ko aisi value chahiye jo window badhne par sirf badhe. Non-negative numbers ke sums me ye hota hai; XOR me nahi. Jab window ka rule toote, prefixes ke baare me socho.**

### Brute force

Upar ki haath wali ginti hi brute force hai. `l` fix karo, `r` ko `l` se `n` tak running XOR ke saath chalao, aur matches gino.

```
ans = 0
for l = 1 .. n:
    cur = 0
    for r = l .. n:
        cur = cur ^ a[r]
        if cur == x: ans = ans + 1
print ans
```

Ye saaf sahi hai: har pair `(l, r)` theek ek baar dekha jaata hai, aur check ke waqt `cur` theek bulb `l` se `r` ka XOR hai. Ye `O(1)` extra memory leta hai.

Ye kitna dheema hai? Andar ki line har stretch par ek baar chalti hai: `n(n + 1) / 2` baar. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` steps hain. 1 step per nanosecond par bhi ye 20 seconds hain; is loop ka hamara C++ version sabse bade tests par lagbhag 11 seconds leta hai, 1 second limit ke saamne. Chhote tests ke liye ye achha checker hai, aur hum ise waise hi use karte hain.

Barbaadi kahan hai? Har naye `l` ke liye hum wahi bulbs dobara XOR karte hain. Bulb `l` se `r` ka XOR har `l` ke liye shuru se nikalta hai, jabki lagbhag saara kaam saajha hai.

### Optimal

**Step 1: prefix XOR.** Maano `P[0] = 0` aur `P[i] = a[1] ^ a[2] ^ ... ^ a[i]`. Tab kisi bhi stretch ke liye:

```
a[l] ^ ... ^ a[r] = P[r] ^ P[l - 1]
```

Kyun? `P[r]` bulb 1 se `r` hai. `P[l - 1]` bulb 1 se `l - 1` hai. Dono ko XOR karo: bulb 1 se `l - 1` me se har ek do baar aata hai aur 0 me kat jaata hai (rule 2), aur bulb `l` se `r` ek baar aate hain. Ye bilkul sums ke `pre[r] - pre[l - 1]` jaisa hai, jahan `^` `-` ka kaam karta hai.

Example 1 ke prefixes ye hain:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[i] | - | 1 | 4 | 6 | 3 | 5 | 0 |
| P[i] | 0 | 1 | 5 | 3 | 0 | 5 | 5 |

Check: bulb 3 se 4 dikhate hain `P[4] ^ P[2] = 0 ^ 5 = 5`. ✓

**Step 2: shart ko ulto.** Hume chahiye `P[r] ^ P[l - 1] = x`. Dono taraf `P[r]` se XOR karo:

```
P[l - 1] = P[r] ^ x
```

To fixed right end `r` ke liye, `r` par khatam hone wale matching stretches ki ginti hai **`0..r - 1` me un pehle wale indexes `j` ki ginti jinme `P[j] = P[r] ^ x`.** Hume ye jaanna zaroori nahi ki kaunsa `j`, sirf kitne.

**Step 3: hash map se gino.** `r` ko 1 se `n` tak chalao. Ek map `seen` rakho jo prefix value ko batata hai ki wo `P[0], ..., P[r - 1]` me kitni baar aayi. Har `r` par:

1. `pre = pre ^ a[r]` update karo, to `pre = P[r]`;
2. `seen[pre ^ x]` answer me jodo (missing ho to 0);
3. phir `seen[pre]` me 1 jodo, taaki baad ke right ends is prefix ko use kar sakein.

Map `{0: 1}` se shuru hota hai: kisi bulb se pehle prefix `P[0] = 0` ek baar dikh chuka hai. Wahi entry stretch ko bulb 1 se shuru hone deti hai (`l - 1 = 0`).

Chalo Example 1 ko `x = 5` ke saath chalate hain:

| r | a[r] | pre = P[r] | need = pre ^ 5 | seen[need] | ans | seen after storing pre |
|---|---|---|---|---|---|---|
| start | - | 0 | - | - | 0 | {0: 1} |
| 1 | 1 | 1 | 4 | 0 | 0 | {0: 1, 1: 1} |
| 2 | 4 | 5 | 0 | 1 | 1 | {0: 1, 1: 1, 5: 1} |
| 3 | 6 | 3 | 6 | 0 | 1 | {0: 1, 1: 1, 5: 1, 3: 1} |
| 4 | 3 | 0 | 5 | 1 | 2 | {0: 2, 1: 1, 5: 1, 3: 1} |
| 5 | 5 | 5 | 0 | 2 | 4 | {0: 2, 1: 1, 5: 2, 3: 1} |
| 6 | 0 | 5 | 0 | 2 | 6 | {0: 2, 1: 1, 5: 3, 3: 1} |

Answer 6 hai. Har row ko stretches ki tarah wapas padho: `r = 2` par 0 ki 1 copy `P[0]` hai, stretch 1 se 2. `r = 4` par 5 ki copy `P[2]` hai, stretch 3 se 4. `r = 5` par 0 ki 2 copies `P[0]` aur `P[4]` hain: stretches 1 se 5 aur 5 se 5. `r = 6` par wahi 2 copies 1 se 6 aur 5 se 6 deti hain. Haath wali ginti ka har match yahan hai, har ek ek baar gina hua.

Ab Example 2, `a = 2 2 2 2`, `x = 0`. Yahan `need = pre ^ 0 = pre`: hum current wale ke barabar pehle ke prefixes dhoondhte hain. Prefixes `0, 2, 0, 2, 0` chalte hain. `r = 1` par `pre = 2`, `seen[2] = 0`. `r = 2` par `pre = 0`, `seen[0] = 1` (wo `P[0]` hai). `r = 3` par `pre = 2`, `seen[2] = 1`. `r = 4` par `pre = 0`, `seen[0] = 2` (`P[0]` aur `P[2]`). Kul `0 + 1 + 1 + 2 = 4`. ✓

> **Note:** Loop ke andar order maayne rakhta hai. Pehle `pre ^ x` dhoondho, baad me `pre` store karo. Agar pehle store kiya, to `x = 0` par lookup wahi copy pa leta hai jo abhi store ki, jo `l - 1 = r` ke liye hai, yaani `r + 1` se `r` tak ka khaali stretch. Har bulb 1 extra jodega. Example 2 par ye `4 + 4 = 8` print karta hai.

**Ek doosra galat raasta.** Koi loop likhta hai par map khaali shuru karta hai, "kyunki abhi kuch dikha nahi". Example 1 par `r = 2`, `r = 5` aur `r = 6` ke lookups me se har ek 0 ki wo copy kho deta hai jo `P[0]` ke liye hai. Program 3 print karta hai. **Lekin ye galat jawab hai!** Khoye hue 3 stretches theek wahi hain jo bulb 1 se shuru hote hain. **Seekh: khaali prefix ek asli prefix hai. Ginti ke liye map `{0: 1}` se shuru hota hai; is chapter ki har prefix-aur-map problem ko apni shuruaati entry chahiye.**

**C++.**

```cpp
unordered_map<long long, long long> seen;
seen[0] = 1;                       // the empty prefix P[0]
long long pre = 0, ans = 0;
for (int i = 0; i < n; i++) {
    pre ^= a[i];
    auto it = seen.find(pre ^ x);  // earlier prefixes equal to pre ^ x
    if (it != seen.end()) ans += it->second;
    seen[pre]++;                   // store after the lookup
}
```

Lookup ke liye hum `find` use karte hain, `seen[pre ^ x]` nahi: C++ me `operator[]` har missing key ke liye 0 wali entry daal deta hai, jisse map un keys se bhar jaata hai jo kabhi asli prefixes nahi the. Answer phir bhi sahi aata hai, par memory aur time barbaad hota hai.

**Java.**

```java
HashMap<Long, Integer> seen = new HashMap<>();
seen.put(0L, 1);                         // the empty prefix P[0]
long pre = 0, ans = 0;
for (int i = 0; i < n; i++) {
    pre ^= a[i];
    ans += seen.getOrDefault(pre ^ x, 0); // earlier prefixes equal to pre ^ x
    seen.merge(pre, 1, Integer::sum);     // store after the lookup
}
```

Map ke andar ke counts `int` me aate hain (zyada se zyada `n + 1`), par `ans` unme se bahut saare ka jod hai aur `long` hona chahiye. Key `0L` dhyan do, `0` nahi: `HashMap<Long, Integer>` `Integer` key 0 nahi dhoondhega, aur `seen.put(0, 1)` `Long` keys ke saath compile hi nahi hota.

**Ye sahi kyun hai?** Har stretch `(l, r)` theek 1 pal par gina jaata hai: jab loop `r` par hai aur map `P[0..r - 1]` me `P[l - 1]` rakhta hai. Ye tabhi gina jaata hai jab `P[l - 1] = P[r] ^ x`, jo theek "stretch `x` dikhata hai" hai. Map har pehle ke prefix ko theek ek baar rakhta hai (hum `P[r]` ek baar, uske lookup ke baad, store karte hain), to koi stretch do baar nahi ginta aur koi chhootta nahi.

Example 4 bhi chalane layak hai, kyunki koi code 0 nahi aur phir bhi answer 1 hai. `a = 1 2 3`, `x = 0`. Prefixes `P = 0, 1, 3, 0` hain. `r = 1` par `pre = 1` aur `seen` me 1 nahi. `r = 2` par `pre = 3`, abhi koi 3 nahi. `r = 3` par `pre = 0`, aur `seen[0] = 1`: wo copy `P[0]` hai, to stretch 1 se 3 match karta hai. Kul 1. ✓ Match isliye mila kyunki 2 prefixes, `P[0]` aur `P[3]`, ki value same hai. `x = 0` ke saath poori kahani yahi hai: **stretch theek tab 0 dikhata hai jab uske pehle wala prefix aur uske ant wala prefix barabar hon.**

**Counts kyun, lists kyun nahi?** Map har prefix value ke liye un indexes ki list bhi rakh sakta tha jahan wo aayi. Wo bhi sahi hota, aur usse hum stretches khud bhi print kar sakte. Par sawaal sirf kitne poochhta hai, aur ek list me `n + 1` tak indexes ho sakte hain: har `r` par use chalna saare zeros jaise input par brute force ka `O(n^2)` time wapas le aata hai. Sirf count rakhna "saari pehli copies par chalo" ko "1 number padho" bana deta hai. Ye chapter ka general rule hai: **map me pehle ke prefixes ke baare me theek utna rakho jitna sawaal ko chahiye, usse zyada nahi.** Ginti ke liye kitne rakho; sabse lambe stretch ke liye pehla index; sabse chhote ke liye aakhri index.

**Ek madadgaar tasveer.** Prefixes `P[0], P[1], ..., P[n]` ko rangeen moti ki ek row ki tarah socho, har value ka 1 rang. `x = 0` ke liye matching stretch same rang ke 2 motiyon ka pair hai, aur answer same rang wale pairs ki ginti hai. Kisi aur `x` ke liye har rang `c` ka ek partner rang `c ^ x` hai, aur match ek moti hai jiske baad kahin partner rang ka moti aata hai. Map ab tak dekhe rangon ka hisaab hai.

**Complexity ke dabbe.** Brute force `O(n^2)` hai. Isse behtar kya ho sakta hai? `O(n log n)` ka matlab sorting, aur sorting chal sakti hai: pairs `(P[j], j)` sort karo, phir har `r` ke liye value `P[r] ^ x` aur `r` se chhote index wala block binary search karo. Hamara C solution yahi karta hai, kyunki C me built-in hash map nahi. `O(n)` ka matlab 1 pass, har bulb par `O(1)` kaam, jo hash map average me deta hai. Hum `O(n)` se behtar nahi kar sakte, kyunki har code padhna hi padega.

## Code likho

Agar upar ki table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya map `{0: 1}` se shuru hota hai?
- Kya lookup `pre ^ x` hai, aur kya wo `pre` store karne se **pehle** aata hai?
- Kya `ans` 64-bit hai, jabki prefixes 32 bits me aa jaate hain?
- C++ me kya lookup `find` hai, taaki koi nakli keys na judein?
- Java me kya shuruaati key `0L` hai, `HashMap<Long, Integer>` se match karti hui?
- Kya input tez padha jaata hai? 2 · 10^5 numbers ke liye C++ me `ios::sync_with_stdio(false)` aur Java me `BufferedReader` chahiye.

**Hash map ki speed.** 2 · 10^5 bulbon ke saath map me zyada se zyada 2 · 10^5 + 1 keys hoti hain. `reserve(2 * n + 2)` ke saath `unordered_map` badhte waqt rehash se bachta hai; Java ke `HashMap` ko isi wajah se shuruaati size diya jaata hai. Dono hamare sabse bade tests par 0.2 seconds se kaafi kam me chalte hain.

**Brute force ke saath test karo.** Prefix-aur-map solution par bharosa karne ka sabse tez tareeka stress test hai: `n` 10 tak aur codes 0 se 7 me random arrays banao (chhote codes, taaki matches aksar hon), dono programs chalao, aur pehle farak par ruko. Aisa loop "map khaali shuru" bug turant pakadta hai, aur "lookup se pehle store" bug jaise hi `x = 0` banata hai. Ye `int` count nahi pakdega, kyunki chhote inputs ki ginti chhoti hoti hai. Uske liye jaan-boojh kar bada test chahiye: saare codes 0 aur `x = 0`, jiska answer `n(n + 1) / 2` hai.

[[code-tabs]]

C++ aur Java code kadam-kadam milte hain: `n`, `x` aur codes padho, phir 1 loop jo `pre` update karta hai, `seen[pre ^ x]` jodta hai aur `pre` store karta hai. Python code wahi loop `dict` ke saath hai. C version `n + 1` pairs `(P[j], j)` sort karta hai aur har `r` ke liye value `P[r] ^ x` aur `r` se chhote index wale pairs 2 binary searches se ginta hai: `O(n log n)`, phir bhi limit se bahut neeche. JavaScript ka `^` 32-bit integers par kaam karta hai, jo yahan safe hai kyunki har code 2^30 se chhota hai; ginti normal `Number` rehti hai, lagbhag 9 · 10^15 tak exact.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Har bulb par prefix XOR ka badalna, jo value wo dhoondhta hai, aur ginti ka badhna dekho.

[[visual:xor-stretches-dry-run]]

Prefix XOR 1, 5, 3, 0, 5, 5 chalta hai. Lookups 0, 1, 0, 1, 2 aur 2 pehle ke prefixes paate hain, to ginti 0, 1, 1, 2, 4, 6 badhti hai, aur program 6 print karta hai.

**Time complexity:** average me `O(n)`: 1 pass, aur har bulb hash map me 1 lookup aur 1 update karta hai. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` map operations hain, brute force ke lagbhag `2 · 10^10` steps ke saamne.

**Space complexity:** map ke liye `O(n)`, jo zyada se zyada `n + 1` alag prefix values rakhta hai. Codes 2^30 se chhote hain, to 2^30 size ka array option nahi, isliye map (ya sorting) sahi auzaar hai.

Dilchasp observations:

- **Prefix XOR prefix sum hi hai, `+` aur `-` ki jagah `^` ke saath.** Ye isliye chalta hai kyunki XOR khud ko kaat deta hai: `P[r] ^ P[l - 1]` bulb 1 se `l - 1` ko waise hi kaatta hai jaise `pre[r] - pre[l - 1]`.
- **"Property wale stretches gino" ban jaata hai "value wale pehle ke prefixes gino".** Map "kitne pehle ke prefixes `P[r] ^ x` ke barabar hain?" ka jawab `O(1)` me deta hai.
- **Shuruaati entry `{0: 1}` khaali prefix hai.** Ise bhoolo aur bulb 1 se har stretch kho jaata hai.
- **Pehle lookup, phir store.** Ye order pakka karta hai ki har stretch me kam se kam 1 bulb ho.
- **Chhoti values, badi ginti.** Prefixes 30 bits me aate hain; ginti ko 64 chahiye.

Humne kaise test kiya:

- Brute force, har stretch try karke, ne har chhota test check kiya.
- Samples aur bahut se random tests me bulb 1 se shuru hone wale matches hain, jo `{0: 1}` ke bina wala map pakadte hain.
- `x = 0` wale tests (saare zeros, har jagah same code, `1 2 3`) lookup se pehle `pre` store karna pakadte hain.
- 2 · 10^5 zero codes `x = 0` ke saath `20000100000` matches dete hain, jo `int` count pakadta hai.
- `x = 2^30 - 1` aur 0 aur 1 ke codes wale tests ka answer 0 hai.
- 2 · 10^5 bulb `O(n^2)` walk pakadte hain.

Aam galtiyan:

- Map ko `{0: 1}` ki jagah khaali shuru karna.
- `pre ^ x` dhoondhne se pehle `pre` store karna.
- Sum wale version se copy karke `pre - x` ya `x - pre` dhoondhna. XOR me partner `pre ^ x` hai.
- Ginti 32-bit `int` me rakhna.
- Java me `Long` keys ke saath `seen.put(0, 1)`, ya boxed `Long` values ko `==` se compare karna.

Is chapter ke related problems: `longest-zero-total-stretch` (wahi prefix-aur-map idea, par sabse lambe stretch ke liye, to map counts ki jagah pehle indexes rakhta hai), `stretches-divisible-by-k` (ginti, key `pre mod k` ke saath) aur `longest-all-even-letters` (phir prefix XOR, codes ki jagah 26 letter bits ka).

Interview follow-ups:

- **Agar ginti ki jagah XOR `x` wala sabse lamba stretch chahiye?** Map me count ki jagah har prefix value ka pehla index rakho, `{0: -1}` se shuru karo, aur `r - first[pre ^ x]` lo.
- **Agar codes 2^16 se chhote hon?** Tab prefix values bhi 2^16 se chhoti hain, aur 65536 counters ka seedha array map ki jagah le leta hai: tez aur bina hashing.
- **Agar XOR zyada se zyada `x` wale stretches ginne hon?** Barabari wale lookups ab kaam nahi karte. Prefixes ko binary trie me rakho aur har `r` ke liye use bit-bit chalo: `O(n · 30)`.
- **Agar sawaalon ke beech codes badal sakte hain?** Tab prefix XOR ko updates sambhalne wala structure chahiye, jaise XOR par Fenwick tree, aur ginti bahut mushkil ho jaati hai; wo alag problem hai.
- **Sort karke 2 pointers kyun nahi?** Bulbon ko sort karna stretches ko tod deta hai; sirf prefix values ko unke indexes ke saath sort karna jaankari bachata hai, jaise C solution karta hai.

**Revision card:** prefix XOR `P[r] ^ P[l - 1]`; `{0: 1}` se shuru map ke saath `pre ^ x` ke barabar pehle ke prefixes gino; pehle lookup, phir store; 64-bit ginti; `O(n)`.

**Prefix trick har us operation ke liye chalti hai jise undo kar sako: sums me ghatao, XOR me dobara XOR karo, aur hash map partners ginta hai.**
