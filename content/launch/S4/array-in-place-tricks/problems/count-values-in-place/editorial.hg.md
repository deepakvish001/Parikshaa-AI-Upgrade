## Samasya

**`n` log entries diye hain, har ek `1` se `n` tak ka ward number; har ward `1..n` ke liye print karo ki kitni entries uska naam leti hain: `n` gintiyon ki 1 line.**

```
Input:
5
2 3 2 5 1

Output:
1 2 1 0 1
```

Ward 2 2 baar aata hai (chakkar 1 aur 3). Wards 1, 3 aur 5 har ek 1 baar aate hain. Ward 4 kabhi nahi aata, to uski ginti 0 hai, aur wo phir bhi print hoti hai.

## Samasya samjho

Turant code par mat koodo. Har value kitni baar aati hai ye ginna tum bahut pehle seekh chuke ho: `n + 1` size ka array `cnt` banao, har entry par 1 jodo, print karo. Wo solution sahi hai, O(n) hai, aur yahan accept hota hai. To ye problem in-place tricks wale chapter me kyun hai?

Us follow-up ki wajah se jo interviewer agla poochhta hai: **"Ab extra array ke bina gino. O(1) extra space use karo; input array badal sakte ho."** Ye ek asli skill hai: input me pehle se `n` cells hain, aur theek `n` wards hain. Agar har ward input ke 1 cell ko apna counter bana sake, to aur kuch nahi chahiye. Mushkil ye hai ki wo cells khaali nahi hain. Unme log entries hain jo abhi padhni baaki hain.

**Kya 1 array bachana kabhi faayde ka hai?** `10^5` entries wale laptop par nahi: count array kuch sau kilobytes ka hai. Par yahi sawaal wahan aata hai jahan memory tang hai: `10^9` sensor readings ka log jo mushkil se memory me aata hai, ek chhota device jo pichhle din ki entries rakhta hai, ya ek function jise bilkul allocate nahi karna. Wahan memory double karna option nahi, aur "input ko hi counter bana lo" standard jawab hai. Interview ise chhote array par poochhta hai kyunki idea har size par wahi hai.

Ye raha Sample 1, positions aur us cell ke saath jo har ward ka hoga:

| position i (0-based) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| log entry a[i] | 2 | 3 | 2 | 5 | 1 |
| ward jiska cell i hai | 1 | 2 | 3 | 4 | 5 |
| us ward ki ginti | 1 | 2 | 1 | 0 | 1 |

"Value ek cell ka naam leti hai" wala idea lesson ka **index as hash** idea hai: ward `v` cell `v - 1` me rehta hai. Poori problem ye hai ki us cell me ginti kaise rakhein bina wahan pehle se baithi log entry ko mitaaye.

> **Note:** Judge kuch sau kilobytes ki extra memory naap nahi sakta, isliye alag count array wala solution accept hota hai. Agar time kam hai to pehle wahi likho. In-place version is problem ka asli point hai, kyunki interview me count array hi wo cheez hai jise hataane ko kaha jaayega.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[0..n-1] -> turn each cell into "its own entry + its ward's count" -> read the counts back -> print 1 line
```

### Input ke sawaal

- Kitni entries? **1 se 10^5 tak.** Aur wards ki ginti bhi wahi `n` hai.
- Entry ki value kya ho sakti hai? **1 se `n` tak.** Kabhi 0 nahi, kabhi `n` se zyada nahi.
- Kya ek ward kai baar aa sakta hai? **Haan,** saare `n` baar bhi.
- Kya koi ward gayab ho sakta hai? **Haan.** Agar koi ward 2 baar aata hai, to koi doosra ward gayab hona hi chahiye, kyunki entries sirf `n` hain.

### Output ke sawaal

- Kya print hota hai? **1 line par `n` gintiyan, pehle ward 1.** Zero bhi print hote hain.
- Ek ginti kitni badi ho sakti hai? **`n` tak,** jab har chakkar 1 ward jaaye. Gintiyon ka jod hamesha `n` hota hai.
- Cells ke numbers kitne bade hote hain? Har chakkar 1 cell me kuch jodta hai. Neeche wali trick ke saath ek cell lagbhag `n + n · n` tak pahunch sakta hai, `n = 10^5` ke liye lagbhag `10^10`. **Ye 32-bit `int` me nahi aata.** Is par wapas aayenge.

Ab hum kaam jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch logs haath se ginte hain.

**Example 1:** Sample 1, `2 3 2 5 1` → `1 2 1 0 1`.

**Kyun ye example?** Isme ek dohraaya ward (2), ek gayab ward (4), aur `n` ke barabar ek entry (position 3 par 5) hai. `n` ke barabar wali entry ward 4 ke cell me baithi hai, jiski ginti 0 hai. Theek yahin laaparwah ginti formula 0 ki jagah 1 batata hai.

**Example 2:** `4 4 4 4` → `0 0 0 4`.

**Kyun ye example?** Har chakkar aakhri ward jaata hai. Uske cell ko saare `n` additions milte hain, jo sabse badi mumkin ginti hai, aur 3 wards 0 print karte hain. Ye ye bhi dikhata hai ki cell 3 badal jaane ke baad position 3 ko log entry ki tarah padhne me dhyaan chahiye.

**Example 3:** `1 2 3 4 5 6` → `1 1 1 1 1 1`.

**Kyun ye example?** Har ward ek baar aata hai, sabse barabar log. Har chakkar apni hi position par girta hai, to jis cell me chakkar jodta hai wahi cell hum padh rahe hain.

**Example 4:** `2 1 4 3` → `1 1 1 1`.

**Kyun ye example?** Ye bhi "har ward ek baar" hai, par har chakkar ek alag cell ki taraf ishaara karta hai, aur positions 1 aur 3 tab padhi jaati hain jab unme koi chakkar pehle hi jod chuka hai. Jo method badle hue cell se entry nahi padh sakta wo yahan tootta hai, jabki jawab saare ones hai.

Chalo position 0 se shuru karke Example 1 ko alag array `cnt` ke saath ginte hain:

- Position 0: ward 2, to `cnt[2] = 1`.
- Position 1: ward 3, to `cnt[3] = 1`.
- Position 2: ward 2, to `cnt[2] = 2`.
- Position 3: ward 5, to `cnt[5] = 1`.
- Position 4: ward 1, to `cnt[1] = 1`.

`cnt[1..5]` print karo: `1 2 1 0 1`.

Observations:

- **Har entry 1 aur `n` ke beech hai.** To ward `v` cell `v - 1` ka maalik ho sakta hai, aur har ward ke paas theek 1 cell hai.
- **Hum har entry theek ek baar padhte hain,** apni position par, order me.
- **Ek cell ko apni entry padhe jaane se pehle additions mil sakte hain.** Example 1 me cell 1 me entry 3 hai, par chakkar 1 (ward 2) position 1 tak pahunchne se pehle cell 1 me jodta hai.
- **To har cell ko apni original entry padhne laayak rakhni hai, aur ginti bhi rakhni hai.** Ye 1 cell me 2 numbers hain.

**Pehle ek galat mod.** "Cell `v - 1` har chakkar par 1 jod kar ward `v` gine." Ise Example 1 par aazmao. Position 0 par ward 2 hai, to cell 1 3 se 4 ho jaata hai. Position 1 ab 4 padhta hai aur sochta hai chakkar 2 ward 4 gaya. **Par ye galat jawab deta hai!** Chakkar 2 ward 3 gaya tha. 1 ka addition khud entry se mil jaata hai: 3 plus 1 chakkar bilkul entry 4 jaisa dikhta hai. **Seekh: jo step jodo wo har entry se bada hona chahiye, taaki entry aur ginti confuse na hon.**

**Doosra galat mod.** Lesson ne sign marking dikhaya: "ward `v` dikha" kehne ke liye `a[v - 1]` ko negative karo, aur entries `abs` se padho. Isse entries padhne laayak rehti hain, par sign sirf 1 bit rakhta hai. Wo keh sakta hai "ward 2 aaya", ye nahi ki "ward 2 2 baar aaya". Example 1 par wo `1 1 1 0 1` batata. **Seekh: sign haan ya naa rakhta hai; number rakhne ke liye aisa offset chahiye jo kai baar joda ja sake.**

### Brute force

Pehle extra space wala imaandaar solution, kyunki ye sahi hai aur accept hota hai:

```
cnt = array of n + 1 zeros
for each entry x: cnt[x] += 1
print cnt[1..n]
```

Ye O(n) time aur O(n) extra space hai. Interview version me `cnt` hi hataana hai.

Ab sach me slow idea, jis tak log "extra array nahi" sunte hi pahunchte hain: har ward ke liye poora log chalo aur uski entries gino.

```
for v = 1 .. n:
    count = 0
    for i = 0 .. n-1:
        if a[i] == v: count += 1
    print count
```

Ye O(1) extra space use karta hai aur saaf taur par sahi hai. Par ye `n` wards me se har ek ke liye `n` entries chalta hai: `n = 10^5` ke liye `n^2 = 10^10` comparisons. C++ me ye 1 second limit ke saamne lagbhag 6 seconds leta hai.

Barbaadi kahan hai? Har ward ke liye hum saari `n` entries dekhte hain, jabki har entry sirf 1 ward ki hai. Agar har entry apna "+1" seedha apne ward ke cell me bhej sake, to 1 pass kaafi hai. Counting array yahi karta hai, aur ab yahi hum `a` ke andar karna chahte hain.

### Optimal

Hum chahte hain ki har cell 2 numbers rakhe: apni **original entry** (abhi padhni hai) aur us ward ki **ginti** jiska wo cell hai. Entry 1 aur `n` ke beech hai. Agar har chakkar par `n` jodein, to cell ban jaata hai:

```
cell = entry + count * n
```

2 numbers wapas kaise milein? Pehle 1 ghatao, taaki entry wala hissa `entry - 1` 0 aur `n - 1` ke beech ho:

```
cell - 1 = (entry - 1) + count * n
entry = (cell - 1) % n + 1
count = (cell - 1) / n
```

Kyunki `entry - 1` `n` se chhota hai, `cell - 1` ko `n` se divide karne par quotient ginti aur remainder `entry - 1` milta hai, kuch bhi mix nahi hota.

**Ek picture jo madad karti hai.** `cell - 1` ko base `n` me 2 digits wala number socho. Neeche wala digit `entry - 1` hai, shuru se wahan baithi log entry. Upar wala digit ginti hai. `n` jodna upar wale digit me 1 jodne jaisa hai: kitni bhi baar jodo, neeche wala digit kabhi nahi badalta. Ye doodh booth ke us register jaisa hai jo left column me "litres" aur right column me "token number" likhta hai: aur litres bharne se token number kabhi nahi bigadta, kyunki 2 columns kabhi overlap nahi karte.

**Pass 1.** `i = 0, 1, ..., n - 1` ke liye:

```
j = (a[i] - 1) % n      // the cell of the ward written at position i
a[j] += n               // 1 more trip for that ward
```

`a[i]` me pehle se kuch `n` jud chuke ho sakte hain (agar pehle ke chakkar us ward gaye jiska cell `i` hai). `% n` unhe hata deta hai aur `entry - 1` chhodta hai, jo theek wahi cell index hai jo chahiye. `% n` ke bina index `n` ya usse zyada ho sakta hai, array ke bahar.

**Pass 2.** `v = 0, 1, ..., n - 1` ke liye ward `v + 1` ki ginti `(a[v] - 1) / n` hai.

Chalo Example 1 ko `n = 5` ke saath chalate hain. Shuru: `a = 2 3 2 5 1`.

| i | abhi a[i] | (a[i] - 1) % 5 = j | ward | baad me a[j] |
|---|---|---|---|---|
| 0 | 2 | 1 | 2 | 3 + 5 = 8 |
| 1 | 8 | 2 | 3 | 2 + 5 = 7 |
| 2 | 7 | 1 | 2 | 8 + 5 = 13 |
| 3 | 5 | 4 | 5 | 1 + 5 = 6 |
| 4 | 6 | 0 | 1 | 2 + 5 = 7 |

Pass 1 ke baad: `a = 7 13 7 5 6`. Row 1 wahi pal hai jahan pehla galat mod fail hua tha: position 1 me ab 3 nahi 8 hai, phir bhi `(8 - 1) % 5 = 2` ward 3 ka hi naam leta hai. Row 4 me bhi yahi kahani hai: position 4 me 6 hai, aur `(6 - 1) % 5 = 0` phir bhi ward 1 ka naam leta hai.

Pass 2: `(7 - 1) / 5 = 1`, `(13 - 1) / 5 = 2`, `(7 - 1) / 5 = 1`, `(5 - 1) / 5 = 0`, `(6 - 1) / 5 = 1`. Output `1 2 1 0 1`. Cell 3 dekho: usme 5 hai, achhooti entry `n`, aur uski ginti 0 hai. Use `5 / 5` padhna 1 batata.

Ab Example 4, `a = 2 1 4 3`, `n = 4`:

- `i = 0`: entry 2, cell 1 ban jaata hai `1 + 4 = 5`.
- `i = 1`: `a[1] = 5`, `(5 - 1) % 4 = 0`, ward 1, cell 0 ban jaata hai `2 + 4 = 6`.
- `i = 2`: entry 4, `(4 - 1) % 4 = 3`, cell 3 ban jaata hai `3 + 4 = 7`.
- `i = 3`: `a[3] = 7`, `(7 - 1) % 4 = 2`, ward 3, cell 2 ban jaata hai `4 + 4 = 8`.

Gintiyan: `(6 - 1) / 4 = 1`, `(5 - 1) / 4 = 1`, `(8 - 1) / 4 = 1`, `(7 - 1) / 4 = 1`. Saare ones, jaisa socha tha. Cell 2 dikhata hai ki pass 2 me `- 1` kyun zaroori hai: usme 8 hai, aur `8 / 4 = 2` galat hota.

Aur Example 2, `a = 4 4 4 4`, wo log jahan 1 ward har chakkar le leta hai. Positions 0, 1 aur 2 har ek ward 4 ka naam leti hain, to cell 3 `4 → 8 → 12 → 16` badhta hai. Phir position 3 khud padhi jaati hai: usme ab 4 nahi 16 hai, aur `(16 - 1) % 4 = 3` phir bhi ward 4 ka naam leta hai, to cell 3 20 ban jaata hai. Pass 2 wards 1, 2 aur 3 ke liye `(4 - 1) / 4 = 0` deta hai, aur ward 4 ke liye `(20 - 1) / 4 = 4`. Is log me dono jaal dikhte hain: `% n` ke bina position 3 index ki tarah 15 use karti, 4 cells ke array se bahut bahar; `- 1` ke bina ward 4 ko 4 me se `20 / 4 = 5` chakkar milte.

> **Note:** `- 1` dono passes me chahiye, aur ye `% n` aur `/ n` se **pehle** aana chahiye. `a[i] % n - 1` likhne par entry `n` `0 - 1 = -1` deti hai, array ke bahar ka index. Bahut log isse bachne ke liye pehle har entry se 1 ghata dete hain, taaki entries `0..n - 1` ban jaayein; tab pass 1 `a[a[i] % n] += n` hai aur ginti `a[v] / n`. Dono roop theek hain; unhe milaana theek nahi.

**Kya baad me log wapas rakh sakte ho?** Haan. Pass 2 ke baad (ya alag pass ki jagah), `a[i] = (a[i] - 1) % n + 1` har original entry wapas laata hai. Interviewers aksar ye maangte hain: "input badal sakte ho, par jaisa mila waisa chhodo."

**Cells kitne bade hote hain?** Ek cell me uski entry hai, zyada se zyada `n`, plus uske ward ke har chakkar ka `n`, zyada se zyada `n` chakkar. To zyada se zyada `n + n · n`. `n = 10^5` ke liye ye `10,000,100,000` hai, lagbhag `10^10`. 32-bit `int` `2,147,483,647` par ruk jaata hai, to `n = 10^5` ke saath jaise hi 1 ward ko lagbhag 21,000 se zyada chakkar milte hain, `int` toot jaata hai. **C++ me `long long` aur Java me `long` use karo.** Python integers kabhi overflow nahi hote, aur JavaScript numbers lagbhag `9 · 10^15` tak exact hain.

**C++.**

```cpp
vector<long long> a(n);
for (int i = 0; i < n; i++) cin >> a[i];
for (int i = 0; i < n; i++) {
    long long j = (a[i] - 1) % n;
    a[j] += n;
}
for (int v = 0; v < n; v++) {
    long long cnt = (a[v] - 1) / n;
    // print cnt
}
```

**Java.**

```java
long[] a = new long[n];
for (int i = 0; i < n; i++) a[i] = in.nextLong();
for (int i = 0; i < n; i++) {
    int j = (int) ((a[i] - 1) % n);
    a[j] += n;
}
for (int v = 0; v < n; v++) {
    long cnt = (a[v] - 1) / n;
    // print cnt
}
```

Java me index `int` hona chahiye, isliye `% n` ka result, jo `n` se neeche hai, cast hota hai. Agar `% n` bhool jao, to Java `ArrayIndexOutOfBoundsException` phenkta hai; C++ me wahi galti vector ke bahar likhti hai, jo undefined behaviour hai aur crash kar sakti hai ya chupchaap memory bigaad sakti hai.

**Ye sahi kyun hai?** Pass 1 ek invariant rakhta hai: har cell `c` apni original entry plus `n` guna ab tak process hue ward `c + 1` ke chakkar hai. Shuru me koi chakkar process nahi hua. Step `i` par invariant se kisi `k` ke liye `a[i] - 1 = (entry_i - 1) + k · n`, to `(a[i] - 1) % n = entry_i - 1`: hum sahi cell me `n` jodte hain, aur invariant phir sach hai. Saare `n` steps ke baad `a[v] - 1 = (entry_v - 1) + count · n` jahan `0 ≤ entry_v - 1 < n`, to `(a[v] - 1) / n` theek ginti hai.

**Complexity boxes.** Har ward ka scan O(n^2) time, O(1) space hai. Count array O(n) time, O(n) space hai. Offset trick O(n) time aur O(1) extra space hai. Log ko in-place sort karke runs ginna bhi O(1) extra hai, par O(n log n) time. Hum O(n) se behtar nahi kar sakte kyunki har entry padhni hai.

## Code likho

Agar packing aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya cells 64-bit hain (`long long` / `long`)?
- Pass 1 me kya ward `(a[i] - 1) % n` se padha jaata hai, `% n` se pehle `- 1` ke saath?
- Kya addition `n` hai, 1 nahi?
- Pass 2 me kya ginti `(a[v] - 1) / n` hai, `- 1` ke saath?
- Kya pass 2 ek alag loop hai jo pass 1 khatam hone ke baad chalta hai?
- Kya saari `n` gintiyan 1 line par print hoti hain, zero samet?

**Passes alag kyun hone chahiye?** Agar tum pass 1 ke beech me cell `v` se ginti padho, to ward `v + 1` ke baad wale chakkar abhi jude nahi. Gintiyan tabhi poori hoti hain jab har entry padhi ja chuki ho. In-place encoding ka general dhaancha yahi hai: pehle sab mark karo, phir sab decode karo.

**Input size ke baare me.** Sabse bade tests me `10^5` entries hain, har ek 6 digits tak, lagbhag 600 KB andar. Isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`) use karta hai, aur dono print karne se pehle poori output line 1 string me banate hain.

**Count array ke against test karo.** Trick par bharosa karne ka sabse tez tareeka stress test hai: ek chhota script jo `n` 8 tak ke random logs banaye, tumhara in-place code aur saada counting version chalaye, aur pehle farak par ruke. Ward `n` ke bahut repeats wale logs pass 2 me missing `- 1` kuch hi koshishon me dhoondh lete hain; repeats wale logs missing `% n` turant pakadte hain. Chhote logs `int` overflow kabhi nahi dikhate, kyunki cells chhote rehte hain. Uske liye bada `n` aur bahut chakkaron wala 1 ward chahiye, isliye hidden tests saare `10^5` chakkar ward 1 bhejte hain.

**Overflow kaisa dikhta hai.** `n = 10^5` aur har entry 1 ke saath cell 0 ko `1 + 10^5 · 10^5 = 10,000,000,001` par khatam hona chahiye. Java `int` use ghuma kar `10,000,000,001 - 2 · 2^32 = 1,410,065,409` bana deta hai, aur pass 2 ward 1 ke liye `100000` ki jagah `14100` print karta hai. Koi exception nahi, bas notice board par ek galat number.

[[code-tabs]]

C++ aur Java code step-by-step milte hain: log padho, pass 1 har entry ke ward ke cell me `n` jodta hai, pass 2 har ginti `(a[v] - 1) / n` se padhta hai aur output line banata hai. C version `long long` cells aur 1 output buffer ke saath yahi karta hai. JavaScript cells ko `Float64Array` me rakhta hai, jo `10^10` se bahut aage tak poore numbers ke liye exact hai. Python version wahi hai jise neeche ka dry run follow karta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum dekhte hain ki har chakkar apne ward ke cell me 5 jodta hai, aur phir har ginti apne cell se nikalti hai.

[[visual:tanker-offset-count-dry-run]]

Pass 1 log `2 3 2 5 1` ko `7 13 7 5 6` banata hai, aur pass 2 gintiyan `1 2 1 0 1` padhta hai.

**Time complexity:** O(n): array par 2 passes, har ek me kuch arithmetic steps. `n = 10^5` ke liye ye lagbhag `2 · 10^5` steps hain, har ward ke scan ke `10^10` ke saamne.

**Space complexity:** Input array ke alawa O(1) extra. Count array wala version O(n) extra use karta hai aur yahan wo bhi accept hota hai.

Dilchasp observations:

- **Index as hash values ko addresses bana deta hai.** Kyunki har entry `1..n` me hai, har ward ko apna cell milta hai, bina collisions aur bina hash function ke.
- **`n` ka offset kai baar joda ja sakta hai.** Sign "dikha" ek hi baar mark kar sakta hai; `n` baar-baar jodna poori ginti rakhta hai, aur `% n` phir bhi entry wapas deta hai.
- **`- 1` range ke baare me hai, formula ke nahi.** Entries `1..n` hain, par `% n` aur `/ n` `0..n - 1` par saaf chalte hain. Pehle shift karo, phir todo.
- **Cells lagbhag `n^2` tak badhte hain.** In-place counting memory ke badle bade numbers leti hai, isliye type bhi bada hona chahiye.
- **Chakkaron ka order maayne nahi rakhta.** Har chakkar same cell me same `n` jodta hai, aur additions kisi bhi order me aa sakte hain.
- **Jab haan ya naa se zyada chahiye, offset sign se behtar hai.** Lesson ki sign trick halki hai (koi badhat nahi, 64-bit ki chinta nahi) aur "kaunsi values gayab hain" ke liye sahi auzaar hai. Offset trick bade numbers ki keemat leti hai par poori ginti rakhti hai. Jab 1 bit kaafi ho to halka auzaar chuno.

Humne kaise test kiya:

- Saade counting version ne har chhota test check kiya.
- Har sample me `n` ke barabar ek entry aise cell me baithi hai jiske ward ki ginti pata hai, jo `- 1` ke bina `a[v] / n` ko pakadti hai.
- Repeats wale logs cells ko unki apni position padhne se pehle badal dete hain, jo missing `% n` ko pakadta hai.
- Saare `10^5` chakkar ward 1 ko, aur unme se aadhe ward 1 ko, ek cell ko lagbhag `10^10` tak le jaate hain, jo `int` ko pakadta hai.
- Har ward ek baar, random aur ulte order me, all-ones jawab check karta hai.
- `n = 1` aur `n = 2` sabse chhote logs check karte hain.
- `n = 10^5` wale bade random logs O(n^2) scan ko pakadte hain.

Aam galtiyan:

- `n` ki jagah 1 jodna, jisse gintiyan aur entries mix ho jaati hain.
- Entry padhte waqt `% n` bhoolna, jisse index array ke ant ke paar chala jaata hai.
- Ginti ko `a[v] / n` padhna, jo cell ki apni entry `n` hone par 1 zyada hai.
- `(a[i] - 1) % n` ki jagah `a[i] % n - 1` likhna, jo entry `n` ko index -1 bana deta hai.
- Cells ko 32-bit `int` me rakhna.

Is chapter ke related problems: `rebuild-by-index-offset` (wahi offset packing, ginti ki jagah doosri value rakhne ke liye), `all-missing-badges` (kabhi na aane wali values dhoondhne ke liye in-place marking) aur `all-twice-badges` (2 baar aane wali values dhoondhne ke liye in-place marking).

Interview follow-ups:

- **Sirf wo wards print karo jinhe koi chakkar nahi mila.** Pass 1 chalao, phir har wo `v + 1` print karo jiska `a[v] ≤ n` hai: us cell me kabhi addition nahi hua.
- **Sirf wo wards print karo jinhe 2 ya zyada chakkar mile.** Wahi pass 1; test hai `(a[v] - 1) / n ≥ 2`.
- **Kis ward ko sabse zyada chakkar mile?** Wahi pass 1, phir scan karte hue sabse bada `(a[v] - 1) / n` aur uska `v + 1` rakho. Tie par interviewer ke saath tay karo ki chhota ward number jeetega ya bada.
- **Aakhir me input bina badle chhodo.** Teesra pass `a[i] = (a[i] - 1) % n + 1` jodo, ya ise pass 2 ke saath mila do.
- **Agar entries kisi `m > n` tak ja sakti hon?** Tab cells se zyada wards hain, to kisi ward ka apna cell nahi aur trick nahi chalti; count array ya hash map use karo, ya sort karke runs gino.
- **Agar log ek read-only stream ho?** In-place tricks ko likhne laayak array chahiye. Stream ke saath gintiyon ke liye O(n) memory chahiye, aur ye bol dena chahiye.

**Revision card:** ward `v` cell `v - 1` me ginta hai; pass 1: `a[(a[i] - 1) % n] += n`; pass 2: ginti = `(a[v] - 1) / n`; O(n) time, O(1) extra; 64-bit cells (lagbhag `10^10`); kabhi 1 mat jodo, kabhi `% n` mat chhodo, kabhi `- 1` mat bhoolo.

**Jab har value array ke ek cell ka naam leti hai, to array apni values khud gin sakta hai: kisi bhi value se bada step jodo, value `%` se padho, aur ginti `/` se padho.**
