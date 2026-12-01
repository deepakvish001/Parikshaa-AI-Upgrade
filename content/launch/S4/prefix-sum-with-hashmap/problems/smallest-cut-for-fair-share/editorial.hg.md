## Samasya

**Ek stall ne `n` dinon me jo notes `a[1..n]` liye wo aur partners ki ginti `p` di hai. Lagaataar dinon ke 1 stretch ke notes de do taaki bache notes `p` se divisible hon. Aise sabse chhote stretch ki length print karo, `0` agar total pehle se divisible hai, aur `-1` agar sirf poora array (ya kuch bhi nahi) kaam karta.**

```
Input:
6 7
5 8 5 3 8 1

Output:
2
```

Total `5 + 8 + 5 + 3 + 8 + 1 = 30` hai, aur `30 = 4 · 7 + 2`. Din 5 se 6 dene par `8 + 1 = 9` notes hat-te hain aur `21 = 3 · 7` bachte hain, to 7 partners me se har ek ko 3 notes milte hain. Koi akela din kaam nahi karta, to jawab 2 hai.

## Samasya samjho

Turant code par mat koodo. Jaldi me padhne par lagta hai "shortest subarray", aur haath sliding window ki taraf jaata hai. Pehle theek-theek bolo ki kya poochha gaya hai, tukda tukda.

- **Total `T`.** `T = a[1] + ... + a[n]`, saare dinon ke notes.
- **Cut.** Hum 1 stretch `a[l..r]` hatate hain jiska sum `s` hai. Bacha hua `T - s` hai.
- **Lakshya.** `T - s` ko `p` se divisible hona chahiye. Jo stretches ye karte hain unme se hume **sabse chhota** chahiye, aur hum sirf uski length print karte hain.
- **2 khaas niyam.** Agar `T` pehle se `p` se divisible hai, to hum kuch nahi hatate aur `0` print karte hain. Warna stretch khaali nahi hai, aur wo **saare `n` din nahi ho sakta**. Agar koi chhota stretch kaam nahi karta, to hum `-1` print karte hain.

Aakhri niyam aasaani se chhoot jaata hai. Saare `n` din hatane par hamesha 0 notes bachte hain, aur 0 har `p` se divisible hai, to is niyam ke bina jawab kabhi `-1` nahi hota. Partners mana karte hain: kuch nahi ka hissa, hissa nahi hai.

> **Note:** Interview me kuch bhi design karne se pehle kone ke niyam poochho: "Kya main kuch nahi hata sakta? Kya sab kuch hata sakta hoon? Agar kuch kaam na kare to kya print karun?" Har jawab code ki 1 line badalta hai, aur galat andaaza tests ka poora group fail kar deta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, p and a[1..n] -> need = T mod p -> if need == 0 print 0
-> one pass over the days with a map -> print the best length or -1
```

### Input ke sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Kitne partners? **1 se 10^9 tak.** `p = 1` par har total divisible hai, to jawab hamesha 0 hai.
- Ek din kitna bada? **1 se 10^9 notes tak.** Har din positive hai. Koi zero nahi, koi negative value nahi.
- Kya `p` total se bada ho sakta hai? **Haan.** Tab stretch tabhi kaam karta hai jab usme theek `T` notes hon, jo poora array hai, to jawab `-1` hai (jab tak `T` divisible na ho, jo `0 < T < p` me ho hi nahi sakta).

### Output ke sawaal

- Theek-theek kya print hota hai? **1 number: 1 se `n - 1` tak ki length, ya `0`, ya `-1`.** Din khud kabhi nahi.
- Agar sabse chhoti length ke 2 stretches dono kaam karein? **Length ek baar print karo.** Wo same number hai.
- Sums kitne bade ho sakte hain? Total zyada se zyada `2 · 10^5 · 10^9 = 2 · 10^14` hai. **Iske liye 64 bits chahiye:** C++ me `long long`, Java me `long`. `10^9` notes ke 3 din bhi `2^31 - 1 = 2,147,483,647` paar kar jaate hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch inputs haath se hal karte hain.

**Example 1:** `n = 6`, `p = 7`, `a = 5 8 5 3 8 1` → `2`.

**Kyun ye example?** Iska jawab 2 hai, 1 nahi, to hume 1 din se lambe stretches dekhne padte hain. Isme ek jaal bhi chhupa hai: 2 alag stretches kaam karte hain (din 2 se 4 aur din 5 se 6), aur ek laaparwaah tareeka sirf lamba wala dhoondhta hai. Hum is par waapas aayenge.

**Example 2:** `n = 3`, `p = 5`, `a = 4 4 4` → `-1`.

**Kyun ye example?** Total 12 hai, remainder 2. 1 din 4 hatata hai, 2 din 8 hatate hain (remainder 3). Sirf saare 3 din 12 hatate hain, aur wo allowed nahi. Ye "poora array nahi" wala niyam test karta hai.

**Example 3:** `n = 4`, `p = 10`, `a = 25 30 15 30` → `0`.

**Kyun ye example?** Total 100 pehle se divisible hai. Kuch nahi hat-ta, aur jawab 0 hai, 1 nahi. Jo hal hamesha kuch na kuch hatata hai wo isme galat hota hai.

**Example 4:** `n = 5`, `p = 4`, `a = 4 4 4 4 1` → `1`.

**Kyun ye example?** Total 17 hai, remainder 1, aur akele aakhri din me 1 note hai. Cut array ke bilkul ant me baitha hai, aur wo ek hi din hai.

Chalo din 1 se shuru karte hain aur Example 1 ko seedhe tareeke se haath se hal karte hain. `T = 30`, aur `30 mod 7 = 2`. `s` notes hatane par `30 - s` bachta hai, aur hume wo 7 se divisible chahiye.

Length 1, ek din ek baar me:

- Din 1: `30 - 5 = 25`, aur `25 mod 7 = 4`. Nahi.
- Din 2: `30 - 8 = 22`, `22 mod 7 = 1`. Nahi.
- Din 3: `30 - 5 = 25`. Nahi.
- Din 4: `30 - 3 = 27`, `27 mod 7 = 6`. Nahi.
- Din 5: `30 - 8 = 22`. Nahi.
- Din 6: `30 - 1 = 29`, `29 mod 7 = 1`. Nahi.

Length 2:

- Din 1 se 2: `30 - 13 = 17`. Nahi.
- Din 2 se 3: `30 - 13 = 17`. Nahi.
- Din 3 se 4: `30 - 8 = 22`. Nahi.
- Din 4 se 5: `30 - 11 = 19`. Nahi.
- Din 5 se 6: `30 - 9 = 21 = 3 · 7`. **Haan.** Jawab 2 hai.

Dekho kaunse stretches kaam kiye aur kaunse nahi. Din 2 me 8 notes hain aur wo fail hota hai; din 5 se 6 me 9 notes hain aur wo kaam karta hai. Jo stretch kaam kiya uska `9 mod 7 = 2` hai, total wala hi remainder. Ye sanyog nahi hai.

Observations:

- **Sirf remainders maayne rakhte hain.** `T - s` tab hi `p` se divisible hai jab `s mod p = T mod p`. `need = T mod p` kaho. Stretch tab kaam karta hai jab uska sum remainder `need` chhode.
- **Stretch ka sum prefixes ka farak hai.** `pre[0] = 0` aur `pre[j] = a[1] + ... + a[j]` ke saath, din `l + 1` se `r` me `pre[r] - pre[l]` notes hain.
- **To shart 2 prefix remainders ke baare me hai.** `(pre[r] - pre[l]) mod p = need` ka matlab `pre[l] mod p = (pre[r] - need) mod p`. Fixed end `r` ke liye hume 1 jaane hue remainder wala pichhla prefix chahiye.
- **`r` par khatam hone wale sabse chhote stretch ke liye start jitna ho sake utna der se hona chahiye.** Length `r - l` hai, to hume sabse bada aisa `l` chahiye.
- **Length `n` ka sirf ek stretch hai: poora array.** To "poora array nahi" wahi hai jo "length `n` se kam".

**Pehle ek galat raasta.** Task kehta hai "sabse chhota stretch", aur pichhle chapters ne ek aadat daali: sabse chhota stretch matlab sliding window. Right end badhao, jab tak window "achhi" hai left end sikodo, length note karo. Par yahan "achhi" ka matlab kya? Window tab achhi hai jab uska sum remainder `need` chhode. Example 1 par try karo: din 1 se 1 ki window ka remainder 5 hai; din 2 jodo, remainder `13 mod 7 = 6`; din 3 jodo, remainder 4. Kya sikodna chahiye? Sikodne se remainder upar ya neeche ja sakta hai, aur badhane se bhi. **Lekin ye galat jawab hai!** Sliding window ko aisa niyam chahiye jaise "din jodne se sum sirf bada hota hai, to jab wo zyada bada ho jaaye, left end khiskao". Remainders ghoom jaate hain: 6 plus 3 ka 2 hota hai. Yahan "zyada bada" hota hi nahi, aur window tay nahi kar sakti ki kab sikode. **Seekh: sliding window ko aisi shart chahiye jo window badhne par sirf bigde. Divisibility aisi shart nahi hai. Jab test "sum kisi cheez ke barabar" ya "sum mod p kisi cheez ke barabar" ho, to prefix sums use karo aur saathi prefix dhoondho.**

**Ek doosra galat raasta.** Humne abhi hash map ke saath prefix sums ka lesson padha, aur wahan ke longest-stretch problems har prefix value ka **pehla** index rakhte hain. Use yahan copy karo: `first[remainder]`, us remainder wali pehli prefix length. Example 1 me `j = 0..6` ke liye prefix remainders `0, 5, 6, 4, 0, 1, 2` hain. `j = 6` par remainder 2 hai aur hume pehle ka remainder `(2 - 2) mod 7 = 0` chahiye. Remainder 0 wala pehla prefix `j = 0` hai, to cut din 1 se 6 hai: length 6, poora array, allowed nahi. `j = 4` par hume din 2 se 4 milte hain, length 3. To ye 3 print karta hai. **Lekin ye galat jawab hai!** Jawab 2 hai: prefix `j = 4` ka remainder bhi 0 hai, aur wo baad me hai, to cut din 5 se 6 chhota hai. **Seekh: sabse lambe stretch ke liye pehli occurrence rakho; sabse chhote ke liye aakhri. Map update likhne se pehle poochho "mujhe start jaldi chahiye ya der se?"**

### Brute force

Seedha tareeka har stretch try karta hai, jaise humne haath se kiya:

```
T = sum of a
if T mod p == 0: print 0 and stop
best = -1
for l = 1 .. n:
    s = 0
    for r = l .. n:
        s += a[r]
        if r - l + 1 < n and (T - s) mod p == 0:
            best = min(best, r - l + 1)   (or r - l + 1 if best is -1)
print best
```

Ye saaf taur par sahi hai: ye har non-empty stretch dekhta hai, poora array chhod deta hai, aur kaam karne wala sabse chhota rakhta hai. Running sum `s` har stretch ko O(1) ka bana deta hai, aur `T` aur `s` 64-bit hain.

Ye kitna dheema hai? `n(n + 1) / 2` stretches hain. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` checks hain, aur har check me ek 64-bit modulo hai. C++ me ye 1 second ki limit ke saamne ek minute se bhi kahin zyada leta hai. `n = 8 · 10^4` par bhi ye `3.2 · 10^9` checks hain, hamari machine par 10 seconds se zyada. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Fixed end `r` ke liye brute force har start `l` try karta hai, par shart theek bata deti hai ki `pre[l]` ka remainder kya hona chahiye. Agar hum wo remainder dhoondh sakein, to har end O(1) ka hoga.

### Optimal

Dinon par ek baar chalo, running prefix remainder rakho, aur ek map rakho jo har remainder se use rakhne wali **aakhri** prefix length tak le jaaye.

**Step 1.** `T` ko 64 bits me nikaalo aur `need = T mod p`. Agar `need = 0`, to `0` print karo.

**Step 2.** Map ko `last[0] = 0` se shuru karo: khaali prefix, din 1 se pehle, ka sum 0 hai. Ye entry cut ko din 1 se shuru hone deti hai.

**Step 3.** `j = 1..n` ke liye:

- `pre = (pre + a[j]) mod p`, `a[1] + ... + a[j]` ka remainder.
- `want = (pre - need) mod p`, wo remainder jo pichhle prefix ka hona chahiye.
- Agar `want` map me hai, to cut din `last[want] + 1` se `j` tak kaam karta hai, length `j - last[want]`. Sabse chhoti length rakho.
- Phir `last[pre] = j` store karo. Ye same remainder wale purane prefix ko overwrite karta hai, jo theek wahi hai jo hume chahiye: der se start matlab chhota cut.

**Step 4.** Agar best length `n` hai (ya kuch nahi mila, jise bhi hum `n` ki tarah rakhte hain), to `-1` print karo. Warna best length print karo.

Best `n` ka matlab poora array kyun? Length `n` ke liye `j = n` aur `last[want] = 0` chahiye, to cut din 1 se `n` hai. Har doosra cut chhota hai. `best` ko `n` se shuru karna "kuch nahi mila" aur "sirf poora array" dono ko ant me 1 comparison se sambhal leta hai.

Chalo Example 1 chalaate hain. `T = 30`, `need = 2`.

| j | a[j] | pre | want = (pre - 2) mod 7 | last[want] | cut | best |
|---|---|---|---|---|---|---|
| 0 | - | 0 | - | - | - | 6 |
| 1 | 5 | 5 | 3 | koi nahi | - | 6 |
| 2 | 8 | 6 | 4 | koi nahi | - | 6 |
| 3 | 5 | 4 | 2 | koi nahi | - | 6 |
| 4 | 3 | 0 | 5 | 1 | din 2 se 4, length 3 | 3 |
| 5 | 8 | 1 | 6 | 2 | din 3 se 5, length 3 | 3 |
| 6 | 1 | 2 | 0 | 4 | din 5 se 6, length 2 | 2 |

`j = 4` par, update se pehle, map me `0 → 0`, `5 → 1`, `6 → 2`, `4 → 3` hain. Uske baad `last[0] = 4`, jo `0 → 0` ko overwrite karta hai. Yahi overwrite row `j = 6` ko prefix 0 ki jagah prefix 4 dilata hai, aur isliye length 6 ki jagah length 2 ka cut. Jawab 2 hai, jaise haath se aaya.

Har cut check karo: din 2 se 4 me `8 + 5 + 3 = 16` hain, aur `30 - 16 = 14 = 2 · 7`. Din 3 se 5 me bhi `5 + 3 + 8 = 16` hain. Din 5 se 6 me 9 hain, aur `30 - 9 = 21`. Ye saare 3 cuts 7 ka multiple chhodte hain.

Ab Example 2, `a = 4 4 4`, `p = 5`. `T = 12`, `need = 2`. Prefix remainders `0, 4, 3, 2` hain. `j = 1` par want `(4 - 2) mod 5 = 2`: map me nahi. `j = 2` par want 1: nahi. `j = 3` par want 0: `last[0] = 0`, length 3 = `n`. To `best` `n` hi rehta hai aur hum `-1` print karte hain. Poora array mila tha, aur aakhri check ne use phenk diya, jaisa hona chahiye.

**Safe mod.** `want = (pre - need) mod p` mod se pehle negative ho sakta hai: Example 1 me `j = 4` par `pre - need = 0 - 2 = -2`. Python me `-2 % 7` 5 hai. C++ aur Java me `-2 % 7` `-2` hai, ek key jo kabhi map me nahi hoti. C++ me ise `((pre - need) % p + p) % p` likho, ya Java me `Math.floorMod(pre - need, p)`. Dono 5 dete hain.

> **Note:** Map remainders rakhta hai, aur remainder hamesha 0 se `p - 1` ke beech hota hai. To zyada se zyada `min(n + 1, p)` keys hain. `p = 7` ke saath map me kabhi 7 se zyada entries nahi hoti, mela chahe jitna lamba chale.

**C++.**

```cpp
long long need = total % p;
if (need == 0) { cout << 0 << '\n'; return 0; }
unordered_map<long long, int> last;
last[0] = 0;
long long pre = 0;
int best = n;
for (int j = 1; j <= n; j++) {
    pre = (pre + a[j - 1]) % p;
    long long want = ((pre - need) % p + p) % p;
    auto it = last.find(want);
    if (it != last.end() && j - it->second < best) best = j - it->second;
    last[pre] = j;
}
cout << (best < n ? best : -1) << '\n';
```

`total` saare dinon ka `long long` sum hai. `pre` `p` se neeche rehta hai, aur `pre + a[j - 1]` `2 · 10^9` se neeche hai, jo `long long` me aaraam se aata hai. `last.find` koi key insert nahi karta; `last[want]` gayab key ke liye 0 insert kar deta aur logic tod deta, isliye lookup ke liye `find` use karo.

**Java.**

```java
long need = total % p;
if (need == 0) { System.out.println(0); return; }
HashMap<Long, Integer> last = new HashMap<>();
last.put(0L, 0);
long pre = 0;
int best = n;
for (int j = 1; j <= n; j++) {
    pre = (pre + a[j - 1]) % p;
    long want = Math.floorMod(pre - need, p);
    Integer at = last.get(want);
    if (at != null && j - at < best) best = j - at;
    last.put(pre, j);
}
System.out.println(best < n ? best : -1);
```

Key ka type `Long` hai, isliye pehli entry `0L` hai, `0` nahi. `HashMap<Long, Integer>` ke saath `put(0, 0)` compile nahi hota, aur `int` ke saath `get(0)` ek `Integer` key dhoondhega aur kuch nahi paayega. Gayab key par `get` `null` lautata hai, isliye `at` ek `Integer` hai, `int` nahi.

**Ye sahi kyun hai?** Cut ka end `j` fix karo. Cut din `l + 1` se `j` tak tabhi kaam karta hai jab `pre[l] mod p = want`. Aise saare `l < j` me sabse chhota cut sabse bada `l` use karta hai. Jab hum `j` par pahunchte hain, map har remainder ke liye `j` se neeche ki sabse badi prefix length rakhta hai, kyunki har pichhla prefix store hua aur baad wale pehle walon ko overwrite karte hain. To har end ke liye hume sabse achha start milta hai, aur saare ends par minimum sabse chhota cut hai. Length `n` ka cut poora array hai, jo allowed nahi, to aakhri check use `-1` bana deta hai.

**Complexity ke dabbe.** Brute force O(n²) hai. Behtar kya ho sakta hai? Sorting dinon ka kram tod degi, aur cut lagaataar hona chahiye. Binary search ko kuch monotone chahiye, aur remainders monotone nahi hain. O(n) matlab 1 pass aur har din O(1) kaam, aur hash map lookup theek yahi deta hai. Hum O(n) se behtar nahi kar sakte, kyunki har din jawab badal sakta hai aur use padhna hi padega.

## Code likho

Agar upar ki table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `mod p` lene se pehle `T` 64 bits me nikla?
- Kya `need = 0` wala case sabse pehle, `0` output ke saath, sambhla?
- Kya map remainder 0 ko length 0 par rakh kar shuru hota hai?
- Kya lookup current prefix store karne se **pehle** hota hai? (`need > 0` ke saath current prefix kabhi apna khud ka saathi nahi ho sakta, par is chapter ke doosre problems me ye aadat maayne rakhti hai.)
- Kya update overwrite karta hai, taaki map **aakhri** length rakhe?
- Kya C++ aur Java me `want` safe mod se nikla?
- Kya best length `n` ko `-1` print kiya?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 din hain, ya 10-digit values ke saath 8 · 10^4 din, lagbhag 900 KB input. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`). Output 1 number hai, to print karna koi chinta nahi.

**Hash map ke baare me.** Kabhi bhi zyada se zyada 2 · 10^5 + 1 keys store hoti hain. C++ me `last.reserve(2 * n + 2)` map badhte waqt rehashing se bachata hai. Java me boxed `HashMap<Long, Integer>` saade array se dheema hai, par 2 · 10^5 operations 100 ms se kaafi kam lete hain. Remainder se indexed array yahan mumkin nahi, kyunki `p` 10^9 ho sakta hai.

[[code-tabs]]

C++ aur Java code step by step milte hain: padho, 64 bits me jodo, `need = 0` sambhalo, 1 loop jisme pehle lookup phir store, aur aakhri `-1` check. C version me built-in map nahi hai, to wo ek chhoti open-addressing table use karta hai: keys ka ek array, key ka hash ek slot chunta hai, aur bhara slot agle par chala jaata hai. JavaScript `Map` use karta hai. Uske numbers 64-bit floats hain, jo lagbhag 9 · 10^15 tak ke poore numbers exact rakhte hain, aur hamara total zyada se zyada 2 · 10^14 hai, to saade numbers safe hain; JavaScript ka `%` bhi negative left side ke liye negative hota hai, to use bhi safe mod chahiye.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Har prefix ka remainder dekho, wo remainder jo wo dhoondhta hai, aur wo map jo har remainder ka sirf aakhri prefix rakhta hai.

[[visual:fair-share-cut-dry-run]]

Prefix remainders 5, 6, 4, 0, 1, 2 hain. Din 4 cut din 2 se 4 dhoondhta hai, aur din 6 chhota cut din 5 se 6 dhoondhta hai, kyunki map remainder 0 ke liye prefix 0 nahi, prefix 4 yaad rakhta hai.

**Time complexity:** O(n): 1 pass, har din average O(1) map lookup aur store ke saath. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` map operations hain, brute force ke lagbhag `2 · 10^10` checks ke saamne.

**Space complexity:** Map ke liye O(min(n, p)), aur agar values store hoti hain to O(n). Total ke liye pehle pass ke baad values ko chalte chalte bhi padha ja sakta tha, par unhe array me padhna aasaan hai.

Dilchasp observations:

- **"Hatane ke baad divisible" ban jaata hai "barabar remainder".** `T - s ≡ 0 (mod p)` wahi hai jo `s ≡ T (mod p)`. Zyadatar "ise divisible banao" wale tasks isi 1 line se shuru hote hain.
- **Pehla ya aakhri sawaal par tika hai.** Longest ko sabse jaldi start chahiye, shortest ko sabse der wala. Map wahi hai; sirf update ka niyam badalta hai.
- **Khaali prefix bhi asli prefix hai.** `last[0] = 0` hi cut ko din 1 se shuru hone deta hai. Iske bina Example 4 phir bhi chalta hai, par din 1 se 2 jaisa cut chhoot jaata.
- **Poora array hamesha "kaam" karta hai.** Sab hatane par 0 bachta hai. Isiliye iske khilaaf niyam hai, aur isiliye ye theek `n` length ke roop me dikhta hai.
- **Remainders chhoti keys hain.** Map me zyada se zyada `p` keys hain, to chhote `p` ke liye wo nanha rehta hai.

Humne kaise test kiya:

- Brute force, har stretch try karke, ne har chhota test check kiya.
- Sample 1 aur repeated remainder wala ek edge test pehla prefix rakhne ko pakadte hain.
- Sample 2, `p` total se bada wale tests, aur jin tests me sirf pehla aur aakhri din remainder rakhte hain, wo `-1` ki jagah `n` print karne ko pakadte hain.
- Bahut se tests me kisi din `pre < need` hota hai, jo C++ ke negative `%` ko pakadta hai.
- 10^9 ke paas values wale tests total ko 2^31 - 1 ke paar le jaate hain, jo Java ke `int` total ko pakadta hai.
- 2 · 10^5 din, `-1` ya lagbhag `n / 2` jawab ke saath, O(n²) search ko pakadte hain.

Aam galtiyan:

- Sliding window: remainders ghoom jaate hain, to window ke paas sikodne ka koi niyam nahi.
- Har remainder ka pehla prefix store karna, jo lambe cuts dhoondhta hai.
- C++, Java ya JavaScript me `+ p` fix ke bina `(pre - need) % p`.
- `T` ya running prefix ko 32-bit `int` me rakhna.
- Sirf poora array kaam kare to `n` print karna, ya total pehle se divisible ho to `1` print karna.
- C++ me `last[want]` ko `operator[]` se dhoondhna, jo gayab key ke liye 0 insert karta hai aur ek nakli cut bana deta hai.

Is chapter ke related problems: `stretches-divisible-by-k` (wo stretches gino jinka sum divisible hai, wahi remainder map par counts store karke), `longest-divisible-stretch` (aisa sabse lamba stretch, jo aakhri ki jagah pehli occurrence rakhta hai) aur `first-stretch-hitting-k` (ek aur problem jahan map ko har prefix ka aakhri index rakhna padta hai).

Interview follow-ups:

- **Agar partners beech ke stretch ki jagah shuru ke kuch din aur ant ke kuch din dein to?** Tab bacha hissa beech ka 1 stretch hai, aur uska sum `p` se divisible hona chahiye. Kam se kam din dena matlab aisa sabse lamba stretch rakhna, jo longest-divisible-stretch problem hai: wahi map, par har remainder ka pehla prefix rakh kar.
- **Agar wo kam se kam din nahi, kam se kam notes dena chahein to?** Tab length paimaana nahi, aur sabse chhota cut sabse sasta na ho. Har end ke liye sahi remainder wale yaad rakhe prefixes me sabse bade prefix sum wala chahiye; values positive hain, to wo phir bhi aakhri wala hai, to wahi map kaam karta hai aur tum lengths ki jagah sums compare karte ho.
- **Agar values negative ya 0 ho sakein to?** Remainder logic nahi badalta, jab tak har mod safe ho. 0 wale din ties zyada laate hain, jo length par asar nahi karte.
- **Agar bahut se sawaal hon, har ek alag `p` ke saath?** Har `p` ko apna pass chahiye, to `q` sawaal O(n · q) lete hain. Alag moduli ke beech koi shared map nahi hai.
- **Agar stretch khud print karna ho to?** Best length ke saath start `last[want] + 1` aur end `j` store karo.

**Revision card:** `need = T mod p`; har prefix `j` ke liye `(pre - need) mod p` ko har remainder ki **aakhri** prefix length wale map me dhoondho, `{0: 0}` se shuru; sabse achha `j - last` jawab hai; `need = 0` ho to `0`; best `n` ho to `-1`; O(n); 64-bit total aur safe mod.

**Jab ek stretch ko total divisible banana ho, to use "stretch ka remainder total jaisa hai" me badlo, aur map ko wo prefix yaad rakhne do jo sabse chhota stretch deta hai: aakhri wala.**
