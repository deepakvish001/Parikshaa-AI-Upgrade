## Samasya

**`n` room numbers ki ek sorted list di hai jisme ek room dohra sakta hai. `q` sawaalon ka jawab do: room `x` ke liye wo pehli aur aakhri 1-based line print karo jis par `x` hai, ya `-1 -1` agar `x` list par nahi hai.**

```
Input:
8 3
101 101 104 104 104 107 110 110
104 105 101

Output:
3 5
-1 -1
1 2
```

Room 104 lines 3, 4 aur 5 bharta hai, to uska block `3 5` hai. Room 105 sheet par nahi hai, to hum `-1 -1` print karte hain. Room 101 lines 1 aur 2 bharta hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki sheet kaisi dikhti hai aur "block" kya hai.

Room numbers **non-decreasing order** me hain. Yahi ek baat poori samasya tay karti hai: **ek room ki saari lines ek doosre ke bagal me baithti hain**. Agar room 104 line 3 par hota aur phir line 5 par, to line 4 par 104 aur 104 ke beech ka number hona chahiye, jo phir se 104 hai. To ek room kabhi 2 alag jagah nahi aata. Wo lines ka 1 block hai, ya kuch nahi.

To har poochhe gaye room ke liye hume 2 numbers chahiye, uske block ki **pehli line** aur uske block ki **aakhri line**. 1 student wale room ka block 1 line ka hai, aur tab dono numbers same hain, jaise teesre sample me room 12 ke liye `6 6`.

Wo details jo output tay karti hain:

- **Lines 1 se gini jaati hain.** Hamare arrays 0-based hain, to print se pehle 1 jodte hain.
- **Gayab room `-1 -1` print karta hai.** 1 number nahi, khaali line nahi: 2 numbers, dono -1.
- **Ek hi room kai baar poochha ja sakta hai.** Har sawaal ka jawab apni line par, poochhne ke order me.
- **Poochha gaya room har room se neeche, har room se upar, ya 2 rooms ke beech ke gap me ho sakta hai.** Ye 3 sab "gayab" hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read the sheet -> for every asked x: first line of x, last line of x (or -1 -1) -> print
```

> **Note:** Search code karne se pehle 1 sentence me bolo ki sorted order ke hisaab se jawab kya hai. Yahan: "pehli line wo pehli line hai jiska room kam se kam `x` hai, agar us line par `x` hai". Aisa sentence seedha binary search ki condition ban jaata hai.

### Input ke baare me sawaal

- Sheet kitni lambi? **1 se 5 · 10^4 lines tak.**
- Kitne sawaal? **1 se 5 · 10^4 tak.**
- Kya sheet sorted hai? **Haan, non-decreasing.** Barabar padosi allowed hain.
- Room number kitna bada? **1 se 10^6 tak.** `int` me aaraam se aata hai.
- Kya poochha gaya room har room se chhota ho sakta hai? **Haan,** aur har room se bada bhi.

### Output ke baare me sawaal

- Kitni lines? **Theek `q`,** har sawaal ki 1.
- Gayab room ke liye kya print hota hai? **`-1 -1`.**
- Kya 2 alag output sahi ho sakte hain? **Nahi.** Block ki pehli aur aakhri line tay hai.

Chhote sawaal, par har ek code badalta hai: print karte waqt `+ 1`, gayab room ka check, aur ye baat ki hum `x` ke barabar pehli mili line par ruk nahi sakte.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** sheet `101 101 104 104 104 107 110 110`, rooms `104 105 101` → `3 5`, `-1 -1`, `1 2`.

**Kyun ye example?** Isme length 2 aur 3 ke blocks hain, sheet ki bilkul shuruaat par ek block hai, aur ek gayab room hai jo gap me padta hai. Ye dimaag me rakhne layak chhota hai aur phir bhi dono searches ko asli kaam karte dikhata hai.

**Example 2:** sheet `7 7 7 7 7`, rooms `7 6 8` → `1 5`, `-1 -1`, `-1 -1`.

**Kyun ye example?** Ek block poori sheet hai, to pehli line line 1 hai aur aakhri line `n`. Baaki 2 rooms har room se thoda neeche aur thoda upar hain, wo 2 sire jahan search list se bahar bhaagta hai.

**Example 3:** sheet `2 4 6 8 10 12`, rooms `12 2 7` → `6 6`, `1 1`, `-1 -1`.

**Kyun ye example?** Har block 1 line ka hai, to pehli aur aakhri line barabar hain. Room 12 aakhri line par hai aur room 2 pehli par, wo 2 jagah jahan off-by-one chhupta hai.

Chalo Example 1 par room 104 ke liye index 0 se shuru karte hain aur bas chalte hain:

- index 0: 101, 104 se neeche.
- index 1: 101, 104 se neeche.
- index 2: 104. **Pehli line mili: line 3.**
- index 3: 104, abhi bhi 104.
- index 4: 104, abhi bhi 104.
- index 5: 107, 104 se upar. **Block index 4 par khatam hua, line 5.**

Ye chaal hi brute force hai. Room 105 ke liye chaal index 4 par 104 paar karti hai aur index 5 par 107 se milti hai, 105 kabhi dekhe bina, to `-1 -1` print hota hai.

Observations:

- **Block se pehle ki har line par `x` se neeche ka room hai.** Block se aage ki har line par kam se kam `x` ka room hai. To sheet par "room kam se kam `x`" false, false, ..., phir true, true, ... hai. Ye ek **monotone predicate** hai, aur block ki pehli line uska **first true** hai.
- **Block ke ant tak ki har line par zyada se zyada `x` ka room hai,** aur uske baad ki har line par `x` se upar ka room. To "room zyada se zyada `x`" true, ..., true, phir false, ... hai. Block ki aakhri line uska **last true** hai.
- **"Kam se kam `x`" ka first true tab bhi milta hai jab `x` gayab ho,** bas koi room kam se kam `x` ho. Tab wo agle bade room ki taraf ishaara karta hai. Isliye use paane ke baad hume **check karna hai ki usme `x` hai**.
- **`x` wali 1 line dhoondhna kaafi nahi.** Plain search jis line se pehle takraata hai wahin rukta hai, jo block ke andar kahin bhi ho sakti hai.

### Brute force

Seedha tareeka har sawaal ke liye poori sheet par chalta hai.

```
for each asked x:
    first = -1, last = -1
    for i = 1 to n:
        if r[i] == x:
            if first == -1: first = i
            last = i
    print first, last
```

Ye saaf taur par sahi hai: ye har line dekhta hai, pehli dikhi line rakhta hai aur `last` ko sabse nayi line par khiskaata rehta hai.

Ye kitna dheema hai? Har sawaal `n` checks leta hai, to saare sawaal `n · q`. Limits par ye `5 · 10^4 · 5 · 10^4 = 2.5 · 10^9` checks hain. C++ ko bhi iske liye kuch second chahiye, aur limit 1 second hai. Chhote tests ke liye ye accha checker hai, aur yahi hamara `brute.py` hai.

### Optimal

Lesson ne auzaar diya: monotone predicate par binary search lagbhag `log2 n` looks me boundary dhoondh leta hai. `n = 5 · 10^4` ke liye ye har search me lagbhag 16 looks hai, dono ke liye 32. Hum lesson ka **ek hi template** rakhte hain.

**Search 1, pehli line.** Condition `a[mid] >= x` hai. Jab wo true ho, `mid` pehli line ho sakti hai, to use yaad rakhte hain aur aur left dekhte hain. Jab false ho, pehli line right me hai.

```
first = n                      // n means "no room is at least x"
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] >= x: first = mid, hi = mid - 1
    else:           lo = mid + 1
```

Loop ke baad `first` wo pehla index hai jiska room kam se kam `x` hai, ya `n` agar aisa koi nahi. Ab check: **agar `first == n` ya `a[first] != x`, to room `x` gayab hai**. 2 tests ka order zaroori hai: jab `first == n`, to `a[first]` array ke bahar hai, isliye pehle `first == n` test karte hain aur ruk jaate hain.

**Search 2, aakhri line.** Condition `a[mid] <= x` hai. Jab wo true ho, `mid` aakhri line ho sakti hai, to use yaad rakhte hain aur aur right dekhte hain.

```
last = -1
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= x: last = mid, lo = mid + 1
    else:           hi = mid - 1
```

Ise hum sirf tab chalaate hain jab `x` maujood ho, to `last` hamesha set hota hai. Phir `first + 1` aur `last + 1` print karte hain.

Chalo Example 1 par room 104 ke liye chalte hain. 0-based indexes me sheet:

```
index: 0   1   2   3   4   5   6   7
room:  101 101 104 104 104 107 110 110
```

Search 1:

- `lo = 0, hi = 7`, `mid = 3`, room 104 `>= 104`: true. `first = 3`, `hi = 2`.
- `lo = 0, hi = 2`, `mid = 1`, room 101 `>= 104`: false. `lo = 2`.
- `lo = 2, hi = 2`, `mid = 2`, room 104: true. `first = 2`, `hi = 1`.
- `lo = 2 > hi = 1`: ruko. `first = 2`, aur `a[2] = 104`, to room maujood hai.

Search 2:

- `lo = 0, hi = 7`, `mid = 3`, room 104 `<= 104`: true. `last = 3`, `lo = 4`.
- `lo = 4, hi = 7`, `mid = 5`, room 107: false. `hi = 4`.
- `lo = 4, hi = 4`, `mid = 4`, room 104: true. `last = 4`, `lo = 5`.
- `lo = 5 > hi = 4`: ruko. `last = 4`.

Hum `3 5` print karte hain. Dhyaan do ki dono searches pehle index 3 par takraaye, block ke beech ki ek line. **Plain search wahin ruk jaata aur `4 4` print karta.** Boundary searches match par nahi rukte; wo use likh lete hain aur dabaate rehte hain.

Room 105: search 1 `first = 5` par khatam hota hai, kyunki index 5 (107) kam se kam 105 wala pehla room hai. Par `a[5] = 107` hai, 105 nahi, to hum `-1 -1` print karte hain aur search 2 chhod dete hain.

Room 101: search 1 index 3 aur index 1 se aage left jaakar `first = 0` par pahunchta hai. Search 2 index 0 se right jaata hai aur `last = 1` par rukta hai. Hum `1 2` print karte hain.

**Ye sahi kyun hai?** Kyunki sheet sorted hai, `a[i] >= x` indexes ke ek prefix par false hai aur baaki par true. First-true loop ye vaada nibhaata hai: `lo` ke left ka har index false hai, `hi` ke right ka har index true hai, aur `first` ab tak dekha sabse left true index hai. Jab `lo > hi` hota hai to 2 hisse mil jaate hain, to `first` sabse left true index hai. Agar usme `x` hai, to wo block ki pehli line hai, kyunki har pehle wali line `x` se neeche hai. Last-true loop `a[i] <= x` ke saath iska aaina hai. Uske jawab me zyada se zyada `x` ka room hai aur har baad wali line `x` se upar hai; kyunki `x` maujood hai, us line par theek `x` hai aur wo block ka ant hai.

Ab lalchaane wale galat raaste.

Pehla hai plain search dobara use karna: `a[mid] == x` par ruk jaana. Example 2 me room 7 ke saath pehla look `mid = 2` hai, jisme 7 hai, aur search ruk jaata hai. Ye `3 3` print karta hai. **Lekin ye galat jawab hai!** Block lines 1 se 5 hai. Seekh: **boundary search barabari par kabhi nahi rukta.** Wo candidate likhta hai aur jis boundary ko chahta hai uski disha me chalta rehta hai.

Doosra galat raasta check bhoolna hai. Library code ise aasan bana deta hai: `lower_bound` `first` deta hai, `upper_bound` aakhri copy ke theek baad ka index deta hai. Agar `x` gayab hai, to dono same index lautaate hain, agla bada room. Jo program sirf "kya `lower_bound` end hai?" check karta hai wo Example 1 me room 105 ke liye `6 5` print karta hai, aisa block jiska ant uski shuruaat se pehle hai. Jab `x` gayab ho sakta hai, **hamesha check karo ki mili line par `x` hai**.

Teesra galat raasta wo sudhaar hai jo "lagbhag binary search" hai: plain search se `x` ki 1 copy dhoondho, phir left aur right chalo jab tak padosi `x` hain. Ye sahi hai, aur chhote blocks par tez hai. Par jab 1 room poori sheet bhar de, to har chaal phir `n` kadam hai, aur aise `q` sawaal `2.5 · 10^9` kadam lete hain, brute force jitna. Hamare tests me theek aisi sheet hai.

> **Note:** C++ library me ye 2 searches pehle se hain: `lower_bound(a.begin(), a.end(), x)` `a[i] >= x` wala pehla index hai, aur `upper_bound(...)` `a[i] > x` wala pehla index hai, jo `last + 1` hai. Python me `bisect_left` aur `bisect_right` hain. Ye same jawab dete hain. Kai library versions range ko half-open rakhte hain, `lo < hi` ke saath `hi = mid`; is course me hum closed `lo <= hi` template haath se likhte hain, taaki ek hi loop ki shakal har problem dhak le.

**C++: 1 poochhe gaye room ke liye 2 searches.**

```cpp
int first = n;
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= x) { first = mid; hi = mid - 1; }
    else lo = mid + 1;
}
if (first == n || a[first] != x) {
    out += "-1 -1\n";
} else {
    int last = -1;
    lo = 0; hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= x) { last = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    out += to_string(first + 1) + " " + to_string(last + 1) + "\n";
}
```

**Java: wahi 2 searches.**

```java
int first = n;
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= x) { first = mid; hi = mid - 1; }
    else lo = mid + 1;
}
if (first == n || a[first] != x) {
    out.append("-1 -1\n");
} else {
    int last = -1;
    lo = 0; hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= x) { last = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    out.append(first + 1).append(' ').append(last + 1).append('\n');
}
```

`mid = lo + (hi - lo) / 2` lesson ka surakshit beech hai. Yahan `lo + hi` bhi `int` me aa jaata, par har baar surakshit tareeke se likhne ka matlab hai ki iske baare me kabhi sochna nahi padta.

## Code likho

Ye blank-file problem hai, to reading aur printing bhi tum likhte ho. Agar upar ke 2 loops saaf hain, to baaki chhota hai. Pehle sanity checks:

- Kya search 1 `>=` use karta hai aur true par `hi = mid - 1` karta hai?
- Kya search 2 `<=` use karta hai aur true par `lo = mid + 1` karta hai?
- Kya `first` `n` se shuru hota hai, aur kya `first == n` `a[first]` se pehle test hota hai?
- Kya gayab room `-1 -1` print hota hai, apni line par?
- Kya dono jawab plus 1 print hote hain?
- Output ki `5 · 10^4` lines ke saath, kya output 1 buffer me jama hota hai (ek string, ek `StringBuilder`, ek baar join hui list)?

[[code-tabs]]

Saare 5 programs sheet ek baar padhte hain, phir har poochhe gaye room ke liye `a[mid] >= x` par first-true search chalaate hain, nateeja check karte hain, aur `a[mid] <= x` par last-true search chalaate hain. C++ `ios::sync_with_stdio(false)` use karta hai, Java output ke liye `BufferedReader` ke saath `StringTokenizer` aur `StringBuilder` use karta hai, aur Python poora input ek baar me `sys.stdin.buffer.read()` se padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har search ko apni boundary ki taraf dabte dekhte hain.

[[visual:roll-call-dry-run]]

Room 104 ke liye pehla search index 3 par, phir index 2 par takraata hai, aur `first` line 3 par rakhkar rukta hai. Doosra search index 3 par, phir index 4 par takraata hai, aur `last` line 5 par rakhkar rukta hai. Room 105 line 6 par rukta hai, jisme 107 hai, to check `-1 -1` print karta hai. Room 101 left me line 1 tak aur right me line 2 tak khisakta hai.

**Time complexity:** O((n + q) · log n). Padhna O(n + q) hai, aur har sawaal lagbhag `log2 n` looks ke 2 binary searches leta hai. `n = q = 5 · 10^4` ke liye ye lagbhag `5 · 10^4 · 32 = 1.6 · 10^6` looks hai, brute force ke `2.5 · 10^9` ke saamne.

**Space complexity:** sheet ke liye O(n). Searches sirf kuch variables use karte hain.

Dilchasp observations:

- **Sorted list "`x` kahan shuru hota hai?" ko monotone predicate bana deti hai.** `a[i] >= x` false hai, phir true.
- **First true aur last true ek hi loop hain.** Sirf condition aur true par jis taraf chalte ho wo badalta hai.
- **Boundary search me barabari par kabhi mat ruko.** Likho aur dabaate raho.
- **First true kisi doosri value par ishaara kar sakta hai.** Bharosa karne se pehle check karo ki usme `x` hai.
- **Block ki lambai muft me milti hai:** `last - first + 1` students room `x` me rehte hain.

Humne ise kaise test kiya:

- Poori sheet par chalne wale brute force ne har chhota test check kiya.
- Jin sheets me 1 room sab kuch bharta hai wo "match par ruko" wali galti pakadti hain aur block par chalne wale idea ko dheema banati hain.
- Har room se neeche, har room se upar aur gaps wale rooms gayab ya galat check pakadte hain.
- Pehli aur aakhri line wale rooms 0-based output aur ek sira chhodne wali loop seemaayein pakadte hain.
- Sabse bade tests me `5 · 10^4` lines aur `5 · 10^4` sawaal hain.

Aam galtiyan:

- `a[mid] == x` par ruk jaana.
- Pehle `first == n` test kiye bina `a[first] != x` test karna.
- Search 1 me `>=` ki jagah `>` use karna, jo block ke baad wali line deta hai.
- 0-based lines print karna.
- 1 copy se left aur right chalna, jo bade block par har sawaal O(n) hai.
- Har line par ek baar `endl` ya `System.out.println` se print karna, jo `5 · 10^4` lines ke liye dheema hai.

Is chapter ke related problems: `last-affordable-day` (sirf last true, budget ke saamne prices par), `register-span-between-names` (1 naam ki pehli line aur doosre ki aakhri line), aur `rotation-count-of-roster` (ghumaayi gayi list par first true).

Interview follow-ups:

- **Room `x` me kitne students rehte hain?** `last - first + 1`, ya gayab hone par 0. Library se `upper_bound - lower_bound`.
- **Agar sheet decreasing order me sorted hoti to?** Conditions ulat do: `x` ki pehli line `a[i] <= x` wala pehla index hai.
- **Agar roll call ke dauraan rooms jude to?** Sorted list ab sasti nahi rehti; balanced search tree ya `multiset` O(log n) inserts ke saath order rakhta hai.
- **Kya 2 ki jagah 1 search se ho sakta hai?** Search 2 `a[i] > x` ka first true minus 1 hai. Kuch log 1 helper `firstAtLeast(v)` likhte hain aur use `x` aur `x + 1` ke saath bulaate hain, jo chalta hai kyunki rooms integers hain.
- **Agar sheet sorted na hoti to?** (room, line) pairs ki ek copy ek baar sort karo, ya agar sirf counts chahiye to hash map se gino.

**Revision card:** `a[mid] >= x` ka first true (`ans = mid`, `hi = mid - 1`, default `n`); `ans < n` aur `a[ans] == x` check karo; `a[mid] <= x` ka last true (`ans = mid`, `lo = mid + 1`); dono plus 1 print karo.

**Boundary search har match likh leta hai aur dabaata rehta hai: template nahi badalta, sirf condition aur wo taraf jidhar chalte ho.**
