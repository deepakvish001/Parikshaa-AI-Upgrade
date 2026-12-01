## Samasya

**`n` licence numbers `a[1..n]` (har ek 10^9 tak) aur ek length `k` di hai. `k` lagaatar numbers ke un hisson ko gino jinme saare `k` numbers alag hain.**

```
Input:
7 3
4 9 4 2 7 2 5

Output:
3
```

3 stalls ke 5 hisse hain `4 9 4`, `9 4 2`, `4 2 7`, `2 7 2` aur `7 2 5`. Pehla 4 repeat karta hai aur chautha 2. Baaki 3 me se har ek me 3 alag maalik hain, to jawab 3 hai.

## Samasya samjho

Turant code par mat koodo. Pehle "har stall ka maalik alag hai" ko aisi cheez me badalte hain jise gin sakein.

Hissa **`k` lagaatar numbers** hai. 0-based indices ke saath, index `i` par khatam hone wala hissa `i - k + 1 .. i` hai. Pehla `i = k - 1` par khatam hota hai aur aakhri `i = n - 1` par, to **`n - k + 1` hisse** hain. Example me `7 - 3 + 1 = 5`.

Hissa fair hai jab **uske andar koi number repeat nahi hota**. Yahi baat doosre tareeke se: **hisse me theek `k` distinct values hain**. Agar koi number do baar aata, to distinct ginti zyada se zyada `k - 1` hoti. To "saare alag" matlab "distinct ginti = `k`", aur ye wo ginti hai jise window slide karte hue rakhna hum pehle se jaante hain.

Kuch details:

- **Door door ke barabar numbers theek hain.** `7 7 3 3 7 3` me `k = 2` ke saath, hissa `3 7` fair hai chahe 7 kahin aur bhi aata ho. Sirf window ke andar ke numbers maayne rakhte hain.
- **Numbers 10^9 jitne bade ho sakte hain.** Hum value se hi index hone wala array nahi bana sakte. Hume map chahiye, ya pehle har value ko ek chhote rank se badalna hoga (compression).
- **`k = 1` par har hissa fair hai,** kyunki 1 number repeat nahi ho sakta. Tab jawab `n` hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> for every window of k: count its distinct values -> count the windows where that is k -> print it
```

> **Note:** "Saare alag" wahi hai jo "distinct ginti size ke barabar". Haan/na wali shart ko aise number me badalna jise rakha ja sake, window problem me aksar sabse zaroori kadam hota hai.

### Input ke baare me sawaal

- Kitne stalls? **1 se 10^5 tak.**
- Hissa kitna lamba? **1 se `n` tak.** `k = n` par 1 hissa hai, poori line.
- Licence number kitna bada? **1 se 10^9 tak.** Ye 32-bit `int` me aata hai, par array ka index banne ke liye bahut bada hai.
- Kya input me numbers repeat ho sakte hain? **Haan,** poori baat hi yahi hai.

### Output ke baare me sawaal

- Kya print karte hain? **1 number: kitne hisse fair hain.**
- Kya ye 0 ho sakta hai? **Haan,** jaise jab har stall ka maalik ek hi ho aur `k ≥ 2`.
- Kya ye `n` ho sakta hai? **Sirf jab `k = 1`,** kyunki `n - k + 1` hisse hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 7, k = 3`, numbers `4 9 4 2 7 2 5` → `3`.

**Kyun ye example?** Isme fair aur unfair windows mili hui hain. Number 4 pehli 3 windows me hai, ek ya do baar, aur phir nikal jaata hai. Number 9 nikalta hai aur uska count 0 par girta hai. Jo counter us girne ko sahi nahi sambhaalta wo yahan tootta hai.

**Example 2:** `n = 6, k = 2`, numbers `7 7 3 3 7 3` → `3`.

**Kyun ye example?** Numbers window se nikalte hain aur wapas aate hain. 7 windows 0, 1, 3 aur 4 me hai, par window `3 3` me koi 7 nahi. Ye dikhata hai ki "kya ye number pehle dekha?" galat sawaal hai; sirf "kya ye abhi andar hai?" maayne rakhta hai.

**Example 3:** `n = 5, k = 5`, numbers `1000000000 1 999999999 2 5` → `1`.

**Kyun ye example?** `k = n`, to 1 window hai aur koi slide nahi. Values 10^9 ke paas hain, to value se index hone wala array namumkin hai.

Chalo Example 1 par index 0 se shuru karte hain aur har window haath se check karte hain:

```
index:  0 1 2 3 4 5 6
number: 4 9 4 2 7 2 5
```

- Window `0..2` = `4 9 4`: 4 do baar. Distinct values {4, 9}, 3 me se 2. Fair nahi.
- Window `1..3` = `9 4 2`: {9, 4, 2}, 3 me se 3. Fair.
- Window `2..4` = `4 2 7`: {4, 2, 7}, 3 me se 3. Fair.
- Window `3..5` = `2 7 2`: {2, 7}, 3 me se 2. Fair nahi.
- Window `4..6` = `7 2 5`: {7, 2, 5}, 3 me se 3. Fair.

3 fair windows. Yahi shabdon me brute force hai: har window ke liye uske numbers ek set me jama karo aur set ka size `k` se compare karo.

Observations:

- **Window theek tab fair hai jab uski distinct ginti `k` ho.**
- **Padosi windows `k - 1` numbers share karti hain.** Sirf 1 number andar aata hai aur 1 bahar jaata hai.
- **Distinct ginti ke liye counts chahiye, sirf set nahi.** Jab 4 window `0..2` se nikalta hai, ek 4 abhi bhi andar hai (index 2 par). Agar hum sirf set rakhte, to 4 hatana galat hota. Hume pata hona chahiye ki andar **kitne** 4 hain.
- **Number window me rehna tabhi band karta hai jab uska count 0 par pahunche.** Usi pal distinct ginti 1 ghatti hai.

### Brute force

Seedha tareeka har window ke liye ek set banata hai.

```
good = 0
for start = 0 to n - k:
    seen = empty set
    for j = start to start + k - 1:
        add a[j] to seen
    if size of seen == k: good = good + 1
print good
```

Ye saaf taur par sahi hai: set har value ki 1 copy rakhta hai, to uska size distinct ginti hai.

Ye kitna dheema hai? Ye `n - k + 1` windows karta hai, har ek me `k` set inserts, to lagbhag `(n - k + 1) · k` inserts. Ye `k = n / 2` ke paas sabse bada hai: lagbhag `n^2 / 4`. `n = 10^5` ke liye ye **2.5 · 10^9 inserts** hai, aur set insert 1 simple kadam nahi: tree set lagbhag `log k` comparisons aur ek memory allocation karta hai. Isme minute lagenge, 1 second nahi. Hamare tests theek yahi case use karte hain, aur C++ me brute force time se bahar ho jaata hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Har window ka naya set ek library call ke andar O(n · k) loop chhupa deta hai. Jab "har window ka naya container" dikhe, to inserts gino.

### Optimal

Current window ke liye **1 frequency map** rakho: number → wo andar kitni baar hai. Aur niyam rakho: **key tabhi tak rehti hai jab tak uska count kam se kam 1 ho**. Tab map ka size theek distinct ginti hai.

Jab window `i` par khatam hone ke liye slide karti hai:

- `a[i]` **andar aata hai**: `cnt[a[i]] = cnt[a[i]] + 1`. Agar wo nahi tha, to nayi key aati hai aur size 1 badhta hai.
- `a[i - k]` **bahar jaata hai** (sirf jab `i ≥ k`): `cnt[a[i - k]] = cnt[a[i - k]] - 1`. **Agar wo count ab 0 hai, to key erase karo.** Size 1 ghatta hai.
- Agar `i ≥ k - 1`, to window `i - k + 1 .. i` poori hai: wo fair hai jab `size == k`.

Chalo index ka hisaab check karte hain. `i - 1` par khatam hone wali window `i - k .. i - 1` hai. `i` par khatam hone wali window `i - k + 1 .. i` hai. Sirf index `i - k` purani window me hai aur nayi me nahi. To `a[i - k]` bahar jaata hai, `a[i - k + 1]` nahi: wo nayi window ka pehla number hai, abhi andar.

Chalo Example 1 chalte hain. Map `{number: count}` ki tarah dikhaya hai.

- `i = 0`: 4 jodo. `{4: 1}`. Abhi poori nahi.
- `i = 1`: 9 jodo. `{4: 1, 9: 1}`. Abhi poori nahi.
- `i = 2`: 4 jodo. `{4: 2, 9: 1}`. Window `0..2`: size 2, 3 nahi. Fair nahi.
- `i = 3`: 2 jodo, phir `a[0] = 4` hatao: `{4: 1, 9: 1, 2: 1}`. 4 rehta hai, uska count 1 hai. Size 3. Fair, `good = 1`.
- `i = 4`: 7 jodo, `a[1] = 9` hatao: count 0, 9 erase. `{4: 1, 2: 1, 7: 1}`. Size 3. Fair, `good = 2`.
- `i = 5`: 2 jodo, `a[2] = 4` hatao: count 0, 4 erase. `{2: 2, 7: 1}`. Size 2. Fair nahi.
- `i = 6`: 5 jodo, `a[3] = 2` hatao: count 1, rakho. `{2: 1, 7: 1, 5: 1}`. Size 3. Fair, `good = 3`.

Hum 3 print karte hain, haath wale jaisa hi.

**Ye sahi kyun hai?** Har kadam ke baad map window `i - k + 1 .. i` ke har number ke liye rakhta hai ki wo wahan kitni baar hai, aur koi doosri key nahi: hum andar aaya 1 number jodte hain, bahar gaya 1 ghatate hain, aur 0 par pahunchi keys erase karte hain. To size window ki distinct ginti hai, aur window theek tab fair hai jab size `k` ho.

Ab lalchaane wale galat mod.

Pehla hai **0 par erase karna bhool jaana**. Count ghatta hai, key value 0 ke saath rehti hai, aur sab theek lagta hai kyunki counts sahi hain. **Par ye galat jawab deta hai!** `size()` keys ginta hai, aur 0 count wali key bhi key hai. Example 1 par `i = 4` ke baad map `{4: 1, 9: 0, 2: 1, 7: 1}` hai, size 4. Window `4 2 7` fair hai, par 4 3 ke barabar nahi, to wo gini nahi jaati. Seekh: agar map ka size "distinct" ki tarah use karte ho, to map me sirf wahi values honi chahiye jo sach me andar hain. Java me `cnt.remove(key)` bulao; C++ me `cnt.erase(key)`; Python me `del cnt[key]`.

Doosra hai **1 se daryaadil hona**: window ko tab ginna jab usme kam se kam `k - 1` distinct numbers hon. Ye "zyada se zyada 1 duplicate" aur "koi duplicate nahi" ko mila dene se, ya comparison me off-by-one se aa sakta hai. Example 1 par ye saari 5 windows ginta hai, kyunki har ek me kam se kam 2 alag numbers hain. Niyam theek hai: `size == k`.

Teesra hai **galat number hatana**: `a[i - k]` ke bajaye `a[i - k + 1]`. Ye is chapter ka classic off-by-one hai. Jo number sach me nikla wo map me reh jaata hai, aur jo abhi andar hai uska ek count kam ho jaata hai. Kabhi kabhi chhote tests par galtiyan ek doosre ko kaat deti hain, isliye ye khatarnak hai. `i = k` se check karo: window `0..k-1` se `1..k` par jaati hai, to index 0 ko jaana chahiye, aur `k - k = 0`.

> **Note:** Map ko window banane me 2 lines poora matlab uthaati hain: `cnt[a[i - k]] -= 1` aur "0 ho to erase karo". Inhe hamesha saath likho.

**C++: ek `unordered_map<int, int>` jo 0 par erase karta hai.**

```cpp
unordered_map<int, int> cnt;
int good = 0;
for (int i = 0; i < n; i++) {
    cnt[a[i]]++;
    if (i >= k) {
        int y = a[i - k];
        if (--cnt[y] == 0) cnt.erase(y);
    }
    if (i >= k - 1 && (int)cnt.size() == k) good++;
}
cout << good << "\n";
```

C++ me `cnt[x]` sirf padhne se bhi, agar key nahi hai, to wo value 0 ke saath ban jaati hai. Ye explicitly erase karne ki 1 aur wajah hai, aur "kya wo hai?" poochhne ke liye kabhi `cnt[x]` se test mat karo; `cnt.count(x)` ya `find` use karo.

**Java: `merge` aur `remove` ke saath ek `HashMap<Integer, Integer>`.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>();
int good = 0;
for (int i = 0; i < n; i++) {
    cnt.merge(a[i], 1, Integer::sum);
    if (i >= k) {
        int y = a[i - k];
        int c = cnt.get(y) - 1;
        if (c == 0) cnt.remove(y);
        else cnt.put(y, c);
    }
    if (i >= k - 1 && cnt.size() == k) good++;
}
System.out.println(good);
```

`merge(a[i], 1, Integer::sum)` nayi key ke liye 1 rakhta hai aur warna 1 jodta hai. Bahar jaane wale number ke liye, hum uska count padhte hain, ghatate hain, aur ya to key remove karte hain ya naya count wapas rakhte hain.

## Code likho

Agar map ki tasveer saaf hai, to code chhota hai. Pehle sanity checks:

- Kya window sirf `i = k - 1` se poori hai?
- Kya bahar jaane wala number `a[i - k]` hai, aur sirf jab `i ≥ k`?
- Kya key usi pal erase hoti hai jab uska count 0 par pahunche?
- Kya test `size == k` hai, `≥ k - 1` nahi?
- `k = 1` par kya har window gini jaati hai?
- Kya values map ki keys hain (ya compressed), array ke index nahi?

[[code-tabs]]

Python, C++, Java aur JavaScript hash map aur uska size use karte hain. C me map nahi hai, to wo pehle values ko **compress** karta hai: ek copy sort karta hai, har value ko sorted copy me uski position se badalta hai (binary search se mili), aur phir `n` size ka saada count array kaam karta hai. Wo distinct ginti ek variable me rakhta hai: +1 jab count 0 se 1 ho, −1 jab 1 se 0 ho. Ye key erase karne wala hi idea hai, array ke saath likha hua.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur keys ko aate jaate dekhte hain.

[[visual:fair-row-dry-run]]

Pehli window me 2 alag maalik hain. Phir 3, 3, 2 aur 3. Key 9 nikalte hi erase hoti hai, aur key 4 tab erase hoti hai jab doosri baar 4 nikalta hai. 3 windows 3 keys tak pahunchti hain.

**Time complexity:** Expected O(n). Har kadam 1 insert, zyada se zyada 1 decrement aur 1 erase karta hai, hash map me sab average O(1). Tree map (`std::map`, `TreeMap`) ke saath ye O(n log k) hai. `n = 10^5` ke liye dono brute force ke 2.5 · 10^9 inserts ke saamne bahut chhote hain.

**Space complexity:** O(k). Map me kabhi `k` se zyada keys nahi hoti, kyunki har key window ke andar ka number hai.

Dilchasp observations:

- **"Saare alag" = "distinct ginti size ke barabar".** Phir ye window ginti hai.
- **Jab window ke andar values repeat hon to set kaafi nahi.** 1 copy hatane se value nahi hatni chahiye.
- **0 par erase karo, warna size jhooth bolta hai.** Window-with-map code ka ye sabse aam bug hai.
- **Badi values matlab map ya compression.** Value se index hone wala array sirf chhoti values ke liye kaam karta hai, jaise letters.
- **Bahar jaane wala index `i - k` hai.** Ise `i = k` par check karo: index 0 jaata hai.

Humne kaise test kiya:

- Brute force ne, har window ka set bana kar, har chhota test check kiya.
- Jin windows me number nikal kar jaldi wapas aata hai wo kabhi erase na karne wala map pakadti hain.
- Theek 1 repeat jodi wali windows `≥ k - 1` pakadti hain.
- Khaas doori par repeats wali lines `a[i - k + 1]` hatana pakadti hain.
- `k = 1`, `k = n`, saare barabar aur saare alag chhor ke jawab `n`, 0 aur 1 check karte hain.
- 10^9 ke paas wali values value se index hone wala array namumkin banati hain.
- 10^5 saare-alag numbers ki lines `n / 2` ke paas `k` ke saath har-window set se lagbhag 2.5 · 10^9 inserts karwati hain.

Aam galtiyan:

- Count 0 par pahunchne par key erase na karna.
- Distinct ginti ko `k - 1` se compare karna ya `≥` use karna.
- `a[i - k]` ke bajaye `a[i - k + 1]` hatana.
- Pehli window poori hone se pehle windows ginna.
- 10^9 tak ki values se index hone wala array use karna.
- Har window ke liye set dobara banana.

Is chapter ke related problems: `first-negative-each-window` (aisi window jo positions queue me rakhti hai), `exact-d-distinct-windows` (wahi map, par theek `d` distinct values wali windows ginna), aur `window-most-common-changes` (window map jo sabse aam value bhi track karta hai).

Interview follow-ups:

- **Agar zyada se zyada 1 repeated value wali windows chahiye?** Map ke saath ek counter rakho ki kitni values ka count ≥ 2 hai; ye sirf tab badalta hai jab count 1 → 2 ya 2 → 1 jaaye.
- **Agar `k` tay nahi aur hume saare-alag numbers wala sabse lamba hissa chahiye?** Ye variable window hai: right sira badhao, aur jab tak naya number pehle se andar hai left sira badhao. Ye agla chapter hai.
- **Agar values chhoti hon, jaise letters `a` se `z`?** `int[26]` count array aur ek distinct counter use karo. Ye map se tez hai, aur kuch erase nahi karna.
- **Agar bahut saare queries hon, har ek ka apna `k`?** Har `i` ke liye same value wala sabse paas ka pichhla index dhoondho; window `i - k + 1 .. i` fair hai jab uske andar ka sabse bada aisa index `i - k + 1` se chhota ho. Running maximum ke saath ye har `k` ka jawab O(n) me deta hai.
- **Kya koi attacker tumhara hash map dheema kar sakta hai?** C++ `unordered_map` me khaas inputs bahut collisions la sakte hain. Custom hash, ya compression ke saath array, isse bachata hai.

**Revision card:** window ka frequency map; `a[i]` jodo; `i ≥ k` par `a[i - k]` ghatao aur 0 par erase karo; `i ≥ k - 1` par fair jab `size == k`; expected O(n), O(k) space.

**Map tabhi bata sakta hai ki window me kitni alag values hain jab wo har us value ko bhool jaaye jo nikal chuki hai: 0 par erase karo, aur size sach bolta hai.**
