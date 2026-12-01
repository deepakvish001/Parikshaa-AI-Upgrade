## Samasya

**`n` lowercase letters ki ek string `s` aur ek number `k` diya hai. Lagaatar letters ke sabse lambe block ki length dhoondho jisme zyada se zyada `k` alag letters hon.**

```
Input:
8 2
aabcbbca

Output:
5
```

Block `bcbbc` (positions 3 se 7, 1 se ginte hue) sirf `b` aur `c` use karta hai, 2 letters, aur uski length 5 hai. Koi bhi lamba block ek taraf se ek `a` bhi le leta, aur `a`, `b`, `c` 3 letters hain, `k = 2` se zyada. To jawab 5 hai.

## Samasya samjho

Turant code par mat koodo. Pehle saaf karte hain ki valid block kya hai.

Block ek **substring** hai: paas-paas khade letters, `s[l..r]`. Beech ka tiffin chhod nahi sakte, kyunki trolley side-by-side khade tiffin leti hai. Block **valid** hai jab usme alag letters ki sankhya **zyada se zyada `k`** ho. "Zyada se zyada" ka matlab kam bhi chalega: sirf `b` wala block `k = 2` ke liye valid hai.

Hum ek number print karte hain, sabse lambe valid block ki **length**. Block khud print nahi karte, to agar 2 blocks barabar hain, farak nahi padta ki kaunsa milta hai.

Niyam ke baare me khaas baat:

- **Block chhota karne se kabhi letters nahi badhte.** Agar `s[l..r]` me zyada se zyada `k` alag letters hain, to uske andar ke har chhote block me bhi zyada se zyada `k` hain. Aur agar `s[l..r]` me `k` se zyada hain, to uske aas-paas ke har bade block me bhi `k` se zyada hain.
- Ye ek **monotone** niyam hai, jise lesson wali variable-size window sambhalti hai: right par badhao, aur jab window toote, left se sikodo jab tak wo phir valid na ho.

Do aur baatein jo code ki shakal banati hain:

- **Sirf 26 letters hain.** To "window me har letter kitni baar hai" 26 numbers ke array me aa jaata hai. Hash map ki zaroorat nahi.
- **`k ≥ 1`.** Ek akela letter hamesha valid block hai, to jawab kam se kam 1 hai. Aur agar `k` poori string ke alag letters jitna ya zyada hai, to jawab `n` hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, k, s -> slide a window that never holds more than k letters -> remember the longest -> print it
```

> **Note:** Window problem ka code likhne se pehle niyam ko is roop me bolo "window tab tooti hai jab ...". Yahan: tooti hai jab usme `k` se zyada alag letters hon. Wahi vaakya tumhare `while` loop ki condition banta hai, shabd-dar-shabd.

### Input ke baare me sawaal

- String kitni lambi? **1 se 2 · 10^5 tak.**
- Kaunse characters? **Sirf `a` se `z`.** To `s[i] - 'a'` 0 se 25 tak ka index hai.
- `k` kitna bada? **1 se 26 tak.** Ye string me use hue letters se zyada ho sakta hai.
- Kya letters repeat ho sakte hain? **Haan, kitni bhi baar.** Isiliye hum copies ginte hain, sirf "dekha ya nahi" nahi.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** kam se kam 1.
- Kya jawab `n` ho sakta hai? **Haan,** jab poori string me zyada se zyada `k` alag letters hon.
- Kya 64-bit numbers chahiye? **Nahi.** Jawab zyada se zyada `2 · 10^5` hai.

Chhote sawaal, par har ek code badalta hai: 26 ka count array, check me "zyada se zyada", aur chhote `k` ke liye koi special case nahi.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch cases haath se dekhte hain.

**Example 1:** `k = 2`, `s = aabcbbca` → `5`.

**Kyun ye example?** Window ko do baar sikudna padta hai, aur doosri baar wo ek saath 4 letters chhodti hai. Ek letter (`b`) window se jaata hai jabki uski doosri copies andar rehti hain, aur theek wahi jagah ek aam bug rehta hai. Aur best block beech me hai.

**Example 2:** `k = 4`, `s = xyzzyx` → `6`.

**Kyun ye example?** String me sirf 3 alag letters hain, `k` se kam. Jawab poori string hai. Jo hal "zyada se zyada `k`" ko "theek `k`" padhta hai, use kabhi 4 letters wali window nahi milti aur wo 0 print karta hai.

**Example 3:** `k = 1`, `s = ppqqqpp` → `3`.

**Kyun ye example?** `k = 1` par sawaal ban jaata hai "ek letter ki sabse lambi line". Ye check karta hai ki naya letter aane par window ek poori line ke paar tak sikudti hai.

Example 1 par index 0 se shuru karte hain (ab 0-based) aur window badhaate hain, andar ke letters likhte hue:

- `right = 0`: window `a`, letters {a}. Valid, length 1.
- `right = 1`: window `aa`, letters {a}. Length 2.
- `right = 2`: window `aab`, letters {a, b}. Length 3.
- `right = 3`: window `aabc`, letters {a, b, c}. **3 letters, tooti.** Left se chhodo: `a` chhodo → `abc`, ab bhi {a, b, c}, kyunki 1 `a` abhi andar hai. `a` chhodo → `bc`, letters {b, c}. Valid, `left = 2`, length 2.
- `right = 4`: `bcb`, length 3.
- `right = 5`: `bcbb`, length 4.
- `right = 6`: `bcbbc`, length 5.
- `right = 7`: `bcbbca`, letters {a, b, c}. Tooti. `b` chhodo → `cbbca`, ab bhi 3 letters. `c` chhodo → `bbca`, ab bhi 3 (ek aur `c` andar hai). `b` chhodo → `bca`, ab bhi 3. `b` chhodo → `ca`, letters {a, c}. Valid, `left = 6`, length 2.

Sabse lambi valid window jo dekhi wo 5 hai. Mel khaata hai.

Kadam `right = 3` dekho: pehla `a` chhodne se letter `a` window se **nahi** gaya, kyunki doosra `a` abhi wahan tha. Sirf jab aakhri copy gayi tab letters ki sankhya ghati. Isiliye hume **counts** chahiye, set nahi.

Observations:

- **Har right end ke liye best start sabse chhota `left` hai jo window ko valid rakhe,** aur `right` aage badhne par wo `left` kabhi peeche nahi jaata. Agar `s[left - 1..right]` tooti thi, to `s[left - 1..right + 1]` bhi tooti hai.
- **Letter window se tabhi jaata hai jab uski ginti 0 ho.** Ek copy ka jaana akele kuch nahi batata.
- **Har valid window ek ummeedwar hai.** Saare right ends me unme se sabse lambi jawab hai.
- **Jawab kam se kam 1 aur zyada se zyada `n` hai.**

### Brute force

Seedha tareeka har start aazmata hai aur right chalta hai jab tak `(k + 1)`-th letter na aaye.

```
best = 0
for l = 0 to n - 1:
    seen = empty set
    for r = l to n - 1:
        add s[r] to seen
        if size(seen) > k: break      // every longer block from l is broken too
        best = max(best, r - l + 1)
print best
```

Ye saaf taur par sahi hai: har start ke liye ye sabse lamba valid block dhoondhta hai, aur `break` safe hai kyunki letters jodne se kabhi koi letter hat-ta nahi.

Ye kitna dheema hai? Jab `break` jaldi aata hai, tez hai. Par jab poori string me zyada se zyada `k` letters hain, `break` kabhi nahi aata, aur har start end tak chalta hai: `n · (n + 1) / 2` kadam. `n = 2 · 10^5` par ye lagbhag **`2 · 10^10` kadam** hain. C++ ko bhi kai second chahiye, aur limit 1 second hai. Hamare tests me aisi strings hain: random letters par `k = 26`, aur strings jo `k` se kam letters me ghoomti hain. Chhote tests par brute force accha checker hai; ye hamara `brute.py` hai.

> **Note:** "Jaldi ruko" se brute force tez nahi hota. Wo input dhoondho jo kabhi jaldi nahi rukta. Yahan wo koi bhi string hai jisme zyada se zyada `k` alag letters hon, aur use banana aasan hai.

### Optimal

Window 3 cheezein rakhti hai:

- `count[c]`: `s[left..right]` me letter `c` ki kitni copies hain, 26 ka array.
- `distinct`: kitne letters ka `count[c] > 0` hai.
- `left`: window ki shuruaat.

Har naye `right` ke liye:

1. **`s[right]` jodo.** Agar uski ginti 0 thi, to wo naya letter hai: `distinct++`. Phir `count[s[right]]++`.
2. **Tooti ho to sikodo.** Jab tak `distinct > k`: letter `d = s[left]` lo, `count[d]--` karo, aur **sirf agar `count[d]` ab 0 hai**, to `distinct--`. Phir `left++`.
3. **Record karo.** Window ab valid hai. `best = max(best, right - left + 1)`.

Kadam 1 ke andar kram maayne rakhta hai: "kya 0 tha?" jodne se **pehle** check karo, ya jodne ke baad "kya 1 hai?" check karo. Kadam 2 me bhi yahi: pehle ginti ghatao, phir 0 check karo.

Example 3 ko is loop se chalate hain: `k = 1`, `s = ppqqqpp`.

- `right = 0, 1`: `p`, `pp`. `distinct = 1`. Best 2.
- `right = 2`: `q` naya hai, `distinct = 2 > 1`. `p` chhodo (`p` ki ginti 1, 0 nahi), `left = 1`. `p` chhodo (ginti 0, `distinct = 1`), `left = 2`. Window `q`, length 1.
- `right = 3, 4`: `qq`, `qqq`. Best 3.
- `right = 5`: `p` naya hai, `distinct = 2`. 3 `q` chhodo, aakhri wala `distinct = 1` banata hai, `left = 5`. Window `p`.
- `right = 6`: `pp`, length 2.

Hum 3 print karte hain. Sahi.

**Ye sahi kyun hai?** Kadam 2 ke baad `left` sabse chhota start hai jiske saath `s[left..right]` valid hai. Ye isse chhota nahi ho sakta: `left` se pehle ka har start tab chhoda gaya jab `right` par ya pehle khatam hone wali kisi window me `k` se zyada letters the, aur right par letters jodne se ye kabhi theek nahi hota. To `right - left + 1` **`right` par khatam hone wala** sabse lamba valid block hai. Har block kahin khatam hota hai, to saare `right` par maximum sabse lamba valid block hai.

Aur `distinct` hamesha sahi hai, kyunki ye theek tab badalta hai jab koi ginti 0 se 1 jaaye (letter aaya) ya 1 se 0 (uski aakhri copy gayi).

**Ye O(n) kyun hai?** `right` `n` baar chalta hai. Andar ke `while` ka har chakkar `left` ko 1 aage badhata hai, aur `left` kabhi `n` ke paar nahi jaata. To `while` poore run me **kul milake** zyada se zyada `n` baar chalta hai. Har letter ek baar aata hai aur zyada se zyada ek baar jaata hai: lagbhag `2n` kadam, har ek O(1).

Ab lalchaane wale galat raaste.

Pehla hai **har removal par `distinct` ghatana**. Ye natural lagta hai: "ek letter gaya, to ek letter kam hai". Example 2 par ye phir bhi chalta hai, kyunki wahan kabhi kuch hat-ta hi nahi. **Lekin ye galat jawab deta hai!** Example 1 me `right = 3` par window `aabc` ek `a` chhodti hai, aur ye version kehta hai `distinct = 2` aur ruk jaata hai, jabki andar `abc` hai: ek window me 3 letters jo 2 ka daawa karti hai. Wahan se window bahut letters le kar chalti hai aur jawab bahut bada aata hai. Seekh: `distinct` letters ginta hai, copies nahi, to ye tabhi badal sakta hai jab koi ginti 0 paar kare.

Doosra galat raasta hai **"theek `k`"**. Kuch hal length tabhi record karte hain jab `distinct == k`, shayad kisi milte-julte problem se jo pehle dekha. Example 2 me string me sirf 3 letters hain aur `k = 4`, to `distinct` kabhi 4 nahi hota, aur program 0 print karta hai. Niyam phir padho: "zyada se zyada `k`". Har valid window ummeedwar hai, uske letters kitne bhi hon.

> **Note:** "Zyada se zyada `k`" aur "theek `k`" alag problems hain. Lesson dikhata hai ki "at most" se "theek `k`" kaise milta hai: ginti ke liye `atMost(k) - atMost(k - 1)`. Par "sabse lamba" ke liye yahan at most poochha gaya hai, aur 1 se `k` letters wali har window ginti hai.

Teesri, chhoti chook hai Java me `HashMap<Character, Integer>`, ya C++ me `unordered_map<char, int>` use karna, aur jis letter ki ginti 0 ho use erase karna bhool jaana. Tab `map.size()` bahut bada rehta hai. 26 ke array aur alag `distinct` counter ke saath ye chook ho hi nahi sakti, aur array tez bhi hai.

**C++: `count[26]` aur `distinct` ke saath window.**

```cpp
int count[26] = {0};
int distinct = 0, left = 0, best = 0;
for (int right = 0; right < n; right++) {
    int c = s[right] - 'a';
    if (count[c] == 0) distinct++;
    count[c]++;
    while (distinct > k) {
        int d = s[left] - 'a';
        count[d]--;
        if (count[d] == 0) distinct--;
        left++;
    }
    best = max(best, right - left + 1);
}
cout << best << "\n";
```

**Java: wahi `int[26]` ke saath.**

```java
int[] count = new int[26];
int distinct = 0, left = 0, best = 0;
for (int right = 0; right < n; right++) {
    int c = s.charAt(right) - 'a';
    if (count[c] == 0) distinct++;
    count[c]++;
    while (distinct > k) {
        int d = s.charAt(left) - 'a';
        count[d]--;
        if (count[d] == 0) distinct--;
        left++;
    }
    best = Math.max(best, right - left + 1);
}
System.out.println(best);
```

Java me string ek token read (`in.next()`) se padho, character-by-character nahi, aur `charAt` use karo. `int[26]` us `HashMap` se kaafi tez hai jo har character ko box karta hai.

## Code likho

Agar chaal saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `distinct` sirf tab badhta hai jab ginti 0 se 1 jaaye?
- Kya `distinct` sirf tab ghat ta hai jab ginti 1 se 0 jaaye?
- Kya shrink condition `distinct > k` hai, taaki theek `k` letters wali window rahe?
- Kya length shrink ke **baad** record hoti hai, jab window valid hai?
- Kya har valid window record hoti hai, sirf theek `k` letters wali nahi?

[[code-tabs]]

Saare 5 programs 26 ka count array aur `distinct` counter rakhte hain, window ko ek letter se badhaate hain, jab tak andar `k` se zyada alag letters hain left se letters chhodte hain, aur sabse lambi valid window rakhte hain. Lengths zyada se zyada `2 · 10^5` hain, to har jagah saada `int` kaafi hai. C string ko `%s` se `200005` bytes ke buffer me padhta hai; Java use ek token ki tarah padhta hai.

## Jaancho aur seekho

Code ko Example 1 par chalao aur dekho window do baar sikudti hai.

[[visual:k-letters-dry-run]]

Window `aab` tak badhti hai, phir `c` use todta hai aur dono `a` chale jaate hain. Wo `bcbbc` tak badhti hai, length 5 par best. Aakhri `a` use phir todta hai, aur 4 letters jaate hain tab jaake sirf `c` aur `a` bachte hain.

**Time complexity:** O(n). `right` `n` baar chalta hai aur `left` kul milake zyada se zyada `n` baar; count array ke saath har kadam O(1) hai. `n = 2 · 10^5` par ye lagbhag `4 · 10^5` kadam hain, jabki brute force `2 · 10^10`.

**Space complexity:** Counts ke liye O(26) = O(1), plus string.

Dilchasp observations:

- **`distinct` counts ke 0 paar karne ke peeche chalta hai,** kabhi akele kadmon ke peeche nahi. State ki poori trick yahi hai.
- **Window har right end ke liye "yahan khatam hone wala sabse lamba" batati hai,** aur unme sabse accha jawab hai.
- **`k ≥` string ke letters ho to window kabhi nahi sikudti,** aur jawab `n` hai.
- **`k = 1` ise "ek letter ki sabse lambi line" bana deta hai**, ek accha chhota test.
- **`k = 2` ke saath wahi window** `longest-at-most-two-kinds` hai, aur "maujood letters" ki jagah "rangne wale letters" ke saath ye `longest-same-after-k-replacements` ban jaati hai.

Humne kaise test kiya:

- Brute force, har start se right chalte hue, ne har chhota test check kiya.
- Strings jahan letter jaata hai par uski copies rehti hain (jaise `abacabad`) har removal par `distinct` ghatana pakadti hain.
- `k` se kam alag letters wali strings "theek `k`" pakadti hain.
- `k = 1` aur lambi lines check karti hain ki window line ke poore paar sikudti hai.
- 2 · 10^5 random letters par `k = 26`, aur `k` se kam letters me ghoomne wali strings, brute force se lagbhag `2 · 10^10` kadam chalwaati hain.
- Best blocks string ke shuru, beech aur end me.

Aam galtiyan:

- Har baar letter jaane par `distinct` ghatana.
- Sirf theek `k` letters wali windows record karna.
- Shrink se pehle length record karna, jab window abhi tooti hai.
- Hash map use karna aur 0 ginti wale letters erase na karna.
- Har start ke liye ginti phir se shuru karna, jo O(n^2) hai.
- `while` ki jagah `if` use karna aisi check ke saath jo monotone nahi, taaki window tooti reh sake.

Is chapter ke related problems: `longest-at-most-two-kinds` (`k = 2` ke saath wahi window), `longest-same-after-k-replacements` (ek window jahan niyam badalne wale letters ginta hai), aur `count-subarrays-product-below` (wahi dhaancha, par sabse lambi dhoondhne ki jagah windows ginna).

Interview follow-ups:

- **Agar characters koi bhi Unicode hon, 26 letters nahi?** Character se count ka hash map use karo, aur ginti 0 hone par character erase karo; tab `distinct` map ka size hai.
- **Agar zyada se zyada `k` letters wali substrings ginni hon?** Maximum lene ki jagah har `right` ke liye `right - left + 1` jodo. Theek `k` ke saath: `atMost(k) - atMost(k - 1)`.
- **Agar block khud print karna ho?** Jab `best` sudhre tab `left` aur `right` yaad rakho, aur `s.substr(bestLeft, best)` print karo.
- **Agar string stream me aaye aur store na kar sako?** Sikudte waqt window ko `s[left]` chahiye, to window ke letters ek queue me rakho; memory sabse lambi window jitni hai.
- **Agar queries alag `k` values poochhein?** Har query par window ek baar chalao, har ek O(n); ya dhyaan do ki jawab `k` ke saath sirf badhta hai aur `k` ki saari 26 values `26 · n` kadmon me nikaalo.

**Revision card:** `count[26]` + `distinct`; `s[right]` jodo (agar uski ginti 0 thi to `distinct++`); `while distinct > k`: `count[s[left]]--`, `distinct--` sirf 0 par, `left++`; `max(right - left + 1)` record karo; O(n).

**Letters wali window ko counts chahiye, set nahi: letter tabhi jaata hai jab uski aakhri copy jaaye, aur sirf usi pal `distinct` ghat sakta hai.**
