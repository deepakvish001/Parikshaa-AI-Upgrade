## Samasya

**Ek round table par `n` kursiyan hain; `s[i]` `1` hai jab kursi `i` par cousin hai aur `0` jab wo khaali hai. Ek swap kinhi bhi 2 kursiyon par jo hai use badal deta hai. Wo sabse kam swaps print karo jo saare cousins ko padosi kursiyon ke ek block me bitha dein, jahan block kursi `n` se kursi 1 par ja sakta hai.**

```
Input:
7
1100101

Output:
1
```

Cousins kursi 1, 2, 5 aur 7 par hain. Kursi 6, 7, 1, 2 ka block kursi 7 se ghoom kar kursi 1 par jata hai aur usme pehle se 3 cousins hain. Ek swap kursi 5 ke cousin ko kursi 6 par le jata hai, aur saare 4 saath baith jaate hain.

## Samasya samjho

Turant code par mat koodo. Swap kya kar sakta hai aur kya nahi, isko thoda dekhne se hi hal ka bada hissa mil jayega.

- **Input** `n` kursiyon ki ek ring hai, `0` aur `1` ki string ke roop me likhi. Character `i` (1 se ginkar) kursi `i` batata hai.
- **Ring maayne rakhti hai.** Kursi `n` aur kursi 1 padosi hain. 7 kursiyon ki table par "kursi 6, 7, 1, 2" jaisa block ek asli block hai, utna hi asli jitna "kursi 2, 3, 4, 5".
- **Swap padosi tak ka kadam nahi hai.** Ye kinhi bhi 2 kursiyon ko badalta hai, paas ho ya door. To ek cousin ko kursi 5 se kursi 1 par le jaana theek 1 swap ka hai, utna hi jitna use 1 kursi khiskaana.
- **Output** 1 number hai, sabse kam swaps. Hum ye print nahi karte ki kaunsa block ya kaunse swaps.

Ye raha Sample 1 ring ke roop me, ek row me likha, wrap ko arrow se samjho:

| kursi | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| s | 1 | 1 | 0 | 0 | 1 | 0 | 1 |

Kursi 7 ke baad table phir kursi 1 se chalti hai. Kursi 7, 1 aur 2 ke cousins pehle se ek doosre ke bagal me hain, bhale hi row me wo door dikhte hain.

> **Note:** Interview me sabse pehle poochho ki ek move kya hai. "Kinhi 2 kursiyon ka swap" aur "2 padosi kursiyon ka swap" 2 alag problems hain. Sirf padosiyon ke saath, cousin ko hilaane ki keemat chali gayi doori hai, aur hal bilkul alag hai. Yahan doori ka koi matlab nahi.

Hal ka dhaancha, hal jaane se pehle:

```
read n and s -> count the cousins g -> look at blocks of g chairs around the ring -> print g - (most cousins in a block)
```

### Input ke sawaal

- Kitni kursiyan? **1 se 2 · 10^5 tak.**
- Kya ek bhi cousin na ho, aisa ho sakta hai? **Haan,** string poori `0` ho sakti hai.
- Kya har kursi par cousin ho sakta hai? **Haan,** string poori `1` ho sakti hai.
- Kya cousins pehle se ek block me ho sakte hain? **Haan,** wrap ke paar bhi, jaise `10000001`.
- Kya string spaces ke saath aati hai? **Nahi,** ye theek `n` characters ka 1 token hai.

### Output ke sawaal

- Kitne numbers? **Theek 1.**
- Kya jawab 0 ho sakta hai? **Haan:** koi cousin nahi, saare cousins, ya block pehle se bana hua.
- Ye kitna bada ho sakta hai? Kabhi `g` se zyada nahi, jo cousins ki ginti hai, aur kabhi khaali kursiyon se zyada nahi. Ye aaraam se `int` me aata hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se hal karte hain.

**Example 1:** Sample 1, `1100101` → `1`.

**Kyun ye example?** Ye sabse chhota case hai jahan wrap jawab badal deta hai. 4 kursiyon ke kisi bhi seedhe block me zyada se zyada 2 cousins hain, to jo hal wrap ko nazarandaaz karta hai wo 2 print karta hai. Kursi 7 aur kursi 1 ke paar wale block me 3 hain aur use sirf 1 swap chahiye.

**Example 2:** `10000001` → `0`.

**Kyun ye example?** Cousins pehle se saath hain, par sirf wrap ke paar. Seedhi row me wo 7 kursi door dikhte hain. Sahi hal ko yahan kisi ko hilaaye bina 0 bolna chahiye.

**Example 3:** `0110100101` → `2`.

**Kyun ye example?** Ye seedha case hai, koi wrap ki chaal nahi. 5 cousins hain aur 5 kursiyon ke kisi block me 3 se zyada nahi, to 2 khaali kursiyan bharni padti hain. Ye galat size ki window bhi pakadta hai, jaisa hum dekhenge.

**Example 4:** `00000` → `0` aur `11111` → `0`.

**Kyun ye example?** Ye 2 chhor hain. 0 cousins ke saath block 0 kursiyon ka hai aur use kuch nahi chahiye. Har kursi par cousin ho to har block bhara hai. Jo code cousins ki ginti se divide karta hai, ya string ke paar padhta hai, wo yahan tootta hai.

Chalo pehle idea se shuru karte hain aur Example 1 haath se hal karte hain.

**Ant kaisa dikhta hai?** Ant me saare `g` cousins ek block me baithte hain. Jis block me `g` cousins hain aur unke beech koi khaali kursi nahi, usme theek `g` kursiyan hain. To aakhri tasveer hai: `g` padosi kursiyon ka koi block, poora bhara, aur baaki har kursi khaali.

Example 1 me `g = 4`. Mumkin aakhri blocks ring par 4 kursiyon ke 7 blocks hain, har kursi se ek shuru hota hai:

- kursi 1 se shuru: kursi 1, 2, 3, 4 → `1 1 0 0` → andar 2 cousins.
- kursi 2 se shuru: kursi 2, 3, 4, 5 → `1 0 0 1` → 2.
- kursi 3 se shuru: kursi 3, 4, 5, 6 → `0 0 1 0` → 1.
- kursi 4 se shuru: kursi 4, 5, 6, 7 → `0 1 0 1` → 2.
- kursi 5 se shuru: kursi 5, 6, 7, 1 → `1 0 1 1` → 3.
- kursi 6 se shuru: kursi 6, 7, 1, 2 → `0 1 1 1` → 3.
- kursi 7 se shuru: kursi 7, 1, 2, 3 → `1 1 1 0` → 3.

**Ek block kitne swaps ka padta hai?** Kursi 6, 7, 1, 2 wala block lo. Usme 3 cousins aur 1 khaali kursi (kursi 6) hai. Uske bahar theek 1 cousin hai (kursi 5), kyunki kul 4 cousins hain. Kursi 5 aur kursi 6 ka ek swap chhed bhar deta hai. To ye block 1 swap ka padta hai.

Aam taur par, `g` kursiyon ke jis block me pehle se `c` cousins hain, uske andar `g - c` khaali kursiyan hain, aur bahar theek `g - c` cousins hain (saare `g` cousins minus andar wale `c`). "Andar ki khaali kursi" ka "bahar ke cousin" se har swap 1 chhed theek karta hai. To `g - c` swaps kaafi hain.

**Kya kam swaps chal sakte hain?** Nahi. Ek swap 2 kursiyan badalta hai. Block ke andar cousins ki ginti badalne ke liye 2 me se 1 kursi andar aur 1 bahar honi chahiye, aur tab ginti zyada se zyada 1 badhti hai. 2 andar wali, ya 2 bahar wali kursiyon ka swap ginti bilkul nahi badalta. Ginti ko `c` se `g` tak jaana hai, to kam se kam `g - c` swaps chahiye.

To ek block ki keemat theek `g - c` hai, aur jawab hai:

```
answer = g - (the most cousins any block of g chairs already holds)
```

Example 1 ke liye sabse zyada 3 hai, to jawab `4 - 3 = 1` hai.

Observations:

- **Window ka size data se aata hai.** Ye `g` hai, `1` characters ki ginti. Kisi bhi window ko dekhne se pehle hum inhe ginte hain.
- **Hume sabse zyada `1` wali window chahiye.** Yaani sabse kam `0` wali. Dono same jawab dete hain.
- **Ring par theek `n` windows hain,** har kursi se ek shuru hoti hai, seedhi row ki tarah `n - g + 1` nahi.
- **Block ki keemat dooriyon par nahi tiki.** Door baitha cousin bhi utna hi 1 swap ka hai jitna bagal wala.

**Pehle ek galat raasta.** Is chapter ka lesson window ko array par left se right slide karta hai: pehli poori window index `k - 1` par khatam hoti hai, aur `n - k + 1` windows hain. Haath wo loop apne aap likh deta hai. Example 1 par ye sirf kursi 1, 2, 3 aur 4 se shuru hone wale blocks try karta hai, zyada se zyada 2 cousins paata hai, aur `4 - 2 = 2` print karta hai. **Lekin ye galat jawab hai!** Jawab 1 hai, aur wo us block se aata hai jo kursi 5, 6 ya 7 se shuru hokar kursi 7 ke paar ghoomta hai. **Seekh: jab data ek ring ho, to ant ke paar jaane wali windows bhi asli windows hain. Wo `n` hain, `n - k + 1` nahi.**

**Doosra galat raasta.** Koi sochta hai: "pehle aur aakhri cousin ke beech ki har khaali kursi ek gap hai, aur har gap ko ek swap chahiye." Example 1 par pehla cousin kursi 1 par aur aakhri kursi 7 par hai, beech me 3 khaali kursiyan (kursi 3, 4 aur 6). Ye 3 deta hai. **Lekin ye galat jawab hai!** Jawab 1 hai. Gaps ginna kabhi tay hi nahi karta ki block kahan hoga. Ye block ko pehle se aakhri cousin tak ka poora faasla dhakne par majboor karta hai, jo bahut chauda hai, aur wrap ko nazarandaaz karta hai. **Seekh: "sabko saath lao" wale problem me pehle aakhri group ka size tay karo, phir uski jagah chuno. Size pata hai: wo `g` hai.**

**Teesra galat raasta, chhota par aam.** Koi pehli window `for (i = 0; i <= g; i++)` se banata hai. Us window me `g + 1` kursiyan hain. Example 1 par 5 kursiyon ki window `5, 6, 7, 1, 2` me 4 cousins hain, to code `4 - 4 = 0` print karta hai. **Lekin ye galat jawab hai!** `g + 1` kursiyon ki window mumkin aakhri block nahi hai; usme saare cousins aa sakte hain aur phir bhi andar ek chhed reh sakta hai. **Seekh: window theek `g` kursi chaudi hai. Loop ki seema 1 kursi wale example se jaancho.**

### Brute force

Seedha tareeka upar ki soch ko shabd-dar-shabd follow karta hai: har shuru wali kursi ke liye ring par agli `g` kursiyon ke cousins gino, aur sabse zyada rakho.

```
g = number of '1' in s
best = 0
for start = 0 .. n - 1:
    inside = 0
    for j = 0 .. g - 1:
        if s[(start + j) % n] == '1': inside += 1
    best = max(best, inside)
print g - best
```

Index `(start + j) % n` saade array se ring par chalne ka tareeka hai: index `n - 1` ke baad wo index 0 par wapas aata hai. Ye saaf taur par sahi hai: ye har mumkin aakhri block dekhta hai aur theek keemat `g - inside` use karta hai.

Ye kitna dheema hai? `n` windows hain aur har ek `g` kursiyan ginti hai, to ye `n · g` steps karta hai. Sabse bura case hai `g` lagbhag `n / 2`: `n = 2 · 10^5` ke liye ye `2 · 10^5 · 10^5 = 2 · 10^{10}` steps hain. C++ me bhi ye 1 second ki limit se bahut zyada leta hai; hamare sabse bade tests par C++ version 30 second se zyada chalta hai. `g` bahut chhota ya bahut bada ho to ye tez hota, isliye bade tests me lagbhag aadhi kursiyan bhari hain.

Barbaadi kahan hai? Kursi 2 se shuru hone wali window aur kursi 1 se shuru hone wali window `g - 1` kursiyan share karti hain. Brute force un saari shared kursiyon ko dobara ginta hai. Sirf 1 kursi gayi aur 1 kursi judi.

### Optimal

Ye theek lesson wala slide hai: 1 kursi andar, 1 kursi bahar.

**Step 1: cousins gino.** `g` = `1` characters ki ginti. Ye window ka size tay karta hai.

**Step 2: pehli window.** Kursi 1 se `g` tak (index `0` se `g - 1`) ke cousins gino. Ise `inside` kaho, aur `best = inside` rakho.

**Step 3: window ko `n - 1` baar ghumao.** Jab window shuru index `start - 1` se shuru index `start` par jaati hai, to index `start - 1` wali kursi jaati hai aur index `start + g - 1` wali kursi judti hai. Ring par wo index ant ke paar ja sakta hai, to hum uska modulo `n` lete hain:

```
inside += a[(start + g - 1) % n] - a[start - 1]
best = max(best, inside)
```

Jaane wali kursi ko kabhi modulo nahi chahiye, kyunki `start - 1` hamesha 0 aur `n - 2` ke beech hai.

**Step 4: `g - best` print karo.**

Chalo Example 1 ko 0 se shuru indexes ke saath chalate hain (kursi = index + 1), `a = 1 1 0 0 1 0 1`, `g = 4`:

| start | jaati (index) | judti (index) | window (kursiyan) | inside | best |
|---|---|---|---|---|---|
| 0 | - | - | 1 2 3 4 | 2 | 2 |
| 1 | 0 | 4 | 2 3 4 5 | 2 | 2 |
| 2 | 1 | 5 | 3 4 5 6 | 1 | 2 |
| 3 | 2 | 6 | 4 5 6 7 | 2 | 2 |
| 4 | 3 | 0 | 5 6 7 1 | 3 | 3 |
| 5 | 4 | 1 | 6 7 1 2 | 3 | 3 |
| 6 | 5 | 2 | 7 1 2 3 | 3 | 3 |

`start = 4` par judne wala index `(4 + 4 - 1) % 7 = 0` hai: kursi 1 us window me judti hai jo kursi 5 se shuru hui thi. Yahi wrap hai, aur yahin best value 3 pehli baar aati hai. Jawab `4 - 3 = 1` hai.

**`n` windows kyun, zyada kyun nahi?** Window apni pehli kursi se tay hoti hai, aur pehli kursiyan `n` hain. Index `n` se shuru hone wali window wahi hoti jo index 0 se shuru hoti hai, isliye loop `start = n - 1` par rukta hai.

**Doubled array, ise dekhne ka ek aur tareeka.** String ko do baar likho: `11001011100101`. Ab ring ka har block is lambi string ka ek seedha block hai jo pehle aadhe me shuru hota hai. To ring wala problem ban jata hai "`s + s` ke pehle `n + g - 1` characters par `g` ki window slide karo". Modulo index copy banaaye bina wahi karta hai: doubled string ka index `i` original ka index `i % n` hai. Dono theek hain; modulo memory aur ek copy bachata hai.

**`g = 0` aur `g = n` ka kya?** `g = 0` par pehli window khaali hai, `inside = 0`, aur har slide `a[(start - 1) % n]` jodta hai aur `a[start - 1]` hatata hai, wahi kursi, to `inside` 0 hi rehta hai. Jawab `0 - 0 = 0` hai. `g = n` par har window poori table hai, har baar `inside = n`, aur jawab `n - n = 0` hai. Aam code dono ko bina `if` ke sambhaal leta hai. Phir bhi inhe kaagaz par jaanchna achhi aadat hai, kyunki jo version kahin `% g` karta hai wo `g = 0` par crash ho jayega.

> **Note:** Dhyan do ki window ka size input me nahi diya. Bahut se sliding window problems tumhe `k` thama dete hain; yahan pehle use dhoondhna padta hai. Ek chhota test: agar loop shuru hone se pehle tum nahi bata sakte ki window kitni chaudi hai, to tum use slide karne ke liye taiyaar nahi ho.

**C++.**

```cpp
int g = 0;
for (int i = 0; i < n; i++) g += a[i];
int inside = 0;
for (int i = 0; i < g; i++) inside += a[i];
int best = inside;
for (int start = 1; start < n; start++) {
    inside += a[(start + g - 1) % n] - a[start - 1];
    best = max(best, inside);
}
cout << g - best << '\n';
```

**Java.**

```java
int g = 0;
for (int i = 0; i < n; i++) g += a[i];
int inside = 0;
for (int i = 0; i < g; i++) inside += a[i];
int best = inside;
for (int start = 1; start < n; start++) {
    inside += a[(start + g - 1) % n] - a[start - 1];
    best = Math.max(best, inside);
}
System.out.println(g - best);
```

Dono string ek baar padhte hain aur use 0 aur 1 ke `int` array `a` me badal dete hain, to window ka hisaab saada jod hai. Kursiyon ko 1 string token ki tarah padhna 2 · 10^5 values padhne ka sabse tez tareeka bhi hai: todne ke liye koi spaces nahi.

**Ye sahi kyun hai?** Humne dikhaya ki `g` kursiyon ka koi bhi aakhri block theek `g` minus andar pehle se baithe cousins ka padta hai: kam se kam utna, kyunki har swap andar ki ginti zyada se zyada 1 badhata hai, aur zyada se zyada utna, kyunki har chhed bahar se 1 swap me bhara ja sakta hai. Slide ring par `g` kursiyon ke saare `n` blocks dekhta hai, aur uska `inside` hamesha asli ginti ke barabar hai, kyunki har step theek judne wali kursi jodta hai aur theek jaane wali kursi hatata hai. To `best` asli maximum hai, aur `g - best` asli minimum.

**Uski jagah khaali kursiyon ko ikattha karna.** Ring par "saare cousins ek block me" wahi tasveer hai jo "saari khaali kursiyan ek block me": ring ka baaki hissa bhi ek block hai. To tum khaali kursiyon par `n - g` ki window bhi slide kar sakte the. Seedhi row par ye sach nahi, kyunki beech me cousins ka block khaali kursiyon ke 2 block chhodta hai, left aur right. Ye ring ki samajh ki achhi jaanch hai, par iski zaroorat nahi.

**Complexity ke dabbe.** Brute force O(n · g) hai, O(n^2) tak. Behtar kya ho sakta hai? Sorting ke paas sort karne ko kuch nahi: positions pehle se order me aati hain. Binary search ko ek haan/na sawaal chahiye jo ek baar palte, aur "kya ye `x` swaps me ho sakta hai" ek baar palatta hai, par uska jawab dene ko phir bhi window pass chahiye, to wo bekaar me O(n log n) ka padta hai. O(n) ka matlab har kursi ko constant baar chhoona, aur slide theek yahi karta hai: har kursi ek baar judti hai aur ek baar jaati hai. Isse behtar nahi ho sakta, kyunki kam se kam saari `n` kursiyan padhni hi hain.

## Code likho

Jab 2 baatein saaf hon, to code chhota hai: window `g` chaudi hai, aur `n` windows hain. Pehle sanity checks:

- Kya pehli window banane se pehle `g` gina gaya?
- Kya pehli window index `0` se `g - 1` tak hai, theek `g` kursiyan (`i < g`, `i <= g` nahi)?
- Kya loop `start = 1 .. n - 1` chalta hai, taaki pehli samet saari `n` windows dikhein?
- Kya judne wala index `(start + g - 1) % n` hai, modulo ke saath, aur jaane wala index `start - 1`?
- Kya `best` pehli window se shuru hua, loop ke baad 0 se nahi?
- Kya ye `g - best` print karta hai, `best` nahi, aur khaali kursiyon ki ginti nahi?
- Kya ye `g = 0` aur `g = n` par bina divide kiye ya `% g` liye chalta hai?

**Input ke baare me.** String 1 token hai, to C++ me `cin >> s` aur Java me `in.next()` use ek baar me padh lete hain. Input zyada se zyada lagbhag 200 KB hai, to speed masla nahi, par aam fast I/O lines aadat banaaye rakhti hain.

**Brute force ke khilaaf test karo.** `n` 10 tak aur random strings wala stress loop kuch seconds me slide ko brute force se milaata hai. Ye seedhi row wala bug lagbhag har run me pakadta hai, kyunki random rings me aksar best block ant ke paar hota hai. Ye `g + 1` window bhi pakadta hai. Ye TLE nahi pakdega, zaahir hai; wo sirf `n / 2` ke paas `g` wale bade tests karte hain.

[[code-tabs]]

C++ aur Java code step-dar-step milte hain: `n` aur `s` padho, `a` banao aur `g` gino, pehli window banao, judne wale index par modulo ke saath use `n - 1` baar slide karo, `g - best` print karo. C version `s[i] - '0'` ke saath seedhe characters par kaam karta hai, aur JavaScript version kursiyan `Int32Array` me rakhta hai. Saari values 2 · 10^5 se neeche rehti hain, to har jagah `int` safe hai aur koi 64-bit type nahi chahiye.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum 4 kursiyon ki window ko table par ghoomte dekhte hain, har baar 1 kursi andar aur 1 bahar, aur jab window kursi 7 se kursi 1 par jaati hai to `best` badhta hai.

[[visual:round-table-dry-run]]

Jab window kursi 1 se 7 tak shuru hoti hai to usme 2, 2, 1, 2, 3, 3, 3 cousins hote hain. Best 3 hai, to jawab `4 - 3 = 1` hai.

**Time complexity:** O(n): `g` ginne ke liye 1 pass, pehli window ke liye `g` steps, aur O(1) wale `n - 1` slides. `n = 2 · 10^5` ke liye ye `5 · 10^5` se kam saade steps hain, brute force ke `2 · 10^{10}` tak ke muqaable.

**Space complexity:** String aur array `a` ke liye O(n). Array zaroori nahi; C version seedhe characters par slide karta hai.

Dilchasp observations:

- **Block ki keemat bas uske chhed hain.** Kyunki swap kisi bhi kursi tak pahunchta hai, problem ban jaata hai "`g` kursiyon ke kis block me sabse kam chhed hain", ek saaf ginti ka sawaal.
- **Window ka size data se padha jaata hai.** Pehle `g` ginna wo step hai jo bahut log chhod dete hain.
- **Ring me `n` windows hain.** Modulo index (ya doubled string) wo `g - 1` windows deta hai jo seedhi row chhod deti hai.
- **Ring par `1` ikattha karna aur `0` ikattha karna ek hi kaam hai.** Doosra group apne aap 1 block ban jaata hai.
- **Na overflow, na sorting.** Sab kuch 2 · 10^5 se neeche ki ginti hai.

Humne kaise test kiya:

- Har block ko shuru se try karne wale brute force ne har chhota test jaancha.
- Poori `0`, poori `1`, 1 kursi aur theek 1 cousin wali strings `g = 0`, `g = n` aur sabse chhote cases jaanchti hain.
- Wo rings jinka best block kursi `n` ke paar jaata hai (jaise `110000011` aur `10000001`) seedhi row wala version pakadti hain.
- Har doosri kursi bhari (`101010...`) aur bikhre cousins sabse bade jawab dete hain.
- Wo strings jahan `g + 1` kursiyon ki window andar chhed ke saath saare cousins rakh sakti hai, galat window size pakadti hain.
- 2 · 10^5 kursiyan jinme lagbhag aadhi bhari hain, O(n · g) wali dobara ginti pakadti hain.

Aam galtiyan:

- Seedhe array ki tarah sirf `n - g + 1` windows slide karna.
- Loop ki seema 1 se chookne par `g + 1` ya `g - 1` kursiyon ki window.
- Pehle aur aakhri cousin ke beech ki khaali kursiyan ginna.
- `g - best` ki jagah `best` print karna.
- Kahin `% g` lena ya `g` se divide karna, jo koi cousin na hone par crash karta hai.
- Ye sochna ki door ki move paas ki move se mehngi hai. "Kinhi 2 kursiyon ke swap" me har move 1 ki hai.

Is chapter ke related problems: `min-recolor-k-run` (`k` barabar cheezon ka run banane ke sabse kam badlaav, fixed size ki window jo galat cheezein ginti hai, seedhi row par), `window-all-distinct-count` (window ke andar frequency table) aur `window-sum-divisible-count` (remainder check ke saath chalta window sum).

Interview follow-ups:

- **Agar sirf padosi kursiyan swap ho sakein to?** Tab dooriyan maayne rakhti hain, aur cousins ko ek centre ke aas-paas laane ki keemat dooriyon ka jod hai. Aam auzaar positions ka median aur prefix sums hai, window ginti nahi.
- **Agar table ring nahi, seedhi bench ho to?** `n - g + 1` windows aur koi modulo nahi. Wahi ginti wala tark chalta hai.
- **Agar 3 tarah ke mehmaan hon, aur har tarah ko saath baithna ho to?** Ab blocks ek doosre par asar daalte hain, aur tum table par 3 tarahon ka har order try karte ho, har ek ke liye window slide karke.
- **Agar kursiyan string ki jagah ek lambi sadak par positions ki tarah aayein to?** Tab window ginti se nahi, sadak par lambai se tay hoti hai, aur tum use sorted positions par 2 pointers se slide karte ho.
- **Agar ye bhi print karna ho ki kaunse swaps karne hain to?** Best window ki shuruaat rakho, phir uske andar ke har chhed ko bahar ke kisi cousin se jodo, kisi bhi order me.

**Revision card:** `g` = `1`s ki ginti gino; theek `g` kursiyon ki window saare `n` starts par index `(start + g - 1) % n` ke saath slide karo; jawab `g - best`; O(n); jaal: sirf seedhi row, window 1 se chooki, gaps ginna, har window dobara ginna.

**Jab ek move kahin bhi pahunch sakti hai, to aakhri shakal ki keemat bas utni hai jitna usme kam hai: pehle shakal ka size tay karo, phir use har us jagah slide karo jahan wo khadi ho sakti hai, ring ke chaaron taraf bhi.**
