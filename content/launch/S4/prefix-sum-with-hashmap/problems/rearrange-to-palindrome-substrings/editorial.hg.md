## Samasya

**`n` chhote letters ki string `s` di hai (lakdi ke letter blocks). Lagaatar blocks ke un stretches ko gino jinke letters ko rearrange karke palindrome banaya ja sake. Alag jagah ke stretches alag gine jaate hain. Ginti `2^31 - 1` se aage ja sakti hai.**

```
Input:
6
abaabc

Output:
13
```

6 akele blocks khud me palindrome hain. Phir aate hain `aa`, `aba`, `baa`, `aab`, `baab` aur `abaab` (jo `baaab` ban sakta hai), aur aakhir me `baabc`, jo `abcba` ban sakta hai. Ye 13 hai. `ab`, `abaa` ya poore `abaabc` jaise stretches me 2 letters odd baar aate hain, aur unke blocks ka koi bhi order dono taraf se ek jaisa nahi padha jaata.

## Samasya samjho

Seedha code par mat koodo. Ye chapter ki aakhri problem hai, aur ye chapter ki banayi har cheez use karti hai: prefixes, dekhi hui cheezon ka hash map, "longest" ki jagah ginti, aur pichhli problem ka parity mask. Ye 1 naya twist jodti hai: hum 1 prefix value nahi balki 27 values dekhte hain. Pehle shart dhyaan se padhte hain.

- **Stretch lagaatar blocks hain.** Blocks 2 se 5 ek stretch hain. Sirf block 2 aur block 5 nahi.
- **Stretch me kam se kam 1 block hai.** Khaali stretch kabhi nahi ginta.
- **Hum stretch ke blocks ka order badal sakte hain.** Stretch khud palindrome hona zaroori nahi. `aab` palindrome nahi hai, par uske blocks `aba` ki tarah rakhe ja sakte hain, isliye wo ginta hai.
- **Hum positions ginte hain, words nahi.** `zzzz` me stretch `zz` 3 baar aata hai (blocks 1-2, 2-3, 3-4), aur har ek ginta hai.
- **Jawab bahut bada ho sakta hai.** Sabse bure case me har stretch ginta hai, jo `n (n + 1) / 2` stretches hain.

> **Note:** Interview me pehle shabd "rearranged" ko ek chhote example se pakka karo: "to `aab` ginta hai kyunki wo `aba` ban sakta hai, chahe `aab` khud palindrome nahi?" Bahut log "palindromic substrings" sunte hain aur wo problem solve kar dete hain, jiska jawab alag hai (aur method alag aur mushkil). Sample 1 par palindromic substrings sirf 9 hain, 13 nahi.

Hal ka dhaancha, use jaanne se pehle:

```
read n and s -> count stretches whose letters can form a palindrome -> print the count (64-bit)
```

### Input ke baare me sawaal

- String kitni lambi hai? **1 se 2 · 10^5 tak.** Siron ke saare pairs lagbhag `2 · 10^10` pairs hain: bahut slow. Hume lagbhag O(n) guna ek chhota factor chahiye.
- Kaun se characters? **Sirf `a` se `z`, 26 letters.** Pichhli problem ki tarah, isse 1 integer letters ke poore set ko describe kar sakta hai.
- Kya string 1 hi letter baar baar ho sakti hai? **Haan.** Tab har stretch palindrome hai, aur jawab `n (n + 1) / 2` hai.
- Kya har letter alag ho sakta hai? **Haan,** jab `n ≤ 26`. Tab sirf `n` akele blocks ginte hain.

### Output ke baare me sawaal

- Kya print hota hai? **1 integer: ginti.**
- Sabse chhota possible jawab kya hai? **`n`,** kyunki har akela block ginta hai.
- Sabse bada kya hai? **`n (n + 1) / 2`.** `n = 2 · 10^5` ke liye ye 20000100000 hai. Sabse bada `int` 2147483647 hai, lagbhag 2.1 billion, isliye total ko C++ aur C me `long long` aur Java me `long` chahiye. Python ke integers kabhi overflow nahi hote, aur JavaScript ke numbers `2^53` tak exact hain, hamare total se bahut upar.

Ab hum kaam jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehla sawaal code ke baare me hai hi nahi: **letters ki ek thaili ko palindrome ki tarah kab lagaya ja sakta hai?**

Lambai `L` ka ek palindrome socho. Position 1 position `L` ke barabar honi chahiye, position 2 position `L - 1` ke barabar, aur aise hi aage. To letters milte julte pairs me aate hain, har taraf ek. Agar `L` odd hai, to beech me 1 position bachti hai, aur uska koi jodidaar nahi. To palindrome me **har letter even baar aata hai, zyada se zyada 1 letter ko chhod kar, jo beech wala hai.**

Ulta bhi kaam karta hai. Maan lo zyada se zyada 1 letter ka count odd hai. Har letter ki aadhi copies lo aur unhe left me kisi bhi order me rakho. Wahi letters ulte order me right me rakho. Agar 1 letter ka count odd hai, to uski aakhri copy beech me rakho. Ye theek hamare letters se bana palindrome hai.

Recipe ko kaam karte dekhne ke liye 1 haath se banate hain. Stretch `baabc` me `a` 2 baar, `b` 2 baar aur `c` ek baar hai. `a` ki copies ka aadha 1 `a` hai, `b` ki copies ka aadha 1 `b`: left me `ab` rakho. Right me uska mirror: `ba`. Odd letter `c` beech me jaata hai. Result `abcba` hai, theek 5 blocks se bana palindrome. Ab `abaabc` try karo: `a` 3 baar, `b` 2 baar, `c` ek baar. `a` aur `c` dono odd hain. Hum koi bhi order chunein, unme se 1 ko beech ke alawa kahin baithna padega bina doosri taraf jodidaar ke, isliye koi palindrome possible nahi.

To niyam simple hai: **stretch tabhi mirror-ready hai jab usme zyada se zyada 1 letter odd baar aaye.** Pichhli problem ki tarah phir sirf parities maayne rakhti hain. Farak ye hai ki "0 odd" ki jagah "zyada se zyada 1 odd".

Kuch inputs haath se solve karte hain. Aage aane wale har idea ko inhi par test karenge.

**Example 1:** Sample 1, `s = abaabc` → `13`.

**Kyun ye example?** Isme 0 odd letters wale stretches hain (`aa`, `baab`), theek 1 odd letter wale stretches hain (`aba`, `aab`, `abaab`, akele blocks), aur 1 chaunkane wala stretch, `baabc`, jo palindrome jaisa bilkul nahi dikhta par `abcba` ban sakta hai. Jo hal inme se koi bhi kism chhod de wo alag number deta hai.

**Example 2:** Sample 2, `s = abc` → `3`.

**Kyun ye example?** Sirf akele blocks ginte hain. Ye sabse chhota jawab, `n`, check karta hai, aur us hal ko pakadta hai jo sirf har letter even wale stretches ginta hai: wo 0 print karta hai.

**Example 3:** Sample 3, `s = zzzz` → `10`.

**Kyun ye example?** Har stretch ginta hai: `4 + 3 + 2 + 1 = 10`. Yahi string `2 · 10^5` blocks ke saath 20000100000 deti hai, to ye us test ki shakal hai jo `int` total todta hai. Ye letter `z` bhi use karta hai, bit 25, sabse uncha bit.

**Example 4:** `s = aabb` → `9`.

**Kyun ye example?** 4 akele, `aa`, `bb`, `aab`, `abb` aur `aabb`. Yahan `aab` aur `abb` me theek 1 odd letter hai, aur `aabb` me koi nahi. Beech wala stretch `ab` nahi ginta.

**Example 5:** `s = abcabc` → `9`.

**Kyun ye example?** Yahan chhote stretches fail hote hain: lambai 2, 3 ya 4 ka koi stretch nahi ginta. Par lambe stretches `abcab`, `bcabc` aur poora `abcabc` ginte hain. `abcabc` ke sirf 6 stretches likhe hue roop me palindrome hain (akele wale), isliye "palindromic substrings" ginna 9 nahi, 6 deta hai.

Ab Example 1 ko haath se, tareeke se gino: har end `r` ke liye, block `r` par khatam hone wale stretches list karo, har ek ke odd baar aane wale letters ke set ke saath.

- Block 1 par end (`a`): `a` → odd `{a}`. 1 odd letter: **ginta hai.** 1 stretch.
- Block 2 par end (`b`): `b` → `{b}` ginta hai; `ab` → `{a, b}` nahi. 1 stretch.
- Block 3 par end (`a`): `a` ginta hai; `ba` → `{a, b}` nahi; `aba` → `{b}` ginta hai. 2 stretches.
- Block 4 par end (`a`): `a` ginta hai; `aa` → `{}` ginta hai; `baa` → `{b}` ginta hai; `abaa` → `{a, b}` nahi. 3 stretches.
- Block 5 par end (`b`): `b` ginta hai; `ab` nahi; `aab` → `{b}` ginta hai; `baab` → `{}` ginta hai; `abaab` → `{a}` ginta hai. 4 stretches.
- Block 6 par end (`c`): `c` ginta hai; `bc`, `abc`, `aabc` nahi; `baabc` → `{c}` ginta hai; `abaabc` → `{a, c}` nahi. 2 stretches.

Total: `1 + 1 + 2 + 3 + 4 + 2 = 13`. 

Ab prefixes dekho. `abaabc` ke har prefix ka odd set likho: khaali prefix `{}`, phir `{a}`, `{a, b}`, `{b}`, `{a, b}`, `{a}`, `{a, c}`. Block `l + 1` se block `r` tak ke stretch ka odd set wo letters hain jinki parity prefix `l` aur prefix `r` ke beech badli: 2 sets ka **symmetric difference**, jo masks ke liye XOR hai. Jaise, prefix 1 `{a}` hai aur prefix 5 `{a}` hai: barabar, to blocks 2 se 5, `baab`, me koi odd letter nahi. Prefix 1 `{a}` hai aur prefix 6 `{a, c}` hai: ye sirf `c` me alag hain, to blocks 2 se 6, `baabc`, me theek 1 odd letter hai, `c`.

Observations:

- **Stretch tabhi ginta hai jab uske odd set me 0 ya 1 letters hon.**
- **Stretch ka odd set uske aas paas ke 2 prefixes ke masks ka XOR hai.** Ye pichhli problem ka idea hai.
- **"0 ya 1 letters" matlab 2 prefix masks barabar hain, ya theek 1 bit me alag hain.**
- **Fixed end ke liye, matching start ke sirf 27 masks ho sakte hain:** current mask khud, aur current mask jiske 26 bits me se 1 flip hua ho.

### Galat mod: likhe hue palindromes ginna

Kaam ko jaldi padhne par lagta hai "palindromic substrings gino". Wo ek classic problem hai jiske apne methods hain (har centre ke aas paas failana), isliye usi ki taraf haath badhana lalchata hai. Ise Example 5, `abcabc`, par chalao: palindromic substrings sirf 6 akele blocks hain, to ye **6 print karta hai. Par ye galat jawab hai!** Stretches `abcab`, `bcabc` aur `abcabc` likhe hue roop me palindrome nahi, par unke blocks `abcba`, `bcacb` aur `abccba` me rearrange ho sakte hain. Jawab 9 hai.

**Seekh: verb padho.** "Rearrange karke ban sake" stretch ke andar ka order phenk deta hai aur sirf uske letters ke counts rakhta hai. Jab andar ka order maayne nahi rakhta, to counts aur unki parities dekhni chahiye, aur prefix tricks possible ho jaati hain.

### Doosra galat mod: sirf barabar masks

Pichhli problem ne sikhaya: "stretch me har letter even tabhi hai jab uske 2 prefix masks barabar hon". To agla lalchane wala idea use dobara use karna hai: `count[mask]` rakho, aur har block par `count[mask]` jodo, same mask wale pehle ke prefixes ki ginti.

Ise Example 2, `abc`, par chalao. Prefix masks 0, phir `{a}`, `{a, b}`, `{a, b, c}` hain. Saare 4 alag hain, to ye **0 print karta hai. Par ye galat jawab hai!** 3 akele blocks ginte hain. Example 1 par ye sirf `aa` aur `baab` dhoondhta hai aur 13 ki jagah 2 print karta hai.

**Seekh: barabar masks 0 odd letters wale stretches dete hain; theek 1 odd letter wale stretches ko 1 bit me alag masks chahiye.** Har odd-length palindrome, har akele block samet, wahin rehta hai.

### Brute force

Sabse seedha sahi idea: har stretch try karo. Start `l` fix karo, `r` badhao, parity mask rakho, aur test karo ki usme zyada se zyada 1 bit set hai ya nahi.

"Zyada se zyada 1 bit set" ka ek saaf test hai: `mask & (mask - 1)` `mask` ka sabse neeche wala set bit hata deta hai, to wo theek tab 0 hai jab `mask` me 0 ya 1 bits set the.

```
total = 0
for l = 0 .. n - 1:
    mask = 0
    for r = l .. n - 1:
        mask ^= 1 << s[r]
        if (mask & (mask - 1)) == 0:
            total += 1
print total
```

Ye saaf sahi hai: har stretch ek baar check hota hai, aur mask theek uska odd set hai.

Kitna slow hai? `n = 2 · 10^5` ke liye lagbhag `n^2 / 2 = 2 · 10^10` stretches, har ek par kuch operations. Hamara C++ version large tests par 15 seconds se zyada chalta hai, jabki limit 1 second hai. Jo version 26 counts rakhta hai aur har stretch par un par loop karta hai wo lagbhag 26 guna aur slow hai.

Check pehle se O(1) hai. Barbaadi siron ke saare pairs try karne me hai. Hume har end ko ek baar sambhalna hai aur uske saare acche starts ek saath dhoondhne hain.

### Optimal

Observations ko ek method me badalte hain.

**Step 1: prefix masks.** Pichhli problem ki tarah, khaali prefix ke liye `mask[0] = 0`, aur `mask[i + 1] = mask[i] ^ (1 << s[i])`. `mask[i]` ka bit `c` 1 hai jab letter `c` pehle `i` blocks me odd baar aata hai.

**Step 2: 2 prefixes par shart.** Blocks `l + 1` se `r` tak ke stretch (0-based indices `l` se `r - 1`) ka odd set `mask[r] ^ mask[l]` hai. Wo tab mirror-ready hai jab wo XOR 0 ya ek akela bit ho. To:

- `mask[l] == mask[r]`, ya
- 0 se 25 tak kisi letter `b` ke liye `mask[l] == mask[r] ^ (1 << b)`.

**Step 3: gino, dhoondho mat.** Blocks ko left se right chalo. `count[m]` rakho: ab tak dekhe prefixes me se kitno ka mask `m` hai. Current block par, uska bit flip hone ke baad, yahan khatam hone wale mirror-ready stretches theek wo pehle ke prefixes hain jinka mask un 27 values me se ek hai. To hum jodte hain:

```
count[mask] + count[mask ^ (1 << 0)] + count[mask ^ (1 << 1)] + ... + count[mask ^ (1 << 25)]
```

Phir current prefix ko counts me jodte hain, `count[mask]++`, taaki baad ke blocks use use kar sakein.

**Step 4: khaali prefix.** Lambai 0 ke prefix ka mask 0 hai, aur use pehle block se pehle ek baar ginna zaroori hai: `count[0] = 1`. Ye block 1 se shuru hone wale har stretch ki jagah khada hai. Iske bina pehla akela block kabhi nahi gina jaata, aur na hi block 1 se shuru hone wala kuch aur.

Code me:

```
count = {0: 1}
mask = 0, total = 0
for i = 0 .. n - 1:
    mask ^= 1 << s[i]
    total += count[mask]
    for b = 0 .. 25:
        total += count[mask ^ (1 << b)]
    count[mask] += 1
print total
```

**Kya kuch do baar gina jaata hai?** Har pehle ke prefix ka 1 mask hai. Jo 27 masks hum dekhte hain wo sab ek doosre se alag hain: bit `b` flip karna har `b` ke liye alag number deta hai, aur unme se koi `mask` khud ke barabar nahi. To har pehle ka prefix 27 lookups me se zyada se zyada 1 se match karta hai, aur yahan khatam hone wala har mirror-ready stretch theek ek baar gina jaata hai. Alag ends par stretches waise bhi alag hain.

**Kya kuch chhoot jaata hai?** Index `l` se index `r` tak ke mirror-ready stretch ka `mask[l]` `mask[r + 1]` ke barabar ya usse 1 bit door hai. Jab loop `i = r` par hai, prefix `l` pehle hi counts me jud chuka hai (wo pehle ka prefix hai, ya shuru me gina khaali prefix), isliye uska mask 27 lookups me se 1 me hai. To wo gina jaata hai.

**Pehle indices ki jagah counts kyun?** Pichhli problem me hume sabse lamba stretch chahiye tha, isliye har mask ke liye sirf sabse pehla prefix maayne rakhta tha, aur hum uska index store karte the. Yahan hume har stretch chahiye, isliye matching mask wala har pehle ka prefix maayne rakhta hai, aur hum store karte hain ki wo kitne hain. Dono problems me map ki keys same hain; sirf values badalti hain. Ye lesson wala bantwara hai: "longest: pehli occurrence rakho" aur "count: kitne hain wo rakho".

**Loop ke andar order maayne rakhta hai.** Hum pehle lookup karte hain aur uske baad hi `count[mask]++`. Agar pehle badhate, to lookup `count[mask]` current prefix ko bhi dhoondh leta, jo block `i + 1` se block `i` tak ke khaali stretch ki jagah hai, aur har block 1 zyada jodta.

Example 1, `abaabc`, par chalte hain, `a, b, c` bits 1, 2 aur 4 ke saath. `same` `count[mask]` hai, aur `one_odd` 26 flipped masks ka jod hai.

| i | block | mask | same | 1 bit door ke dekhe hue masks | one_odd | joda | total |
|---|---|---|---|---|---|---|---|
| start | - | 0 | - | - | - | - | 0 |
| 0 | a | 1 | 0 | 0 (ek baar) | 1 | 1 | 1 |
| 1 | b | 3 | 0 | 1 (ek baar) | 1 | 1 | 2 |
| 2 | a | 2 | 0 | 3 (ek baar), 0 (ek baar) | 2 | 2 | 4 |
| 3 | a | 3 | 1 | 2 (ek baar), 1 (ek baar) | 2 | 3 | 7 |
| 4 | b | 1 | 1 | 0 (ek baar), 3 (do baar) | 3 | 4 | 11 |
| 5 | c | 5 | 0 | 1 (do baar) | 2 | 2 | 13 |

Rows ko haath wali ginti se milao. `i = 3` (block 4) par 3 stretches hain `aa` (barabar mask 3, block 2 ke baad wale prefix se), `a` aur `baa` (masks 2 aur 1, 1 bit door). `i = 4` (block 5) par 4 stretches hain `baab` (barabar mask 1, block 1 ke baad wale prefix se), `abaab` (mask 0, khaali prefix), aur `aab` aur `b` (mask 3, do baar dekha: block 2 ke baad aur block 4 ke baad). `i = 5` (block 6) par mask 5 hai, jo `{a, c}` hai; `c` flip karne par 1 milta hai, do baar dekha, block 1 ke baad aur block 5 ke baad: stretches `baabc` aur `c`. Total 13 hai.

Example 2, `abc`: masks 1, 3, 7. Har block par pichhla prefix theek 1 bit door hai (block ka apna letter), aur kuch aur match nahi karta. To har block 1 jodta hai, aur total 3 hai: akele wale.

13 ko 2 kismon me baantna madad karta hai. "Barabar mask" lookups ne 2 stretches dhoondhe, `aa` aur `baab`, dono even lambai ke, har letter even. "1 bit door" lookups ne baaki 11 dhoondhe, sab odd lambai ke: 6 akele, `aba`, `baa`, `aab`, `abaab` aur `baabc`. Ye bantwara sanyog nahi, jaise aakhir ke observations samjhaate hain.

Example 3, `zzzz`: masks `1 << 25` aur 0 ke beech badalte hain. Block `i + 1` par har pehle ke prefix ka mask ya to same hai ya 1 bit door (bit 25), to saare `i + 1` pehle ke prefixes match karte hain. Total `1 + 2 + 3 + 4 = 10` hai. `n = 2 · 10^5` ke liye yahi pattern `1 + 2 + ... + n` jodta hai, jo 20000100000 hai.

**C++.**

```cpp
unordered_map<int, int> seen;
seen.reserve(2 * n + 2);
seen[0] = 1;
int mask = 0;
long long total = 0;
for (int i = 0; i < n; i++) {
    mask ^= 1 << (s[i] - 'a');
    auto it = seen.find(mask);
    if (it != seen.end()) total += it->second;
    for (int b = 0; b < 26; b++) {
        auto jt = seen.find(mask ^ (1 << b));
        if (jt != seen.end()) total += jt->second;
    }
    seen[mask]++;
}
cout << total << '\n';
```

`total` `long long` hai. Map ke andar ke counts `int` me fit hote hain, kyunki koi mask `n + 1` se zyada baar nahi dikhta. 27 lookups ke liye hum `find` use karte hain, taaki missing mask insert na ho; har block par 26 khaali entries daalna map ko 27 guna bada aur bahut slow bana deta. Aakhir me `seen[mask]++` theek hai, kyunki wo mask waise bhi map me hona chahiye.

**Java.**

```java
HashMap<Integer, Integer> seen = new HashMap<>(2 * n + 2);
seen.put(0, 1);
int mask = 0;
long total = 0;
for (int i = 0; i < n; i++) {
    mask ^= 1 << (s.charAt(i) - 'a');
    total += seen.getOrDefault(mask, 0);
    for (int b = 0; b < 26; b++) {
        total += seen.getOrDefault(mask ^ (1 << b), 0);
    }
    seen.merge(mask, 1, Integer::sum);
}
System.out.println(total);
```

`total` `long` hai; `getOrDefault` se aaye `int` ko `long` me jodna 64 bits me hota hai. Agar `total` `int` hota, to line `total += ...` bina warning compile hoti aur chupchaap 2147483647 ke aage wrap ho jaati. `merge(mask, 1, Integer::sum)` count me 1 jodta hai, ya mask naya ho to 1 rakhta hai.

**27 lookups ko sasta banana.** Jo string sirf kuch letters use karti hai, usme 26 flipped masks me se zyadatar kabhi aa hi nahi sakte, kyunki unka flipped bit us letter ka hai jo string me nahi hai. Shuru me ek baar aane wale letters ikattha karke sirf unhi bits ko flip kar sakte ho. Ye sabse bura case nahi badalta, saare 26 letters wali string, par kam letters wali strings ko tez kar deta hai. Hamare references saafi ke liye saare 26 rakhte hain, aur wo kaafi tez hain: lagbhag `27 · 2 · 10^5 = 5.4 · 10^6` lookups.

> **Note:** Pichhli problem se is problem tak ka kadam ek general trick hai: jab 2 prefixes par shart "barabar" nahi balki "paas" ho, to current prefix ke "paas" ginne wali har cheez list karo aur har ek ko dekho. Ye tab kaam karta hai jab wo list chhoti ho. Yahan "paas" matlab "zyada se zyada 1 bit me alag", aur list me 27 entries hain. Agar shart "zyada se zyada 2 odd letters" hoti, to list me `1 + 26 + 325 = 352` entries hoti, jo phir bhi theek hai.

**Complexity boxes.** Brute force O(n^2) hai. Centres ke aas paas failana likhe hue palindromes ginta hai, jo galat problem hai. Sliding window lagu nahi hota, kyunki jo stretch mirror-ready nahi wo badhne se mirror-ready ban sakta hai (`ab` → `aba`). Har block par 27 lookups ke saath prefix masks hash map se O(27 · n) time dete hain, aur kyunki har block padhna hi hai, itna hi kaafi hai.

## Code likho

Agar 27 lookups saaf hain, to code chhota hai. Pehle sanity checks:

- Kya map khaali prefix ke liye `count[0] = 1` se shuru hota hai?
- Kya har block theek 1 bit flip karta hai, `1 << (letter - 'a')`?
- Kya hum `count[mask]` aur saare 26 `count[mask ^ (1 << b)]` jodte hain, aur uske baad hi `count[mask]` badhate hain?
- Kya total 64-bit integer hai, aur har jod 64 bits me hota hai?
- Kya lookups missing masks insert karne se bachte hain?
- Kya akela block 1 deta hai, `aa` 3 deta hai, aur `ab` 2 deta hai?

**Total aur uska type.** Stretches ki ginti hi akela bada number hai. Masks `2^26` se neeche rehte hain, map ke counts zyada se zyada `n + 1` rehte hain, par saare blocks par unka jod `n (n + 1) / 2` tak pahunch sakta hai. C++ aur C me `long long` use karo aur `%lld` se print karo; Java me `long` use karo. `int same = ...; total += same * something;` jaise expression se bacho jahan product jodne se pehle `int` me banta hai; hamara code sirf jodta hai, isliye aisa nahi hota.

**C++ me `find` versus `[]`.** Missing key par `seen[mask ^ (1 << b)]` use count 0 ke saath insert kar deta hai. Jawab sahi rehta hai, par map har block par 26 entries tak badhta hai, kul milakar 5 million se zyada entries, aur program slow aur memory khaane wala ban jaata hai. Lookups ke liye `find` (ya `count` ke baad `at`) use karo.

**Haath se check karne ke chhote jawab.** Kisi bhi stress test se pehle ye 5 inputs chalao aur un numbers se milao jo tum kaagaz par gin sakte ho:

| input | jawab | kyun |
|---|---|---|
| `a` | 1 | akela block |
| `ab` | 2 | 2 akele; `ab` me 2 odd letters |
| `aa` | 3 | 2 akele aur `aa` |
| `aba` | 4 | 3 akele aur `aba`; `ab` aur `ba` fail |
| `aabb` | 9 | 4 akele, `aa`, `bb`, `aab`, `abb`, `aabb` |

Agar `a` 2 deta hai, to current prefix khud ke saath gina ja raha hai. Agar `a` 0 deta hai, to `count[0] = 1` missing hai. Agar `aa` 1 deta hai, to sirf barabar masks gine ja rahe hain. Ye 5 lines koi stress loop likhne se pehle hi zyadatar bugs pakad leti hain.

**Input ke baare me.** 1 number aur `2 · 10^5` letters tak ka 1 word. C++ me `ios::sync_with_stdio(false)` ke saath `cin >> n >> s` ise ek baar me padh leta hai. Java me `In` class ka `next()` poora word 1 token ki tarah deta hai. Python me `sys.stdin.buffer.read().split()` number aur word deta hai.

**Ise brute force ke saath test karo.** 2 ya 3 letters par 12 tak lambai ki random strings wala stress loop missing `count[0] = 1`, bhoola hua neighbour lookup aur "lookup se pehle badhana" bug kuch hi koshishon me pakad leta hai. Phir 1 bada test chalao jisme ek letter `2 · 10^5` baar ho: jawab 20000100000 hona chahiye. Agar ye negative number ya 2 billion ke paas kuch print kare, to total 32-bit hai.

Bug hone par aisa stress loop kya dikhata hai, ye dekho. Maan lo program lookups se pehle `count[mask]` badhata hai. String `a` par brute force 1 print karta hai. Program bit 1 flip karta hai, `count[1] = 1` set karta hai, phir `count[1]` dekhta hai, 1 paata hai, aur `count[0]` (1 bit door) dekhta hai, phir 1 paata hai: ye 2 print karta hai. Extra 1 khaali stretch hai. 1-letter input par hi bug dikh jaata hai, isliye minimal tests rakhna faayde ka hai.

**C version alag kya karta hai.** C me hash map nahi, isliye C reference ek chhoti open-addressing table banata hai, pichhli problem wali hi: 2 ki power size, kam se kam `2 (n + 1)`, khaali slots `-1` se mark, aur linear probing. Ek helper `count_of(key)` stored count ya 0 lautata hai, aur kabhi insert nahi karta. Har block ka sirf aakhri step current mask insert karta hai.

**JavaScript version kya karta hai.** Wo mask se count tak ka `Map` use karta hai. Total ek aam number hai, jo 64-bit floating-point value hai; wo `2^53` tak har integer exact rakhta hai, aur hamara sabse bada total, lagbhag `2 · 10^10`, usse bahut neeche hai. Wo total ko `String(total)` se print karta hai taaki wo kabhi exponent form me na dikhe.

[[code-tabs]]

C++ aur Java code upar wale loop ko line dar line follow karte hain, mask se count tak ke hash map aur 64-bit total ke saath. Python version 26 single-bit values ki list `flips` rakhta hai aur ek `dict` jiska `get` method local naam me save hai, jo har block ke 27 lookups ko tez banata hai: `n = 2 · 10^5` par wo ek second se kaafi kam me chalta hai.

## Jaancho aur seekho

Sample 1 par code chalate hain. Har block ke liye current mask dikhega, kitne pehle ke prefixes ka mask same hai, kitne 1 bit door hain, aur chalta hua total.

[[visual:mirror-mask-dry-run]]

Blocks 1, 1, 2, 3, 4 aur 2 stretches jodte hain. Block 4 pehla hai jiska barabar mask hai (`aa`), block 5 ke paas barabar mask (`baab`) aur 1 bit door khaali prefix (`abaab`) dono hain, aur block 6 `baabc` ko us mask se dhoondhta hai jo sirf `c` me alag hai. Total 13 print hota hai.

**Time complexity:** O(27 · n). Har block 1 XOR, 27 hash lookups aur 1 update karta hai, sab average O(1). `n = 2 · 10^5` ke liye ye lagbhag `5.4 · 10^6` lookups hain, brute force ke lagbhag `2 · 10^10` steps ke muqable.

**Space complexity:** map ke liye O(n), jo zyada se zyada `n + 1` alag masks rakhta hai, aur string ke liye O(n).

Dilchasp observations:

- **Palindrome ek parity ka sawaal hai.** Har letter even, beech wale zyada se zyada 1 ko chhod kar. Stretch ke andar ka order maayne nahi rakhta, isliye counts aur parities kaafi hain.
- **"Barabar" ki jagah "paas".** "2 prefix values barabar" wale stretches ginna chapter ka pattern hai. Yahan 2 values barabar ya 1 bit door honi chahiye, isliye hum neighbours ki chhoti list dekhte hain.
- **Neighbours kabhi overlap nahi karte.** Current mask aur uske 26 one-bit flips 27 alag numbers hain, isliye koi stretch do baar nahi gina jaata.
- **Even-length mirror-ready stretches "barabar" case hain, odd-length wale "1 bit" case.** 0 odd letters wale stretch ki lambai even hai; theek 1 odd letter wale stretch ki lambai odd hai.
- **`mask & (mask - 1) == 0` aur "27 lookups" ek hi test hain, 2 taraf se dekhe hue.** Brute force ek baar me 1 stretch test karta hai: kya uska XOR 0 ya 2 ki power hai? Tez method ise ulat deta hai: current end ke liye, kaun se pehle ke masks XOR ko 0 ya 2 ki power banayenge? Wo theek 27 hain, isliye wo har pehle ke prefix se current ke baare me poochhne ki jagah map se un har ek ke baare me poochhta hai.
- **Khaali prefix bas ek aur prefix hai.** Use shuru me ek baar ginna hi block 1 se shuru hone wale stretches ko baaki har stretch jaise lookups se dhoondhne deta hai, loop me bina kisi special case ke.
- **Jawab hamesha kam se kam `n` hai.** Har akela block 1-letter palindrome hai, jo 1 bit door mask (uska apna letter) se milta hai.

**Jawab kitne bade hote hain?** Ye bahut had tak is par depend karta hai ki string kitne alag letters use karti hai. 1 letter ke saath har stretch ginta hai, `n (n + 1) / 2`. 2 letters ke saath sirf 4 masks hain, aur 4 possible XORs me se 3 (0, `a` bit aur `b` bit) acche hain, to lagbhag 4 me se 3 stretches ginte hain: `n = 2 · 10^5` ke saath 2 letters wale hamare random test ka jawab lagbhag `1.5 · 10^10` hai. 26 letters ke saath 2 random prefixes ke masks kam hi barabar ya lagbhag barabar hote hain, isliye jawab `n` se thoda hi upar hai. Tests saari 3 haalaton ko cover karte hain, kyunki har ek alag hissa dabaata hai: bade totals `int` todte hain, aur bahut letters wali strings 27 me se zyadatar lookups ko miss karwati hain.

Humne kaise test kiya:

- Brute force ne, har stretch try karke, har chhota test check kiya.
- `abc` aur alphabet ek baar (sirf akele) sirf barabar masks ginna pakadte hain.
- `abcabc` aur `aabb` likhe hue palindromes ginna pakadte hain.
- Har sample me block 1 se shuru hone wale acche stretches hain, kam se kam pehla block khud, jo missing `count[0] = 1` pakadta hai.
- 1 letter `2 · 10^5` baar (jawab 20000100000), aur 2 ya 3 letters wali random strings (jawab `10^10` se upar) `int` total pakadti hain.
- `zz`, jo bit 25 use karta hai, sabse uncha bit check karta hai.
- Chhote random palindromes se, words ke baad unke ulte se, aur 1 letter ki runs se bani strings dono kismon ke bahut mirror-ready stretches deti hain.
- `2 · 10^5` blocks ki strings O(n^2) brute force pakadti hain.

Aam galtiyan:

- Sirf barabar masks ginna, jo har odd-length stretch chhod deta hai, akele blocks bhi.
- `count[0] = 1` bhoolna, jo block 1 se shuru hone wala har stretch kho deta hai.
- Lookups se pehle `count[mask]` badhana, jo har block par khaali stretch gin leta hai.
- Total ko 32-bit `int` me rakhna.
- C++ me `[]` se lookup karna, jo millions khaali entries daal deta hai.
- "Stretches gino jo rearrange hokar palindrome ban sakein" ki jagah "palindromic substrings gino" solve karna.

Is chapter ki related problems: `longest-all-even-letters` (wahi masks, par sirf barabar masks, aur ginti ki jagah sabse lamba stretch), `xor-target-stretches` (XOR prefixes aur counts ka map), `equal-vowel-consonant-stretches` (barabar prefix values ginna) aur `count-equal-three-letters` (zyada amir prefix key, differences ka ek pair).

Interview follow-ups:

- **Agar zyada se zyada `k` letters odd ho sakte hain?** Current mask se `k` bit flips ke andar har mask dekho: har block par `1 + 26 + C(26, 2) + ... + C(26, k)` lookups. `k = 2` ke liye ye 352 hai, abhi bhi theek; bade `k` ke liye ye tezi se badhta hai, aur doosre ideas chahiye.
- **Agar sirf theek 1 odd letter wale stretches chahiye?** `count[mask]` lookup hata do aur 26 flipped wale rakho. Sample 1 par ye 11 deta hai, odd-length stretches. Ulta flips hatane par 2 milta hai, even-length wale, jo pichhli problem ka count version hai.
- **Agar sabse lamba mirror-ready stretch chahiye?** Count ki jagah har mask ka pehla index store karo. Har block par current mask aur uske 26 neighbours ke pehle index dekho, aur sabse pehla lo. Ye phir O(27 · n) hai.
- **Agar string me uppercase letters aur digits bhi ho sakte hain?** 62 symbols ko 62-bit mask chahiye, to mask ke liye C++ me `long long` aur Java me `long` use karo, bits ke liye `1LL << b` aur `1L << b`, aur har block par 63 lookups.
- **Agar bahut saare sawaal hon, har ek string ki range `[L, R]` ke baare me: uske andar kitne mirror-ready stretches hain?** Ye bahut mushkil hai; isme queries ki offline processing chahiye, jaise unhe sort karke Mo's algorithm jaisi technique use karna, wahi 27-neighbour update ke saath. Bolo ki single-string version iska building block hai.
- **Map ki jagah size `2^26` ka array kyun nahi?** `int` counts ke liye wo 256 MB lega, poori memory limit. Zyada se zyada `n + 1` keys wala map bahut chhota hai. `n + 1` masks ko sort karke compress karna bhi kaam karta hai, par tab har neighbour lookup ko binary search chahiye.

**Revision card:** stretch tabhi palindrome ban sakta hai jab zyada se zyada 1 letter odd ho; prefix parity mask rakho; har block par current mask aur uske 26 one-bit neighbours ke counts jodo, phir current mask gino; `count[0] = 1` se shuru karo; total 64 bits me; O(27 · n).

**Jab 2 prefixes ke beech shart "barabar" ki jagah "lagbhag barabar" ho, to wo kuch values list karo jo lagbhag barabar ginti hain aur har ek ko dekho: counts ka hash map phir bhi saara kaam karta hai, har neighbour par ek baar.**
