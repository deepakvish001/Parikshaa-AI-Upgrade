## Samasya

**Ek line me `n` kheton ke crop codes `a[1..n]` diye hain. Ek doosre ke saath wale kheton ke us stretch ke sabse kam khet print karo jisme kam se kam `k` alag fasalein hon, ya -1 agar poori line me `k` se kam alag fasalein hain.**

```
Input:
8 3
3 1 3 3 2 1 2 4

Output:
3
```

Khet 4 se 6 me `3, 2, 1` ugte hain: 3 kheton me 3 alag fasalein. Koi 2 khet 3 fasalein nahi rakh sakte, isliye jawab 3 hai. Khet 6 se 8 (`1, 2, 4`) usi lambai ka ek aur stretch hain.

## Samasya samjho

Turant hal par mat koodo. Ye ek timed checkpoint hai, aur statement nahi batata ki kaunsa auzaar lagana hai. Isliye hum ise dheere padhte hain, key shabdon par nishaan lagate hain, aur unhe auzaar ki taraf ishaara karne dete hain.

Key hisse, bold me:

- Input hai **`n` numbers ki 1 line**. Har number 1 se `10^5` tak ka crop code hai. Same code matlab same fasal.
- Stretch hai **ek doosre ke saath wale khet**, khet `l` se khet `r` tak. Beech ka koi khet chhod nahi sakte.
- Stretch ko chahiye **kam se kam `k` alag fasalein**. Theek `k` nahi: `k = 3` ho to 5 fasalein bhi chalti hain.
- Jo fasal stretch ke kai kheton par ugti hai wo **ek baar ginti hai**.
- Hum **ek lambai** print karte hain, `r - l + 1`, khud khet nahi. Ye zaroori hai: hume kabhi nahi batana ki wo kaunsa stretch hai.
- Agar koi stretch kaam nahi karta, to **-1** print karte hain. Ye theek tab hota hai jab poori line me `k` se kam fasalein hain, kyunki poori line hi sabse zyada fasalon wala stretch hai.

> **Note:** Interview me sabse pehle poochho "kam se kam `k` ya theek `k`?" aur "jab koi na ho to kya print karun?". Dono jawab code badalte hain: "theek" ke liye chhota karne ka niyam alag hai, aur -1 wala case ek alag line hai jo bhoolna aasan hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and a[1..n] -> look at stretches in some smart order -> keep the shortest good one -> print it or -1
```

Smart order abhi nahi pata, par input, output aur "achha" ka matlab pata hai.

### Input ke baare me sawaal

- Kitne khet? **1 se 10^5 tak.**
- `k` kitna bada? **1 se `n` tak.** Ye 1 ho sakta hai (koi bhi akela khet chalega) aur `n` bhi (sirf `n` alag fasalon wali line chalegi).
- Crop code kitna bada? **1 se 10^5 tak.** Itna chhota ki code se index hone wala seedha array chal jaaye.
- Kya codes dohra sakte hain? **Haan**, bahut. Line me har khet par 1 hi fasal bhi ho sakti hai.
- Kya line sorted hai? **Nahi.** Kheton ka kram nahar ki sadak ne tay kiya hai aur hume wahi rakhna hai.

### Output ke baare me sawaal

- Kitne numbers? **Theek 1.**
- Kaunsi range? **1 se `n` tak, ya -1.** Jab jawab hota hai to wo kam se kam `k` hota hai, kyunki `k` fasalon wale stretch ko kam se kam `k` khet chahiye.
- Kya overflow ho sakta hai? **Nahi.** Yahan har ginti zyada se zyada `10^5` hai, isliye har jagah `int` kaafi hai.

Sawaal chhote hain par zaroori: ek jawab badla to poora hal badal jaata hai. Agar codes `10^9` tak jaate, misaal ke liye, to seedha count array fit nahi hota aur ginne ka koi aur tareeka chahiye hota.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle, ishaare. Ye chapter array techniques ka dohraao hai, aur statement chhupata hai ki use kaunsi chahiye. Chalo ishaare ek-ek karke padhte hain.

- **"ek doosre ke saath wale khet"** → jawab array ka ek lagaataar tukda hai, ek subarray. Lagaataar tukde prefix sums, Kadane aur sliding windows ka ghar hain.
- **"sabse kam khet"** → hume kisi property wala sabse chhota subarray chahiye.
- **"kam se kam `k` alag fasalein"** → stretch badhne par property aasan hoti jaati hai: ek khet jodne se fasalon ki ginti ya to wahi rehti hai ya badhti hai. Jo property window badhne par sirf behtar hoti hai, wo **variable sliding window** ka nishaan hai.
- **"codes 1 se `10^5` tak"** → fasalein `10^5 + 1` size ke seedhe count array se gin sakte hain. Isse zyada kuch nahi chahiye.

Prefix sum tab kaam aata jab sawaal kisi total ka hota. Yahan sawaal "kitne alag" ka hai, jo ghata sakne wala jod nahi hai, isliye window sahi auzaar hai. Chalo haath se jaanchte hain.

**Example 1:** Sample 1, `a = 3 1 3 3 2 1 2 4` aur `k = 3` → `3`.

**Kyun ye example?** Pehla stretch jo 3 fasalon tak pahunchta hai wo khet 1 se 5 hai, lambai 5, par jawab 3 hai. Us pehle stretch ke left sire par dohraaye 3 hain, aur achhe hal ko unhe hatana seekhna hoga. Isme 2 alag best stretch bhi hain, jo yaad dilata hai ki hum sirf lambai print karte hain.

**Example 2:** `a = 6 2 6 2 9` aur `k = 4` → `-1`.

**Kyun ye example?** Ye bina jawab wala case hai. Poori line me sirf 3 fasalein hain, isliye har stretch me zyada se zyada 3. Jo hal is case ko bhoolta hai wo kuch aur print karta hai, aksar apni shuruaati value.

**Example 3:** `a = 5 1 1 2 2 8` aur `k = 4` → `6`.

**Kyun ye example?** Line me theek 4 fasalein hain, aur unme se 2 me se har ek sirf 1 khet par ugti hai, 2 siron par. Sirf poori line achha stretch hai. Ye jaanchta hai ki jawab `n`, sabse badi value, bhi ho sakta hai.

**Example 4:** `a = 1 1 2` aur `k = 2` → `2`.

**Kyun ye example?** Ye sabse chhota case hai jisme pehla achha stretch (saare 3 khet) bahut lamba hai. Jawab `1 2` khet 2 se shuru hota hai, ek dohraayi fasal ke baad. Neeche ke 2 galat hal theek yahin fail hote hain.

Haath se chalaane ke liye Example 1 chunte hain. Isme jawab hai, achhe stretches ke left me dohraav hain, ek fasal (1) jo jaati hai aur waapas aati hai, aur sirf 8 khet, dimaag me rakhne layak chhota.

**Seedha idea, index 0 se.** Start `l` fix karo, right chalo, aur pehle `r` par ruko jahan stretch me `k` fasalein hon. Wo stretch `l` se shuru hone wala sabse chhota hai, kyunki `l` se shuru hone wala chhota stretch kisi chhote `r` par khatam hota, aur hum pehle achhe `r` par ruke. Phir saare starts me best lo. Yahan se hum 0-based indexes lete hain: `a[0] = 3`, ..., `a[7] = 4`.

- `l = 0`: `3` (1 fasal), `3 1` (2), `3 1 3` (2), `3 1 3 3` (2), `3 1 3 3 2` (3). `r = 4` par ruko: lambai 5.
- `l = 1`: `1`, `1 3`, `1 3 3`, `1 3 3 2` (3 fasalein). `r = 4` par ruko: lambai 4.
- `l = 2`: `3`, `3 3`, `3 3 2`, `3 3 2 1` (3). `r = 5` par ruko: lambai 4.
- `l = 3`: `3`, `3 2`, `3 2 1` (3). `r = 5` par ruko: lambai 3.
- `l = 4`: `2`, `2 1`, `2 1 2`, `2 1 2 4` (3). `r = 7` par ruko: lambai 4.
- `l = 5`: `1`, `1 2`, `1 2 4` (3). `r = 7` par ruko: lambai 3.
- `l = 6`: `2`, `2 4`, aur line sirf 2 fasalon par khatam. Yahan se koi stretch nahi.
- `l = 7`: sirf `4`. Koi stretch nahi.

Best 3 hai. Ye brute force hai, aur ye sahi hai.

Haath se chalaane ke observations:

- **Rukne ki jagah kabhi left nahi jaati.** `l = 0, 1, 2, 3, 4, 5` ke liye pehla achha `r` tha `4, 4, 5, 5, 7, 7`. Ye sirf badhta hai ya wahi rehta hai.
- **Kyun?** Stretch `a[l + 1..r]` stretch `a[l..r]` me se 1 khet kam hai. Ek khet hatane se fasalon ki ginti ya to wahi rehti hai ya ghatti hai. To agar `a[l + 1..r]` me `k` fasalein hain, to `a[l..r]` me bhi thin; ulta kahein to `l + 1` ka pehla achha `r` `l` ke pehle achhe `r` se chhota nahi ho sakta.
- **Walks kaam dohraati hain.** `l = 1` ki walk `1 3 3 2` dobara padhti hai, jabki `l = 0` ki walk `3 1 3 3 2` padh chuki thi. Har walk ka zyaadatar hissa pichhli ka dohraav hai.
- **Hume abhi ke stretch ki sirf "kitni alag fasalein" chahiye.** Kram me kaun si, ya unki jagah, nahi. Har crop code ki ek ginti ye de deti hai.

**Pehle ek galat raasta.** Bahut se learners ne abhi "zyada se zyada `k` kinds wali sabse lambi window" ya "theek `k` kinds wali windows gino" hal kiya hota hai, to haath ye likhta hai: `r` badhao; jab tak window me `k` se **zyada** fasalein hain, `a[l]` hatao; jab theek `k` hon, lambai record karo. Example 4 par, `a = 1 1 2`, `k = 2`: `r = 2` par window `1 1 2` me 2 fasalein hain, jo 2 se zyada nahi, isliye kuch nahi hatta, aur code lambai 3 record karta hai. **Lekin ye galat jawab hai!** Jawab 2 hai: pehla 1 dohraav hai aur hat sakta hai. "`k` se zyada hone tak" chhota karna window ko jitna ho sake utna lamba rakhta hai, jo sabse lambi window ke sawaal ke liye sahi hai aur sabse chhoti window ke sawaal ke liye galat. **Seekh: sabse chhoti window ke liye, jab tak window achhi hai tab tak chhota karo, aur shrinking loop ke andar record karo.**

**Doosra galat raasta.** Koi `kinds`, window me fasalon ki ginti, rakhta hai aur har baar khet jaane par use 1 ghata deta hai. Example 4 par window `1 1 2` me `kinds = 2` hai; pehla 1 hatane par `kinds = 1` ho jaata hai, isliye loop ruk jaata hai aur sirf lambai 3 record hoti hai. **Lekin ye galat jawab hai!** Ek aur 1 abhi window me hai, isliye usme abhi bhi 2 fasalein hain. **Seekh: fasal window se tabhi jaati hai jab uski ginti 0 par girti hai, jaise wo tabhi aati hai jab uski ginti 1 par chadhti hai.**

### Brute force

Seedha tareeka, likh kar:

```
best = -1
for l = 0 .. n-1:
    kinds = 0, clear the "seen" marks
    for r = l .. n-1:
        if a[r] not seen yet in this walk: mark it, kinds += 1
        if kinds >= k:
            best = min(best, r - l + 1)   (or best = r - l + 1 if best is -1)
            break
print best
```

"Seen" ke nishaan Python me ek set ho sakte hain. C++ ya Java me ek badhiya trick har `l` par array saaf karne se bachati hai: `seenAt[c]` me us walk ka start `l` rakho jisne fasal `c` aakhri baar dekhi; "is walk me dekhi" matlab `seenAt[c] == l`.

Ye kitna dheema hai? Jab achhe stretch lambe hote hain, har walk door tak jaati hai. Sabse bure case me, ek fasal jo sirf aakhri khet par ugti hai, har walk ant tak jaati hai: lagbhag `n^2 / 2` steps, jo `n = 10^5` ke liye `5 · 10^9` hai. Hamara C++ version aise tests par 1 second ki limit ke saamne lagbhag 3.8 seconds leta hai. Chhote tests ke liye ye phir bhi achha checker hai.

Barbaadi kahan hai? Upar ka observation: `l + 1` ke rukne ki jagah kabhi `l` ke rukne ki jagah se left nahi hoti. Brute force abhi ki hui walk phenk deta hai aur `l + 1` se phir shuru karta hai.

### Optimal

**Walk rakho, dono sire badhao.** Har `l` par phir se shuru karne ke bajaye, ek window `a[l..r]` aur 2 cheezein rakho:

- `cnt[c]` = window ke kitne khet fasal `c` ugaate hain, 1 se `10^5` tak har code `c` ke liye;
- `kinds` = kitne codes ka `cnt[c] ≥ 1` hai, window me alag fasalon ki ginti.

Phir:

1. `r` ko 0 se `n - 1` tak badhao. Khet `r` jodo: `cnt[a[r]] += 1`, aur agar wo 1 bana, to nayi fasal aayi, isliye `kinds += 1`.
2. **Jab tak `kinds ≥ k`**, window `a[l..r]` achhi hai. `r - l + 1` ko `best` me record karo. Phir khet `l` hatao: `cnt[a[l]] -= 1`, aur agar wo 0 bana, to fasal gayi, isliye `kinds -= 1`. `l += 1` karo.
3. Ant me, agar `best` apni shuruaati value `n + 1` se kabhi nahi badla, to -1 print karo; warna `best` print karo.

```
cnt = zeros, kinds = 0, best = n + 1, l = 0
for r = 0 .. n-1:
    cnt[a[r]] += 1;  if cnt[a[r]] == 1: kinds += 1
    while kinds >= k:
        best = min(best, r - l + 1)
        cnt[a[l]] -= 1;  if cnt[a[l]] == 0: kinds -= 1
        l += 1
print best if best <= n else -1
```

Chalo Example 1 chalaate hain, `a = 3 1 3 3 2 1 2 4`, `k = 3`:

| r | a[r] | jodne ke baad window | kinds | while loop kya karta hai | best |
|---|---|---|---|---|---|
| 0 | 3 | `3` | 1 | kuch nahi | 9 |
| 1 | 1 | `3 1` | 2 | kuch nahi | 9 |
| 2 | 3 | `3 1 3` | 2 | kuch nahi | 9 |
| 3 | 3 | `3 1 3 3` | 2 | kuch nahi | 9 |
| 4 | 2 | `3 1 3 3 2` | 3 | record 5, 3 hatao; record 4, 1 hatao (kinds 2) | 4 |
| 5 | 1 | `3 3 2 1` | 3 | record 4, 3 hatao; record 3, 3 hatao (kinds 2) | 3 |
| 6 | 2 | `2 1 2` | 2 | kuch nahi | 3 |
| 7 | 4 | `2 1 2 4` | 3 | record 4, 2 hatao; record 3, 1 hatao (kinds 2) | 3 |

Shuruaati `best` hai `n + 1 = 9`. Jawab 3 hai, brute force jaisa hi. Rukne ki jagahein dekho: window `r = 4, 5, 7` par achhi hai, aur wahan record hone wale starts hain `0, 1`, phir `2, 3`, phir `4, 5`, wahi jode jo brute force ne dhoondhe, bina dohraayi walks ke.

Aur Example 4, `a = 1 1 2`, `k = 2`: `r = 2` par window `1 1 2` me `kinds = 2` hai. 3 record karo, ek 1 hatao: `cnt[1]` 2 se 1 hota hai, 0 nahi, isliye `kinds` 2 hi rehta hai. Loop phir chalta hai: 2 record karo, doosra 1 hatao, `cnt[1] = 0`, `kinds = 1`, ruko. Jawab 2 hai. Dono galat raaste 2 niyamon se theek hote hain: achhi rahe tab tak chhota karo, aur fasal sirf ginti 0 par khoti hai.

Example 2, `a = 6 2 6 2 9`, `k = 4`: `kinds` sirf 3 tak pahunchta hai, while loop kabhi nahi chalta, `best` 6 = `n + 1` rehta hai, aur hum -1 print karte hain.

> **Note:** Lambai khet `l` hatane se **pehle** record karo. Us pal window `a[l..r]` achhi hone ki pakki baat hai. Hatane ke baad shayad na ho, aur baad me record karna `k` se kam fasalon wali window gin lega.

**Ye sahi kyun hai?** Hum windows sirf tab record karte hain jab `kinds ≥ k`, isliye har record hui lambai ek achhi window ki hai, aur kuch bhi bahut chhota record nahi hota. Doosra hissa abhi baaki hai: sabse chhoti achhi window record hoti hai. Maan lo `a[i..j]` sabse chhoti lambai ki ek achhi window hai.

- **`r` ke `j` tak pahunchne se pehle `l` `i` ko paar nahi kar sakta.** Loop `l` ko kisi jagah `p` ke aage tabhi le jaata hai jab `a[p..r']` achhi ho. Agar wo kisi `r' < j` par `i` ke aage gaya, to `a[i..r']` achhi thi aur `a[i..j]` se chhoti, jo naamumkin hai, kyunki `a[i..j]` sabse chhoti hai.
- **Jab `r = j`, loop `l` ko `i` tak le jaata hai.** Ab `l ≤ i`. `l ≤ p ≤ i` wali har window `a[p..j]` me `a[i..j]` shaamil hai, isliye usme kam se kam `a[i..j]` ki fasalein hain aur wo achhi hai. Loop tab tak khet hatata hai jab tak window achhi hai, isliye wo `l = i` tak pahunchta hai aur wahan `j - i + 1` record karta hai.

To sabse chhoti lambai hamesha record hoti hai, aur print hua `best` theek jawab hai.

**Kitna kaam hai?** `r` `n` baar badhta hai. `l` sirf right jaata hai aur kabhi `r + 1` ke aage nahi jaata, isliye wo poore run me kul milakar zyada se zyada `n` baar badhta hai, har `r` par nahi. Har step O(1) hai: 1 array update aur 1 comparison. To main loop O(n) hai, aur count array banane me O(V) lagta hai, `V = 10^5` ke saath.

**Complexity ke dabbe.** Brute force O(n^2) hai. Behtar kya ho sakta hai? O(n log n) sorting ya lambai par binary search ki taraf ishaara karta; dono aage ke modules ke auzaar hain, aur sorting kheton ka kram tod deti, jo poori problem hai. O(n) matlab 1 pass, har step O(1), aur 2 sire aage badhaana theek yahi deta hai. `n` numbers padhne se behtar hum nahi kar sakte.

**C++.**

```cpp
vector<int> cnt(100001, 0);
int kinds = 0, best = n + 1, l = 0;
for (int r = 0; r < n; r++) {
    int x = a[r];
    cnt[x]++;
    if (cnt[x] == 1) kinds++;
    while (kinds >= k) {
        best = min(best, r - l + 1);
        int y = a[l];
        cnt[y]--;
        if (cnt[y] == 0) kinds--;
        l++;
    }
}
cout << (best <= n ? best : -1) << '\n';
```

Count array me `100001` slots hain, indexes 0 se `100000`, isliye sabse bada code `100000` fit hota hai. Slot 0 kabhi use nahi hota. `while` ki shart `kinds >= k` loop ko `l` ke `r` paar karne se pehle bhi rok deti hai: jab window khaali hai, `kinds = 0 < k`.

**Java.**

```java
int[] cnt = new int[100001];
int kinds = 0, best = n + 1, l = 0;
for (int r = 0; r < n; r++) {
    int x = a[r];
    cnt[x]++;
    if (cnt[x] == 1) kinds++;
    while (kinds >= k) {
        best = Math.min(best, r - l + 1);
        int y = a[l];
        cnt[y]--;
        if (cnt[y] == 0) kinds--;
        l++;
    }
}
System.out.println(best <= n ? best : -1);
```

`new int[100001]` zeros se bhara shuru hota hai, isliye saaf karne ko kuch nahi. Size `100000` ka count array code `100000` par `ArrayIndexOutOfBoundsException` se crash karta; ek hidden test me jaan-boojh kar wo code hai.

## Code likho

Agar upar ki table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya count array sabse bade code, `10^5`, ke liye kaafi bada hai?
- Kya `kinds` sirf tab badhta hai jab koi ginti 1 bane, aur sirf tab ghatta hai jab koi ginti 0 bane?
- Kya lambai `while` loop ke andar, khet `l` hatane se pehle, record hoti hai?
- Kya loop ki shart `kinds >= k` (kam se kam) hai, `kinds > k` ya `kinds == k` nahi?
- Kya `best` aisi value se shuru hota hai jo kisi asli stretch ki nahi ho sakti (`n + 1`), aur ant me -1 me badalta hai?
- Kya input tez padha jaata hai? `10^5` numbers lagbhag 600 KB hain, isliye C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java `Scanner` ki jagah chhoti `In` class.

[[code-tabs]]

C++, Java aur Python code line-dar-line same kadam chalte hain. Python version apne count array ka size `10^5 + 1` ki jagah input ke sabse bade code se rakhta hai; jab codes chhote hon to wo kam memory me wahi kaam karta hai. C version 2 updates ko `++cnt[a[r]] == 1` aur `--cnt[a[l]] == 0` me jod deta hai, jo padhne me hain "gino, aur dekho kya ye nayi hai" aur "ginti hatao, aur dekho kya ye gayi". JavaScript ek `Int32Array` use karta hai, jo bhi zeros se shuru hota hai.

Dekho ye hissa kitna chhota hai. Asli kaam ye dekhne me tha ki rukne ki jagah kabhi left nahi jaati.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain aur window dekhte hain. Har frame ya to `r` par nayi fasal aate dikhata hai, ya khet `l` hatane se theek pehle achhi window record hote.

[[visual:crop-window-dry-run]]

Nayi fasalein `r = 0, 1, 4, 5, 7` par aati hain. Record hui lambaiyan `5, 4, 4, 3, 4, 3` hain, isliye jawab 3 hai.

**Time complexity:** O(n + V). Har khet window me ek baar aata hai aur zyada se zyada ek baar jaata hai, isliye 2 sire kul milakar zyada se zyada `2n` baar badhte hain, aur har kadam O(1) hai. Count array banana O(V) hai, `V = 10^5` ke saath. `n = 10^5` ke liye ye lagbhag `3 · 10^5` seedhe steps hain, brute force ke `5 · 10^9` ke saamne.

**Space complexity:** O(n + V): khud line aur count array.

Dilchasp observations:

- **"Kam se kam" aur "sabse chhota" matlab achhi rahe tab tak chhota karo.** "Zyada se zyada" aur "sabse lamba" matlab buri rahe tab tak chhota karo. 2 loops ek jaise dikhte hain aur theek 1 shart me alag hain, isliye zor se bolo ki tum kaunsa likh rahe ho.
- **2 sire sirf aage badhte hain.** Window O(n^2) nahi balki O(n) hone ki poori wajah yahi hai: brute force ki walks kabhi phenki nahi jaatin.
- **Count array aur non-zero slots ka counter O(1) me "kitne alag" ka jawab dete hain.** Counter sirf un palon me badalta hai jab koi slot 0 aur 1 ke beech paar karta hai.
- **-1 wala case poori line hai.** Poori line me kisi bhi stretch se zyada fasalein hain, isliye "koi jawab nahi" aur "poori line me `k` se kam fasalein" ek hi baat hai.
- **Chhote codes hash map ko bekaar bana dete hain.** `10^5` tak ke codes ke saath, code se index hone wala array zyada seedha aur tez hai.

Humne kaise test kiya:

- Har start par phir shuru hone wale brute force ne har chhota test jaancha.
- 1 fasal ke lambe runs wali lines jaanchti hain ki left sire ke dohraav hatte hain (ye "`k` se zyada" wala shrink aur "har hatane par kinds" wali galti pakadti hain).
- `k` se kam fasalon wali lines, bade bhi, -1 wala case jaanchti hain.
- Jin lines me fasal 1 sirf pehle aur aakhri khet par ugti hai, unme sirf poori line achha stretch hai, aur brute force har start se ant tak chalta hai.
- Code `100000` wale tests size `100000` ka count array pakadte hain.
- `k = 1`, `k = n`, akela khet aur 1 fasal wali line `k` ki sabse chhoti aur sabse badi values dhakte hain.

Aam galtiyan:

- `kinds > k` tak chhota karna aur `kinds == k` par record karna: ye sabse lambi window ka niyam hai.
- Sirf ginti 0 hone par nahi, har hatane par `kinds` ghatana.
- Khet `l` hatane ke baad lambai record karna.
- -1 wala case bhool kar `n + 1`, ya 0, print karna.
- Size `10^5` ka count array, jisme code `10^5` ke liye slot nahi.

Is chapter ke related problems: `cheapest-k-day-pass` (fixed lambai `k` ki window, aasan rishtedaar), `farthest-cheaper-earlier-day` (ek disha me chalne wale 2 indexes, alag sawaal ke liye) aur `cheap-k-square-plots` (ek aur timed checkpoint problem jahan ishaara hai "same size ke bahut se blocks").

Interview follow-ups:

- **Agar codes `10^9` tak jaayein to?** Count array fit nahi hota. Pehle har code ko chhota number do (alag codes sort karke unki jagah use karo), ya hash map use karo; dono aage ke modules me aate hain. Window khud wahi rehti hai.
- **Agar sirf lambai nahi, stretch print karna ho to?** Jab bhi `best` sudhre, `l` aur `r` rakh lo. Ties me sabse left wala print karne ke liye, sirf strictly chhoti lambai par sudhaaro.
- **Agar theek `k` alag fasalein chahiye to?** Kam se kam `k` fasalon wala sabse chhota stretch us pal khatam hota hai jab `k`-vi fasal abhi aayi; uske chhote kiye roop me theek `k` fasalein hain, kyunki 1 khet hatane se ginti zyada se zyada 1 ghatti hai. Isliye yahan jawab same hai. Aise stretch ginna alag problem hai: "zyada se zyada `k`" minus "zyada se zyada `k - 1`" gino.
- **Agar khet ant me roz 1 jude, aur har din ke baad jawab dena ho to?** Wahi loop online jawab deta hai: khet `r` jodne ke baad, `best` pehle `r + 1` kheton ka jawab hai.
- **Agar line ek gola ho to?** Line ko khud se jodo (lambai `2n`) aur zyada se zyada `n` lambai ki windows allow karo.

**Revision card:** window `l..r`, `cnt[code]`, `kinds` = ginti ≥ 1 wale codes; `a[r]` jodo; jab tak `kinds ≥ k`: `r - l + 1` record karo, `a[l]` hatao, `l++`; O(n + V); `best` ko `n + 1` se shuru karo, na badle to -1 print; size `10^5 + 1` ka count array.

**Jab sawaal us sabse chhote stretch ka ho jo "kam se kam" achha hai, aur stretch badhane se wo kabhi bura nahi hota, to 2 sire aage badhao aur jab tak window achhi hai tab tak chhota karo.**
