## Samasya

**`n` pass ids `a[1..n]` ka gate log aur ek number `k` diya hai. Un blocks (lagaataar 1 ya zyada entries) ki ginti karo jinme exactly `k` alag ids hain.**

```
Input:
5 2
4 7 4 9 7

Output:
5
```

Exactly 2 alag visitors wale 5 blocks hain `4 7`, `4 7 4`, `7 4`, `4 9` aur `9 7`. Block `4 7 4` me 3 entries hain par sirf 2 visitors, kyunki pass 4 2 baar aaya. `7 4 9` jaise block me 3 visitors hain, to wo nahi ginta, aur akeli entry me sirf 1 hai.

## Samasya samjho

Turant code par mat koodo. Kya gina ja raha hai, iski saaf tasveer is problem ke zyaadatar galat jawabon se bachaati hai.

Statement ko uske hisson me todo:

- **Log** `n` ids ki list hai. Order maayne rakhta hai: block entries ka **lagaataar** run hai, koi bhi manchaha group nahi.
- **Block** isse tay hota hai ki wo kahan shuru aur kahan khatam hota hai. To `l` aur `r`, `l ≤ r` ke saath, 1 block dete hain, aur kul `n · (n + 1) / 2` blocks hain.
- **Block ke visitors** uski **alag-alag** ids hain. Repeat se visitors nahi badhte. `4 7 4` me 2 visitors hain, 3 nahi.
- **Hum blocks ginte hain**, visitors nahi aur ids nahi. Alag jagah par same ids wale 2 blocks 2 blocks hain.
- **Exactly `k`**: kam visitors wala block nahi ginta, aur zyada wala bhi nahi. Yahi shabd problem ko mushkil banata hai, jaise hum dekhenge.

> **Note:** Interview me poochho "same content par alag jagah wale 2 blocks kya 2 baar gine jaayenge?" aur "kya repeat hui id naya visitor hai?". Yahan jawab haan aur nahi hain. Ek galat andaaza har jawab badal deta hai.

Method jaanne se pehle program ka dhaancha ye hai:

```
read n, k and a[1..n] -> count the blocks with exactly k different ids -> print 1 number
```

### Input ke sawaal

- Log kitna lamba hai? **1 se 2 · 10^5 entries.**
- Id kitni badi hai? **1 se 10^9.** Array ka index banane ke liye bahut badi, to hume hash map chahiye (ya pehle ids ko chhota karna hoga).
- Kya ids repeat ho sakti hain? **Haan,** aur yahi poori baat hai: pass wala baar baar laut kar aata hai.
- Kya `k` 1 ho sakta hai? **Haan.** Tab hum sirf 1 id wale blocks ginte hain.
- Kya `k` log ki alag ids ki ginti se bada ho sakta hai? **Haan.** Tab koi block kaam nahi karta aur jawab 0 hai.
- Kya hamesha `k ≤ n`? **Haan.** `n` entries wale block me zyada se zyada `n` visitors hain.

### Output ke sawaal

- Kya print karna hai? **1 number, ginti.**
- Kya ye 0 ho sakti hai? **Haan,** jaise Sample 2 me.
- Ye kitni badi ho sakti hai? Ginti zyada se zyada blocks ki ginti hai, `n · (n + 1) / 2`. `n = 2 · 10^5` ke liye ye `200000 · 200001 / 2 = 20000100000` hai, lagbhag `2 · 10^10`. Ye tab aati hai jab saari ids same hon aur `k = 1`: har block ginta hai. `int` `2,147,483,647` tak rakhta hai, lagbhag `2.1 · 10^9`, isliye **ginti ko 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab theek pata hai kya ginna hai. Chalo ise tezi se ginne ka tareeka dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples haath se karte hain.

**Example 1:** Sample 1, `a = 4 7 4 9 7`, `k = 2` → `5`.

**Kyun ye example?** Isme block ke andar repeat hui id hai (`4 7 4`), bahut zyada visitors wala block hai (`7 4 9`), aur har position par khatam hone wale blocks hain. Ye itna chhota hai ki har block kaagaz par likh sakte hain.

**Example 2:** `a = 8 8 2 8`, `k = 3` → `0`.

**Kyun ye example?** Log me sirf 2 alag ids hain, to jawab 0 hai. Jab kuch na gine, tab hal ko crash nahi hona chahiye ya ajeeb cheez print nahi karni chahiye.

**Example 3:** `a = 1000000000 1000000000 3 3 3 1000000000`, `k = 1` → `10`.

**Kyun ye example?** Isme `10^9` jitni badi ids hain, to id se index hone wala seedha array nahi chalega. `k = 1` ke saath jawab 1 id ke runs ke andar ke blocks ki ginti hai: `3 + 6 + 1 = 10`. Ye ye bhi dikhata hai ki 2 runs me same id unhe jodti nahi.

**Example 4:** `a = 1 2 1 2 1 2`, `k = 2` → `15`.

**Kyun ye example?** 2 ya zyada entries wale har block me dono ids hain. Kul `6 · 7 / 2 = 21` blocks hain aur unme se 6 akeli entries hain, to `21 - 6 = 15`. Bahut se blocks ka left end same hai, aur yahi neeche wale 1-window idea ko giraata hai.

Chalo entry 1 se shuru karte hain aur Example 1 haath se ginte hain. Hum block ka **right end** fix karte hain aur har left end dekhte hain:

- Right end entry 1 (`4`): block `4` me 1 visitor. Kuch nahi ginta.
- Right end entry 2 (`7`): `4 7` me 2 visitors (ginta hai), `7` me 1. **1 block.**
- Right end entry 3 (`4`): `4 7 4` me 2 (ginta hai), `7 4` me 2 (ginta hai), `4` me 1. **2 blocks.**
- Right end entry 4 (`9`): `4 7 4 9` me 3, `7 4 9` me 3, `4 9` me 2 (ginta hai), `9` me 1. **1 block.**
- Right end entry 5 (`7`): `4 7 4 9 7` me 3, `7 4 9 7` me 3, `4 9 7` me 3, `9 7` me 2 (ginta hai), `7` me 1. **1 block.**

Total: `0 + 1 + 2 + 1 + 1 = 5`. Mil gaya.

1 right end ke liye visitor counts dekho jab left end right ki taraf chalta hai, jaise right end 5: `3, 3, 3, 2, 1`. Observations:

- **Block chhota karne se visitors kabhi nahi badhte.** Left se ek entry hatana ya to ek visitor hatata hai ya count waisa hi rakhta hai. To fix right end ke liye, left end right jaane par visitors ka count ghatta hai (ya waisa rehta hai).
- **Isliye exactly `k` visitors wale left ends 1 lagaataar range banate hain.** Pehle `k` se zyada wale left ends aate hain, phir exactly `k` wale, phir `k` se kam wale.
- **At most `k` visitors wale left ends ek range banate hain jo right end tak pahunchti hai.** Ye kisi point `left` se `right` tak ka har left end hai. Iska size seedha `right - left + 1` hai.
- **Jab right end right jaata hai, wo `left` kabhi peeche nahi jaata.** Right par entry jodne se sirf visitors badh sakte hain, to jis left end par zyada visitors the, uspar ab bhi zyada hain.

Aakhri 2 points lesson ki variable-size window hain. Wo "at most `k`" batate hain, "exactly `k`" nahi. Ye yaad rakho.

**Pehle ek galat raasta.** Window ka idea taaza hai, to chalo ise seedhe "exactly `k`" par aazmaate hain: `right` badhao, jab tak window me `k` se zyada ids hain `left` shrink karo, aur jab window me exactly `k` ids hon, `right - left + 1` jodo. Example 1 par `k = 2` ke saath:

- Right end 2: window `4 7`, 2 ids, 2 jodo.
- Right end 3: window `4 7 4`, 2 ids, 3 jodo.
- Right end 4: `4 9` tak shrink, 2 ids, 2 jodo.
- Right end 5: `9 7` tak shrink, 2 ids, 2 jodo.

Isse `2 + 3 + 2 + 2 = 9` aata hai. **Lekin ye galat jawab hai!** Jawab 5 hai. Right end 3 par window `4 7 4` hai, aur code saare 3 left ends jodta hai: `4 7 4`, `7 4` aur `4`. Aakhri wala, `4`, me sirf 1 visitor hai. Window jaanti hai ki **sabse lambe** block me exactly `k` visitors hain, par uske andar ke **chhote** blocks me kam ho sakte hain. **Seekh: window "at most" sawaalon ka jawab deti hai, kyunki achhi window ka har chhota block bhi achha hai. "Exactly" aisa nahi hai, isliye wo 1 window me fit nahi hota.**

Ek doosri jaldi wali koshish: "jab bhi window me exactly `k` hon, 1 jodo". Example 1 par ye 4 deta hai (right ends 2, 3, 4, 5), aur Example 4 par 15 ki jagah 5. Ye har wo block chhod deta hai jo `left` ke baad shuru hota hai par phir bhi `k` visitors rakhta hai, jaise Example 1 me `7 4`. Dono me se koi patch sahi nahi.

### Brute force

Seedha tareeka: har left end aazmao, right chalo, aur ab tak dekhi ids ka set rakho.

```
ans = 0
for l = 1 .. n:
    seen = empty set
    for r = l .. n:
        add a[r] to seen
        if size(seen) > k: stop this l
        if size(seen) == k: ans += 1
print ans
```

Ye sahi hai: har block `a[l..r]` ek baar dekha jaata hai, aur `seen` me theek uski ids hain. Jaldi rukna safe hai kyunki lambe block me kabhi kam visitors nahi hote.

Ye kitna dheema hai? Jaldi rukna tabhi madad karta hai jab walk jaldi `k` ids paar kare. Jab `k` log ki alag ids ki ginti ke paas ho (maano 999 alag ids aur `k = 999`), set kabhi `k` paar nahi karta, aur har walk ant tak jaati hai. `n = 2 · 10^5` ke liye ye `n · (n + 1) / 2 ≈ 2 · 10^10` set inserts hain. Hamara C++ version aise log par 10 second se zyada leta hai, jabki limit 1 second hai. Chhote tests ke liye ye phir bhi achha checker hai.

Barbaadi kahan hai? Har naye `l` ke liye brute force sab bhool jaata hai aur set shuru se banata hai, jabki agla block pichhle se sirf 1 entry alag hai.

### Optimal

Humne dekha ki "at most `k`" window me achhe se fit hota hai. To chalo wahi ginte hain, aur phir usse "exactly" nikaalte hain.

**Step 1: asli identity.** Har block me kuch visitors hain. At most `k` visitors wale blocks = exactly `k` wale blocks + at most `k - 1` wale blocks. To

```
exactly(k) = atMost(k) - atMost(k - 1)
```

Example 1 par `atMost(2) = 10` aur `atMost(1) = 5`, to `exactly(2) = 10 - 5 = 5`. Example 4 par `atMost(2) = 21` (har block) aur `atMost(1) = 6` (akeli entries), to `21 - 6 = 15`.

**Step 2: window ke saath `atMost(lim)`.** Har right end ke liye sabse chhota `left` dhoondho jisse `a[left..right]` me zyada se zyada `lim` alag ids hon. Tab `left` se `right` tak har left end achha hai, yaani `right - left + 1` blocks. Saare right ends par ise jodo.

Window me alag ids ki ginti jaanne ke liye ek **count map** rakho: id → window me wo kitni baar hai. Jab kisi id ka count 0 ho jaaye, **use erase karo**. Tab map ka size theek window ke visitors ki ginti hai.

```
atMost(lim):
    cnt = empty map, left = 0, total = 0
    for right = 0 .. n - 1:
        cnt[a[right]] += 1
        while size(cnt) > lim:
            cnt[a[left]] -= 1
            if cnt[a[left]] == 0: erase a[left]
            left += 1
        total += right - left + 1
    return total
```

Chalo Example 1 par `atMost(2)` chalaate hain (ab positions 0 se, jaise code me):

| right | a[right] | shrink ke baad window | visitors | right - left + 1 | total |
|---|---|---|---|---|---|
| 0 | 4 | `4` | 1 | 1 | 1 |
| 1 | 7 | `4 7` | 2 | 2 | 3 |
| 2 | 4 | `4 7 4` | 2 | 3 | 6 |
| 3 | 9 | `4 9` | 2 | 2 | 8 |
| 4 | 7 | `9 7` | 2 | 2 | 10 |

`right = 3` par 9 se 3 visitors ho jaate hain. Hum `a[0] = 4` hataate hain (uska count 2 se 1 hota hai, to 4 map me rehta hai aur abhi bhi 3 visitors hain), phir `a[1] = 7` hataate hain (uska count 0 hota hai, hum use erase karte hain, 2 visitors). Ab `left = 2`.

Aur `atMost(1)`: har window wapas 1 entry tak shrink hoti hai, kyunki is log me padosi entries hamesha alag hain. To ye har right end par 1 jodta hai: total 5. Jawab `10 - 5 = 5` hai.

**`k = 1` ka kya?** Tab hume `atMost(0)` chahiye. Loop `a[right]` jodta hai, map me 1 id hai, jo 0 se zyada hai, to window khaali hone tak shrink hoti hai: `left = right + 1`. Ye har baar `right - left + 1 = 0` jodta hai. To bina kisi special case ke `atMost(0) = 0`. Check karna achha hai, kyunki khaali hoti window hi wo jagah hai jahan off-by-one bugs rehte hain.

> **Note:** Id ka count 0 hote hi use erase karo. Agar sirf count ghataoge aur key map me chhod doge, to map ka size un ids ko bhi ginega jo window se ja chuki hain, aur window bahut zyada shrink hogi. C++ me ye `cnt.erase(x)` hai, Java me `cnt.remove(x)`, Python me `del cnt[x]`.

**Ye tez kyun hai?** Har entry window me ek baar aati hai (jab `right` us tak pahunchta hai) aur zyada se zyada ek baar jaati hai (jab `left` use paar karta hai). `left` kabhi peeche nahi jaata. To `atMost` ka 1 call zyada se zyada `2n` map steps karta hai, aur hum 2 calls karte hain: kul `O(n)`, `n = 2 · 10^5` ke liye lagbhag `8 · 10^5` map steps.

**Ye sahi kyun hai?** Fix right end ke liye `atMost` ke achhe left ends theek `left..right` hain: shrink loop pehle aise `left` par rukta hai jisme zyada se zyada `lim` visitors hon, aur har bada `left` chhota block deta hai, jisme kabhi zyada visitors nahi hote. Har block ek baar gina jaata hai, apne right end par. Aur identity har block par lagti hai: exactly `k` visitors wala block `atMost(k)` me gina jaata hai aur `atMost(k - 1)` me nahi; kam wala dono me gina jaata hai aur cancel ho jaata hai; zyada wala kisi me nahi.

**C++.**

```cpp
long long atMost(const vector<int>& a, int lim) {
    unordered_map<int, int> cnt;
    long long total = 0;
    int left = 0;
    for (int right = 0; right < (int)a.size(); right++) {
        cnt[a[right]]++;
        while ((int)cnt.size() > lim) {
            if (--cnt[a[left]] == 0) cnt.erase(a[left]);
            left++;
        }
        total += right - left + 1;
    }
    return total;
}
// answer: atMost(a, k) - atMost(a, k - 1)
```

Bound check us `while` me hai jo `left` ko chalata hai, jaise lesson kehta hai. `cnt.size()` unsigned hai, isliye `lim` se compare karne se pehle hum use `int` me cast karte hain; `lim = 0` ke saath dono taraf seedhe numbers hain aur kuch ajeeb nahi hota.

**Java.**

```java
static long atMost(int[] a, int lim) {
    HashMap<Integer, Integer> cnt = new HashMap<>();
    long total = 0;
    int left = 0;
    for (int right = 0; right < a.length; right++) {
        cnt.merge(a[right], 1, Integer::sum);
        while (cnt.size() > lim) {
            if (cnt.merge(a[left], -1, Integer::sum) == 0) cnt.remove(a[left]);
            left++;
        }
        total += right - left + 1;
    }
    return total;
}
// answer: atMost(a, k) - atMost(a, k - 1)
```

`merge(x, -1, Integer::sum)` naya count lautaata hai, to 1 line use ghataati bhi hai aur batati bhi hai ki wo 0 hua ya nahi. Ids `10^9` tak jaati hain, to id se index hone wala `int[]` yahan possible nahi; map seedha choice hai.

**Complexity ke dabbe.** Brute force `O(n^2)` hai. Kya sorting madad karegi? Nahi: sorting order tod deti hai, aur blocks order par tike hain. Har right end ke liye left end par binary search kuch extra structure ke saath `O(n log n)` deta, par window pehle hi `O(n)` deti hai, kyunki `left` sirf aage chalta hai. `O(n)` se behtar nahi ho sakta, kyunki har id padhni hi padegi.

**Ek aur tareeka, 2 left ends ke saath 1 pass.** Fix right end ke liye exactly `k` visitors wale left ends `leftK` (pehla jisme at most `k`) se `leftK1` (pehla jisme at most `k - 1`) ke theek pehle tak hain. To us right end ki ginti `leftK1 - leftK` hai, aur hum dono pointers 2 maps ke saath 1 loop me rakh sakte hain. Ye 2 calls jitna hi kaam karta hai; 2-call wala roop sahi likhna aasaan hai, isliye hum wahi use karte hain.

## Code likho

Identity saaf ho to code chhota hai. Pehle sanity checks:

- Kya `atMost` us id ko erase karta hai jiska count 0 ho jaata hai, taaki map ka size visitors ki ginti ho?
- Kya shrink `while` hai, `if` nahi? 1 nayi id kai purani entries ko bahar kar sakti hai.
- Kya har right end ke liye `right - left + 1` joda jaata hai, tab bhi jab window khaali ho (tab ye 0 jodta hai)?
- Kya jawab `atMost(k) - atMost(k - 1)` hai, akela `atMost(k)` nahi?
- Kya `total` aur jawab 64-bit hain?
- Kya har call ke liye map naya hai? Pehle call ka map dobara use karna doosre ko tod deta hai.

**Input size ke baare me.** `2 · 10^5` ids ke log ko fast input chahiye: C++ me `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)`, aur Java me chhoti `In` class (`StringTokenizer` ke saath `BufferedReader`). Output 1 number hai, to print ki koi chinta nahi.

**Overflow kaisa dikhta hai.** Us test me jahan saari `2 · 10^5` ids same hain aur `k = 1`, jawab `20000100000` hai. Jo Java hal ginti `int` me rakhta hai wo iski jagah `-1474736480` print karta hai: asli value minus `2^32` ka koi multiple. Na kuch crash hota hai, na koi warning aati hai. Isiliye ginti shuru se `long` hai.

**Ise brute force ke saath test karo.** Identity par bharosa karne se pehle ek chhota loop likho: `n` 10 tak aur ids 1 se 4 tak ke random logs banao, har ek par fast hal aur brute force chalao, aur pehle farak par ruko. Chhote logs me fail hone wala case haath se padhna aasaan hai. Aisa loop 1-window wali galti kuch hi koshishon me pakad leta hai, kyunki lagbhag har random log me kisi lambe achhe block ke andar `k` se kam visitors wala chhota block hota hai. Chhoota hua erase bhi turant pakda jaata hai. Ye `int` overflow nahi pakdega, kyunki chhote logs ki ginti chhoti hoti hai; uske liye jaan boojh kar bada test chahiye, isiliye hidden tests me ek hai.

[[code-tabs]]

C++, Java aur Python code same steps follow karte hain: padho, `atMost` 2 baar call karo, farak print karo. C version me ready hash map nahi hai, to wo pehle ids ko chhota karta hai: ek copy sort karta hai, repeats hataata hai, aur binary search se har id ko sorted list me uski position se badal deta hai. Uske baad ids `0..m-1` hain aur `distinct` counter ke saath seedha count array map ka kaam karta hai. JavaScript `Map` use karta hai; uske numbers lagbhag `9 · 10^15` tak har poora number theek rakhte hain, aur hamari ginti `2.1 · 10^10` se neeche rehti hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain aur dono calls dekhte hain. Pehla call at most 2 visitors wale blocks ginta hai, doosra at most 1 wale.

[[visual:exact-k-visitors-dry-run]]

Pehla call 1, 2, 3, 2, 2 jodta hai (total 10), doosra har entry par 1 jodta hai (total 5), aur `10 - 5 = 5` print hota hai.

**Time complexity:** `atMost` ka har call `right` ko `n` baar aur `left` ko zyada se zyada `n` baar chalata hai, har kadam par average `O(1)` map kaam ke saath, to har call `O(n)` aur kul `O(n)`. `n = 2 · 10^5` ke liye ye `10^6` se kam map steps hain, jabki brute force ke lagbhag `2 · 10^10`.

**Space complexity:** ids aur map ke liye `O(n)` (map ek waqt me zyada se zyada `lim + 1` ids rakhta hai).

Dilchasp observations:

- **"At most" ek window hai, "exactly" 2 windows ka farak hai.** Ye trick har us ginti par chalti hai jahan achhe block ko chhota karne par wo achha rehta hai: alag values, odd numbers, alag letters.
- **Map ka size visitor count tabhi hai jab tum 0 par erase karo.** Wo 1 line sahi aur galat ka farak hai.
- **`atMost(0)` apne aap 0 hai.** Window khaali ho jaati hai, aur `right - left + 1` 0 ban jaata hai.
- **Ginti `n` me quadratic hai.** Blocks ginne wali har problem ko 64 bits chahiye jaise hi `n` lagbhag `65,000` paar kare.
- **Har call alag hai.** `atMost(k)` aur `atMost(k - 1)` same log par alag limits ke saath chalte hain, to unki windows alag jagah baithti hain. Example 1 me aakhri entry par pehli window `9 7` hai aur doosri sirf `7`. Unke left ends ka gap wahan khatam hone wale exactly `k` ids wale blocks ki ginti hai.
- **Ids ka order maayne rakhta hai, unki values nahi.** Sirf "same ya alag" use hota hai, to ids ko jawab badle bina `0..m-1` tak chhota kiya ja sakta hai.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya: 3 se 20 alag ids wale random logs, barabar ids ke runs, aur aise logs jahan 2 ids baari baari aati hain.
- Alag ids ki ginti se bade `k` wale logs jawab 0 check karte hain.
- `n` alag ids aur `k = n` wala log check karta hai ki sirf poora log ginta hai.
- Lambe runs wale logs aur aise logs jahan har block me dono ids hain, window me `k` ids hone par `right - left + 1` jodna pakadte hain.
- Har sample akela `atMost(k)` print karna pakadta hai.
- `k = 1` ke saath `2 · 10^5` barabar ids ka log, aur `k = 2` ke saath 2 ids, jawab lagbhag `2 · 10^10` tak le jaate hain aur `int` ginti pakadte hain.
- 999 alag ids aur 999 ke paas `k` wale `2 · 10^5` entries ke logs brute force ki har walk ko ant tak le jaate hain, jo `O(n^2)` hal pakadta hai.

Aam galtiyan:

- `atMost(k)` print karna aur `atMost(k - 1)` ghatana bhool jaana.
- "Exactly" ke liye 1 window aazmaana aur `k` ids hone par `right - left + 1` jodna.
- Count 0 tak ghataana par id erase na karna, to map ka size bahut bada.
- Shrink step ke liye `while` ki jagah `if`.
- Ginti `int` me rakhna.
- Jab ids `10^9` tak jaayein tab id se index hone wala array.

Is chapter ki related problems: `count-k-odd-subarrays` (wahi "at most minus at most" trick, alag ids ki jagah odd numbers ginna), `longest-k-distinct-letters` (at most `k` alag letters wali sabse lambi window, ginti ke bina `atMost` window) aur `subarrays-at-most-k-repeats` (value kitni baar repeat ho us par "at most" rule ke saath blocks ginna).

Interview follow-ups:

- **Agar kam se kam `k` visitors wale blocks chahiye?** Wo saare blocks minus `atMost(k - 1)` hai: `n · (n + 1) / 2 - atMost(k - 1)`.
- **Agar `k1` aur `k2` ke beech visitors wale blocks chahiye?** `atMost(k2) - atMost(k1 - 1)`. Wahi trick, 2 alag limits ke saath.
- **Agar log ek stream hai aur hum use store nahi kar sakte?** 2 left ends wale 1-pass version ko shrink karne ke liye purani entries chahiye, to unhe queue me rakho; worst case me memory phir bhi `O(n)` hai.
- **Agar koi hash map dheema karne ke liye ids chune?** Pehle ids ko sort karke chhota karo (jaise C code karta hai), phir count array use karo. Ye `O(n log n)` hai aur iska koi bura case nahi.
- **Agar exactly `k` visitors wala sabse lamba block chahiye?** Tab 1 window chalti hai: `right` par khatam hone wala at most `k` visitors ka sabse lamba block `a[left..right]` hai; check karo ki usme exactly `k` hain.

**Revision card:** `exactly(k) = atMost(k) - atMost(k - 1)`; `atMost`: `right` badhao, jab tak map me `lim` se zyada ids hain `left` shrink karo, 0 par erase karo, `right - left + 1` jodo; `O(n)`; 64-bit ginti; "exactly" ke liye kabhi 1 window nahi.

**Jab ginti "exactly" kahe, to "at most" 2 baar gino aur ghatao: window sirf itna vaada kar sakti hai ki chhote blocks achhe rahenge.**
