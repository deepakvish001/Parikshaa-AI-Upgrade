## Samasya

**`n` roll numbers kisi bhi order me diye hain, kuch dohraaye hue. Lagaatar integers `r, r + 1, ..., r + L - 1` ki sabse lambi run ki length dhoondho jiske saare numbers inme maujood hon.**

```
Input:
9
12 5 13 7 11 6 12 20 8

Output:
4
```

Alag roll numbers 5, 6, 7, 8, 11, 12, 13 aur 20 hain. Numbers 5, 6, 7 aur 8 milkar 4 ki run banate hain. Numbers 11, 12 aur 13 milkar 3 ki run banate hain. Number 20 akela khada hai, 1 ki run. Sabse lambi run ki length 4 hai, to hum 4 print karte hain. 12 ki doosri copy kuch nahi badalti.

## Samasya samjho

Turant code par mat koodo. Task ki saaf tasveer hume aasan galtiyon se bachaati hai.

**Run** integers ka aisa block hai jisme koi chhed nahi: `r, r + 1, r + 2, ..., r + L - 1`. Block ka har number dher me kam se kam ek baar hona chahiye. Uski **length** `L` hai, block me numbers ki ginti. Hume **sabse bada `L`** chahiye.

3 details jawab tay karti hain:

- **Input ka order matter nahi karta.** Copiyan dher me kisi bhi order me padi hain. 5, 8 ke baad aa sakta hai, aur run 5 se 8 phir bhi ginti hai. To hum list me padosi positions ka koi hissa nahi dhoondh rahe; hum **values** ka ek block dhoondh rahe hain.
- **Dohraav madad nahi karta.** 12 ki do copies bhi ek hi roll number 12 hain. 3 numbers ki run 3 ki hi rehti hai, chahe har number ki kitni bhi copies hon.
- **Akela number 1 length ki run hai.** Kyunki `n ≥ 1`, jawab hamesha kam se kam 1 hai.

Chalo method jaanne se pehle program ka dhaancha likhte hain:

```
read the n roll numbers -> find the longest block r, r+1, ..., r+L-1 of values that are all present -> print L
```

Abhi method nahi pata, par input, output aur beech ka kaam pata hai.

> **Note:** Interview me shuru karne se pehle poochho "Kya numbers sorted hain? Kya dohra sakte hain?" Yahan jawab "nahi" aur "haan" hain, aur har jawab ek lalchaata shortcut band karta hai: tum padosi positions par nahi chal sakte, aur ye nahi maan sakte ki har value nayi hai.

### Input ke baare me sawaal

- Kitne roll numbers? **1 se 10^5 tak.**
- Kya sorted hain? **Nahi.** Koi bhi order.
- Kya dohra sakte hain? **Haan.** Ek roll number kai baar aa sakta hai.
- Roll number kitna bada? **1 se 10^9 tak.** To har sambhav roll number ke liye ek box wala array nahi bana sakte: 10^9 boxes bahut zyada memory hai.
- Kya `x + 1` overflow karta hai? **Nahi.** Sabse bada 10^9 + 1 hai, aur 32-bit `int` lagbhag 2.1 · 10^9 tak rakhta hai.

### Output ke baare me sawaal

- Kya print karna hai? **Ek integer, length `L`.** Run khud nahi, uska pehla number nahi.
- Kya hamesha jawab hai? **Haan.** Koi bhi akela roll number 1 length ki run hai.
- Kya jawab 0 ho sakta hai? **Nahi.** Ye 1 aur alag roll numbers ki ginti ke beech hai.

Sawaal chhote hain, par code ko shape dete hain. "Values 10^9 tak" bade boolean array ka idea khatam karta hai. "Dohraav allowed" chetaata hai ki `n` items ki list me bahut kam alag numbers ho sakte hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `12 5 13 7 11 6 12 20 8` → `4`.

**Kyun ye example?** Isme alag lengths ki 3 runs hain (4, 3 aur 1), numbers ulte-pulte hain, aur 12 do baar hai. Ye itna chhota hai ki dimaag me aa jaaye, aur phir bhi task ki har baat dikhata hai.

**Example 2:** `7 7 7 7 7` → `1`.

**Kyun ye example?** Har copy same roll number ki hai. Sirf 1 alag number hai, to sabse lambi run 1 hai. Jo program alag numbers ki jagah copies ginta hai wo yahan 5 print karta hai.

**Example 3:** `1000000000 3 999999999 1 2 999999998 999999996` → `3`.

**Kyun ye example?** Values bahut badi aur door door hain, to roll number se index hone wala koi array inhe nahi rakh sakta. Run 999999998, 999999999, 1000000000 input ke sabse bade number par khatam hoti hai, aur 999999996 gayab 999999997 ki wajah se usse kat gaya hai.

Chalo Example 1 par index 0 se shuru karte hain aur waise sochte hain jaise koi insaan copiyon ke dher ke saath sochta hai. Pehli copy lo, 12. Kya 11 hai? Haan. Kya 10 hai? Nahi. To 12 wali run 11 se shuru hoti hai. Kya 13 hai? Haan. Kya 14? Nahi. To wo run 11, 12, 13 hai, length 3. Agli copy, 5. Kya 4 hai? Nahi, to 5 ek run shuru karta hai. 6, 7, 8 hain, 9 nahi: length 4. Aur aise hi aage.

Observations:

- **Har number theek 1 run me hai.** Runs alag numbers ko bina overlap ke blocks me baant deti hain.
- **Run apne pehle number se tay hoti hai.** Agar `x` dher me hai aur `x - 1` nahi, to `x` ek run ki shuruaat hai. Wahan se hum sirf upar chalte hain.
- **Hum hamesha bas ek hi sawaal poochhte hain: "kya ye number dher me hai?"** Ye `x - 1` ke liye aur `x + 1, x + 2, ...` ke liye poochha jaata hai. Theek yahi sawaal hash set average O(1) me jawaab deta hai.
- **Dohraav ko ignore karna hai.** Agar hum dohraav wali list par kaam karein, to ek hi run kai baar chali ja sakti hai.

### Brute force

Seedha tareeka: list ke har roll number `x` ke liye gino ki `x, x + 1, x + 2, ...` me se kitne list me hain, aur sabse badi ginti rakho. Bina kisi data structure ke "kya `x + k` list me hai?" jaanne ke liye poori list scan karte hain.

```
best = 0
for each x in the list:
    length = 0
    while (x + length) appears somewhere in the list:   // a scan of n items
        length = length + 1
    best = max(best, length)
print best
```

Ye saaf sahi hai: jawab wali run ka ek pehla number `r` hai, aur jab loop `r` par pahunchta hai to poori run upar chalkar `L` paata hai.

Kitna dheema? Bahari loop `n` baar chalta hai. Andar ka `while` `L + 1` baar tak chalta hai, aur har check `n` items scan karta hai. Sabse bure case me saare `n` numbers 1 run banate hain, to kaam lagbhag `n · n · n / 2` hai. `n = 10^5` ke liye ye **5 · 10^14 kadam** hai, bekaar. Yahi hamara `brute.py` hai, aur ye sirf chhote tests check karta hai.

Behtar pehli koshish numbers sort karti hai. Sort ke baad run bagal bagal baithti hai: `5 6 7 8 11 12 12 13 20`. Ek pass har number ko usse pehle wale se compare karta hai. Ye O(n log n) hai, aur theek jawab hai (hamara C program yahi karta hai). Par ye chapter sets ke baare me hai, aur set wala version chhota hai, sort nahi chahiye, aur ek aisi trick dikhata hai jo hum phir use karenge. Chalo use banate hain.

### Optimal

Kadam 1: har roll number ko ek **hash set** `have` me daalo. Ab "kya `v` dher me hai?" C++ me `have.count(v)` aur Java me `have.contains(v)` hai, average O(1). Set muft me dohraav bhi hata deta hai.

Kadam 2: lalchaata idea hai "set ke har `x` ke liye upar chalo jab tak `x + 1, x + 2, ...` maujood hain". **Par ye bahut dheema hai!** Input `1 2 3 ... 100000` socho, 10^5 length ki 1 run. 1 se hum 10^5 kadam chalte hain. 2 se `10^5 - 1` kadam. 3 se `10^5 - 2`. Kul lagbhag `10^5 · 10^5 / 2 = 5 · 10^9` set lookups. `L` length ki har run `L · L / 2` leti hai. Sabak: har number se chalna run ke andar ke har number ke liye wahi kaam dohraata hai.

Kadam 3: **sirf run ki shuruaat se** chalo. `x` tabhi shuruaat hai jab `x - 1` set me nahi hai. Agar `x - 1` maujood hai, to `x` wali run neeche kahin shuru hui, aur apni asli shuruaat se gini jaayegi. To:

```
for each x in have:
    if (x - 1) is not in have:          // x starts a run
        y = x
        while (y + 1) is in have: y = y + 1
        best = max(best, y - x + 1)
```

Ye tez kyun hai? Har run **ek baar** chali jaati hai, apni shuruaat se. `L` length ki run apne walk me `L` lookups leti hai. Saari runs milkar utne hi numbers rakhti hain jitne set me hain, zyada se zyada `n`. To saare walks milkar zyada se zyada `n` lookups lete hain, plus har `x` ke liye `x - 1` ka 1 lookup. Poora loop O(n) hai, chahe `for` ke andar `while` ho. `while` ke kadam poore program me judte hain; guna nahi hote.

Chalo Example 1 chalaate hain. Set `{5, 6, 7, 8, 11, 12, 13, 20}` hai; doosra 12 gayab ho gaya.

- `x = 5`: kya 4 hai? Nahi, to 5 run shuru karta hai. 6 hai, 7 hai, 8 hai, 9 nahi. Run 5 se 8, length 4. `best = 4`.
- `x = 6`: 5 hai, to 6 shuruaat nahi. Chhod do, koi walk nahi.
- `x = 7`, `x = 8`: wahi, chhode gaye.
- `x = 11`: 10 gayab hai, to 11 run shuru karta hai. 12 aur 13 hain, 14 nahi. Length 3. `best` 4 hi rehta hai.
- `x = 12`, `x = 13`: chhode gaye.
- `x = 20`: 19 gayab hai, to 20 run shuru karta hai. 21 gayab hai. Length 1.

Hum 4 print karte hain. Kaam gino: `x - 1` ke 8 checks, aur walks ne 3 + 2 + 0 = 5 extra kadam liye. 8 numbers ke liye 13 lookups.

**Ye sahi kyun hai?** Har run ki theek 1 shuruaat hai, wo number jiska `x - 1` gayab hai. Loop set ke har number se milta hai, to har shuruaat se milta hai, aur us shuruaat se `while` theek run ke ant tak chalta hai. To har run ki length ek baar nikalti hai, aur `best` unme sabse badi hai.

Ab baaki galat mod.

Pehla: sorted version me dohraav. Learner sort karke likhta hai "agar `a[i] == a[i - 1] + 1` to `cur++`, warna `cur = 1`". `5 5 6 6 7 7 9` par sorted list `5 5 6 6 7 7 9` hai. Doosre 5 par test fail hota hai, to `cur` 1 par gir jaata hai. Program 2 print karta hai, par 5, 6, 7 ek 3 ki run hai. **Dohraav gap nahi hai.** Fix: baaki tests se pehle `a[i] == a[i - 1]` ko skip karo.

Doosra: sorted version me aakhri run bhool jaana. Agar `best` sirf run tootne par update hota hai, to sabse bade number wali run kabhi tootti nahi, to kabhi compare nahi hoti. `1 2 3 10 11 12 13 14` par ye 5 ki jagah 3 print karta hai. `best` har kadam par update karo, ya loop ke baad ek baar aur.

Teesra sahi dikhta hai aur yahi chaalaak hai: sirf shuruaat se chalo, par set ki jagah **list** par loop karo. Agar lambi run ka pehla number list me 50000 baar hai, to program wo run 50000 baar chalta hai. 50000 ki run ke saath ye 2.5 · 10^9 lookups hai. Set par loop karo to har shuruaat ek baar aati hai.

> **Note:** `for` ke andar `while` apne aap O(n^2) nahi hota. Poochho "poore program me andar wala kadam kitni baar chal sakta hai?" Yahan har number par zyada se zyada ek baar kadam padta hai, to kul O(n) hai. Yahi ginti tum two pointers aur kai graph walks me use karoge.

**C++: `unordered_set<int>`, shuruaat se walk.**

```cpp
unordered_set<int> have;
have.reserve(2 * n);
for (int v : a) have.insert(v);
int best = 0;
for (int x : have) {
    if (!have.count(x - 1)) {
        int y = x;
        while (have.count(y + 1)) y++;
        best = max(best, y - x + 1);
    }
}
cout << best << "\n";
```

`reserve(2 * n)` bucket count ek baar set karta hai, taaki insert karte waqt set baar baar rehash na kare. Set ke liye `count` 0 ya 1 deta hai, to `!have.count(x - 1)` ka matlab hai "`x - 1` gayab hai".

**Java: `HashSet<Integer>`, wahi idea.**

```java
HashSet<Integer> have = new HashSet<>(2 * n);
for (int i = 0; i < n; i++) have.add(in.nextInt());
int best = 0;
for (int x : have) {
    if (!have.contains(x - 1)) {
        int y = x;
        while (have.contains(y + 1)) y++;
        best = Math.max(best, y - x + 1);
    }
}
System.out.println(best);
```

Java set me `Integer` objects rakhta hai, to har lookup ek `int` ko box karta hai. `n ≤ 10^5` ke saath ye theek hai. Shuruaati capacity `2 * n` wahi kaam karti hai jo C++ me `reserve`.

## Code likho

Agar shuruaat ka niyam saaf hai, to code chhota hai. Pehle sanity checks:

- Kya loop **set** par chalta hai, list par nahi, taaki dohraav kaam na dohraaye?
- Kya shuruaat ka test `x - 1` **gayab** hai, `x + 1` gayab nahi? (Run ke ant se neeche chalna bhi kaam karta hai, par tab walk neeche jaana chahiye. Dono ko milaana bug hai.)
- Kya length `y - x + 1` hai, dono sire gin kar?
- Kya `best` 0 se shuru hota hai aur **har** run ke liye update hota hai, aakhri wali bhi?
- C me, jahan hash set nahi hai, kya sort ke baad dohraav skip hota hai?

[[code-tabs]]

Python, C++, Java aur JavaScript programs hash set banaate hain aur har shuruaat se chalte hain. C program `qsort` se sort karke 1 pass karta hai: dohraav skip, agla number run badhata hai, kuch aur nayi run shuru karta hai, aur `best` har kadam par check hota hai. Java `In` reader se padhta hai, kyunki 10^5 numbers par `Scanner` dheema hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki walk sirf run ki shuruaat se hote hain.

[[visual:roll-run-dry-run]]

Set me 8 alag numbers hain. Unme se 3 run shuru karte hain: 5, 11 aur 20. Sirf ye 3 chalte hain, 3, 2 aur 0 kadam. Best 4 hai.

**Time complexity:** average O(n). Set banana `n` inserts hai. Loop har alag number ke liye `x - 1` ka 1 lookup karta hai, aur saare walks milkar har alag number par zyada se zyada ek baar kadam rakhte hain. Sort wala version O(n log n) hai, jo yahan bhi kaafi tez hai.

**Space complexity:** set ke liye O(n).

Dilchasp observations:

- **Run ka naam uski shuruaat hai.** "`x - 1` gayab hai" har run se theek 1 number chunta hai.
- **Nested loops bhi linear ho sakte hain.** Andar ke kadam poore program par gino, har bahari kadam par nahi.
- **Set muft me dohraav hata deta hai,** aur yahan ye zaroori hai: dohraav hi list wale loop ko dheema aur sorted loop ko galat banaata hai.
- **Sorting doosra raasta hai.** O(n log n), hashing nahi, aur C me yahi natural choice hai. Set sirf log factor par jeet ta hai, aur code ki chhoti length par.
- **Values, positions nahi.** Run numbers ka block hai, aur wo list me kahan baithe hain isse fark nahi padta.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Jin tests me sabse lambi run ke andar bahut dohraav hai, wo us sorted loop ko pakadte hain jo dohraav ko gap samajhta hai.
- Jin tests me sabse lambi run sabse bade number par khatam hoti hai, wo aakhri run bhoolne wale loop ko pakadte hain.
- 10^5 alag numbers ki 1 run "har number se chalo" ko 5 · 10^9 lookups karwaati hai.
- 50000 ki run jiska pehla number 50000 baar dohraaya gaya hai, "list par loop" ko 2.5 · 10^9 lookups karwaati hai.
- 10^9 ke paas wali values, akela number, aur saari copies barabar wale tests kinaare cover karte hain.

Aam galtiyan:

- Sirf shuruaat ki jagah har number se upar chalna.
- Set ki jagah dohraav wali list par loop karna.
- Sorted version me dohraav ko toot samajhna.
- Best sirf run tootne par update karna, to aakhri run kho jaati hai.
- `y - x + 1` ki jagah `y - x` print karna.
- 10^9 size ka boolean array try karna.

Is chapter ke related problems: `run-after-one-new-card` (wahi runs, par tum 1 number jodkar 2 runs mila sakte ho), `next-number-present-count` (wahi "kya `x + 1` hai?" sawaal, har copy ke liye), aur `distinct-cells-on-walk` (numbers ke set ki jagah pairs ka set).

Interview follow-ups:

- **Agar run khud print karni ho?** `best` ke saath shuruaat `x` bhi rakho, aur `x, x + 1, ..., x + best - 1` print karo.
- **Agar numbers ek ek karke aayein aur har ek ke baad sabse lambi run batani ho?** Har run ke 2 sire ek map me rakho; naya number `v - 1` par khatam hone wali run aur `v + 1` se shuru hone wali run ko jod sakta hai. Har aagman average O(1) hai.
- **Agar values chhoti hon, maan lo 10^6 tak?** 10^6 + 2 size ka boolean array hash set se aasan aur tez hai. Phir array par 1 pass `true` ka sabse lamba block dhoondh leta hai.
- **Agar numbers memory me na aayein?** Unhe disk par chunks me sort karke merge karo; sorted version ko sirf pichhla number aur abhi ki run chahiye.
- **Agar kadam 1 ki jagah 2 ho, jaise roll numbers 2, 4, 6, 8?** Wahi idea shuruaat ke test me `x - 2` aur walk me `y + 2` ke saath kaam karta hai.

**Revision card:** numbers ko hash set me daalo; `x` run shuru karta hai jab `x - 1` gayab ho; `y` ko upar chalao jab tak `y + 1` maujood hai; length `y - x + 1`; list nahi, set par loop; average O(n).

**Jab nested loop quadratic lage, to har andar wala kadam poore program par gino: har walk sirf wahin se shuru karo jahan wo sach me shuru hota hai, aur har element ek hi baar visit hota hai.**
