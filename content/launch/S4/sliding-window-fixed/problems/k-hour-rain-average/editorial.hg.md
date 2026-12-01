## Samasya

**`n` ghanton ki baarish ki readings `r[1..n]`, ek daur ki length `k` aur ek level `T` diye hain. `k` lagaatar ghanton ke wo daur gino jinki average reading kam se kam `T` hai.**

```
Input:
7 3 20
12 30 18 25 5 40 16

Output:
4
```

3 ghanton ke 5 daur hain: ghante 1 se 3, 2 se 4, 3 se 5, 4 se 6 aur 5 se 7. Unke total 60, 73, 48, 70 aur 61 hain. Daur heavy hai jab uska average kam se kam 20 ho, yaani jab uska total kam se kam `20 · 3 = 60` ho. Chaar total 60 tak pahunchte hain, to hum 4 print karte hain. Pehle wale ko dhyan se dekho: 60 theek kaafi hai, aur "kam se kam" use shaamil karta hai.

## Samasya samjho

Turant code par mat koodo. Pehle ye pakka karo ki hum theek kya gin rahe hain, aur ginne ko kitni cheezein hain.

Daur **theek `k` lagaatar ghante** hai. Agar wo ghante `s` par shuru hota hai, to `s, s + 1, ..., s + k - 1` ko dhakta hai. Aakhri ghanta `s + k - 1` maujood hona chahiye, to `s + k - 1 ≤ n`, yaani `s ≤ n - k + 1`. To **`n - k + 1` daur** hain. `n = 7` aur `k = 3` ke saath ye 5 hai, jaise example me.

Formula ko 2 siron par check karo, kyunki off-by-one bugs yahin chhupte hain. `k = n` ke saath 1 daur hai, poora din: `n - n + 1 = 1`. `k = 1` ke saath `n` daur hain, har ghante ka 1. Dono sire sahi baithte hain.

Ab "heavy" ka niyam. Daur ka average uska total `k` se bhaag dene par aata hai. Wo fraction ho sakta hai, jaise 9.5. Daur heavy hai jab **average ≥ `T`**, aur statement saaf kehta hai ki theek `T` ke barabar average bhi ginta hai.

Hal ka dhaancha, details jaanne se pehle:

```
read r -> for every spell: is its average >= T? -> count the yes answers -> print the count
```

> **Note:** Output ek ginti hai, list nahi. Agar har daur heavy ho, tab bhi hum 1 number print karte hain. Agar koi nahi, to 0 print karte hain, khaali line kabhi nahi.

### Input ke baare me sawaal

- Kitne ghante? **1 se 2 · 10^5 tak.**
- Daur kitna lamba? **1 se `n` tak.** `k = n` allowed hai, aur tab theek 1 daur hai.
- Reading kitni badi? **0 se 10^9 tak.** Sookha ghanta 0 hai; kharab sensor bahut bade numbers bhej sakta hai.
- `T` kitna bada? **0 se 10^9 tak.** `T = 0` har daur ko heavy bana deta hai, kyunki total kabhi negative nahi hota.
- Total kitna bada ho sakta hai? **`k · 10^9 = 2 · 10^14` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. 10^9 ki 3 readings bhi 3 · 10^9 banati hain, jo `int` ki pakad (lagbhag 2.1 · 10^9) se zyada hai.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan.** Ye 0 se `n - k + 1` tak ki ginti hai.
- Kya ek doosre par chadhe daur alag gine jaate hain? **Haan.** Ghante 1 se 3 aur ghante 2 se 4 me 2 ghante common hain, par wo 2 alag daur hain.
- Kya average fraction ho sakta hai? **Haan,** aur isi liye hum use compute karne se bachenge.

Har jawab code badalta hai: 64-bit type, comparison operator, aur loop ki seemaayein.

Ab hum kaam jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `n = 7, k = 3, T = 20`, readings `12 30 18 25 5 40 16` → `4`.

**Kyun ye example?** Isme 5 daur hain, pattern dekhne ke liye kaafi, aur ek daur ka average theek 20 hai. Jo hal `>=` ki jagah `>` use karta hai, wo yahan 3 print karta hai.

**Example 2:** `n = 5, k = 2, T = 10`, readings `3 9 10 8 1` → `0`.

**Kyun ye example?** Koi daur heavy nahi, to jawab 0 hai. Ghante 2 se 3 ka average `(9 + 10) / 2 = 9.5` hai, 10 ke bahut kareeb par usse neeche. Agar tum average integer division se nikaalte aur phir strict niyam se compare karte, to wo aadha tumhe dhokha de sakta tha.

**Example 3:** `n = 3, k = 2, T = 1000000000`, readings `1000000000 1000000000 999999999` → `1`.

**Kyun ye example?** Numbers range ke top par hain. `T · k = 2000000000` `int` ki limit 2147483647 se zara neeche hai. Ghante 1 se 2 theek 2000000000 tak pahunchte hain, aur ghante 2 se 3 1 se chook jaate hain. Daur me 1 ghanta aur hota to total `int` ki limit paar kar jaate, aur hamare hidden tests theek yahi karte hain.

Example 1 par index 0 se shuru karke har daur haath se jodte hain. Code me readings indices 0 se 6 par hain, to ghante 1 se 3 ka daur indices 0 se 2 hai.

- Ghante 1 se 3: `12 + 30 + 18 = 60`. 60 ≥ 60, heavy.
- Ghante 2 se 4: `30 + 18 + 25 = 73`. Heavy.
- Ghante 3 se 5: `18 + 25 + 5 = 48`. Heavy nahi.
- Ghante 4 se 6: `25 + 5 + 40 = 70`. Heavy.
- Ghante 5 se 7: `5 + 40 + 16 = 61`. Heavy.

Chaar heavy daur. Shabdon me yahi brute force hai: har daur ke liye `k` readings jodo, compare karo, gino.

Observations:

- **"Average ≥ `T`" wahi hai jo "total ≥ `T · k`".** Dono taraf `k` se guna karo, jo positive hai, aur `≥` ki disha nahi badalti. Ab koi bhaag nahi bacha.
- **`n - k + 1` daur hain,** aur har ek check karna padega, kyunki koi bhi heavy ho sakta hai.
- **2 padosi daur `k - 1` ghante share karte hain.** Ghante 1 se 3 aur ghante 2 se 4 ghante 2 aur 3 share karte hain. Unhe phir se jodna bekaar mehnat hai.
- **Saare numbers poore hain.** Agar hum unhe poora rakhen, to comparison exact hai. Fraction tabhi aata hai jab hum bhaag dete hain.

### Brute force

Seedha tareeka har daur ko shuru se jodta hai.

```
need = T * k
count = 0
for s = 1 to n - k + 1:
    total = 0
    for j = s to s + k - 1:
        total = total + r[j]
    if total >= need: count = count + 1
print count
```

Ye saaf taur par sahi hai: har daur dekhta hai aur exact niyam use karta hai. Ye hamara `brute.py` hai, aur har chhota test check karta hai.

Kitna slow hai? Ye `n - k + 1` daur karta hai, har ek me `k` jod, to `(n - k + 1) · k` jod. `k = 1` par ye `n` hai, aur `k = n` par bhi `n`. Sabse bura beech me hai, `k = n / 2` ke paas: lagbhag `(n / 2) · (n / 2) = n^2 / 4`. `n = 2 · 10^5` ke liye ye **10^10 jod** hain. Tez C++ ek second me shayad 10^9 simple steps karta hai, to isko lagbhag 10 seconds chahiye, aur limit 1 second hai. Hamare bade tests `k` ko `n / 2` ke paas rakhte hain, to brute force wahan sach me fail hota hai.

> **Note:** `(n - k + 1) · k` jaisa cost dono siron par chhota aur beech me sabse bada hai. Agar tum bade inputs par sirf `k = 1` aur `k = n` aazmaoge, to slow hal tez dikhega. Hamesha `k = n / 2` aazmao.

### Optimal

Bekaar mehnat ye hai ki padosi daur baar baar jode jaate hain. **Sliding window** ise hata deti hai. 1 number rakho, `total`, abhi wale daur ka sum. Jab daur 1 ghanta right khisakta hai:

- right sire par 1 naya ghanta andar aata hai, to uski reading jodo;
- left sire par 1 purana ghanta bahar jaata hai, to uski reading ghatao;
- beech ke `k - 1` ghante wahin rehte hain, aur hum unhe chhoote nahi.

Har move par `k` ki jagah 2 operations.

Indices pakke karte hain, 0-based, kyunki bugs yahin hain. Jo daur index `i` par **khatam** hota hai, wo indices `i - k + 1` se `i` tak dhakta hai. Pehla poora daur `i = k - 1` par khatam hota hai. Jab `i` 1 badhta hai, reading `r[i]` andar aati hai aur reading `r[i - k]` bahar jaati hai: `r[i - k]` naye daur ke pehle index `i - k + 1` se theek 1 jagah left hai. Aakhri daur `i = n - 1` par khatam hota hai. To:

```
total = r[0] + r[1] + ... + r[k - 1]          // the first spell
count = (total >= need) ? 1 : 0
for i = k to n - 1:
    total = total + r[i] - r[i - k]           // r[i] comes in, r[i - k] leaves
    if total >= need: count = count + 1
```

Loop `i = k, k + 1, ..., n - 1` ke liye chalta hai, yaani `n - k` moves. Pehle daur ke saath ye `n - k + 1` daur hain. Ginti formula se milti hai, to koi daur chhoota nahi aur koi do baar nahi gina gaya.

Example 1 ko `need = 60` ke saath chalte hain:

- Pehla daur, indices 0 se 2: `12 + 30 + 18 = 60`. 60 ≥ 60, to count = 1.
- `i = 3`: andar `r[3] = 25`, bahar `r[0] = 12`. Total `60 + 25 - 12 = 73`. Heavy, count = 2.
- `i = 4`: andar `5`, bahar `r[1] = 30`. Total `73 + 5 - 30 = 48`. Heavy nahi.
- `i = 5`: andar `40`, bahar `r[2] = 18`. Total `48 + 40 - 18 = 70`. Heavy, count = 3.
- `i = 6`: andar `16`, bahar `r[3] = 25`. Total `70 + 16 - 25 = 61`. Heavy, count = 4.

Hum 4 print karte hain. Total 60, 73, 48, 70, 61 wahi hain jo haath se aaye, jo sliding niyam aur indices dono ko check karta hai.

**Ye sahi kyun hai?** Loop se pehle `total` indices 0 se `k - 1` ka sum hai. Maan lo ki `i` wale step se pehle `total` indices `i - k` se `i - 1` ka sum hai. `r[i]` jodna aur `r[i - k]` ghatana use indices `i - k + 1` se `i` ka sum bana deta hai, yaani `i` par khatam hone wala daur. To har step par `total` sahi sum hai, aur har daur `need` se theek ek baar compare hota hai. Kyunki `total ≥ T · k` wahi test hai jo `total / k ≥ T`, har daur theek tab gina jaata hai jab wo heavy ho.

Ab lalchaane wale galat mod.

Pehla hai average nikaalna. Bahut log `avg = total / k` likhte hain aur `avg >= T` compare karte hain. C++ aur Java me 2 integers ka `total / k` **integer division** hai, jo fraction gira deta hai. Yahan ye sanyog se safe hai: `T` poora number hai, aur poore `T` ke liye "`total / k` ka floor kam se kam `T` hai" bilkul wahi hai jo "`total ≥ T · k`". Par ye kismat se safe hai, design se nahi. Niyam ko "average `T` se **zyada**" kar do, aur floor use tod deta hai: `total = 19`, `k = 2` aur `T = 9` ke saath asli average 9.5 9 se zyada hai, par `19 / 2 = 9` nahi. Floating point bhi ilaaj nahi: `double` ye totals exact rakh sakta hai, par jaise hi threshold fraction ho ya numbers bade hon, rounding jawab tay karne lagti hai. **Seekh: poore numbers ke saath `total >= T * k` compare karo.** Ye exact hai, tez hai, aur kismat par nahi tikta.

Doosra galat mod `>=` ki jagah `>` hai. Ye bekhatra lagta hai, kyunki "heavy" "zyada" jaisa sunai deta hai. **Par ye galat jawab deta hai!** Example 1 me pehle daur ka average theek 20 hai. `>` ke saath wo nahi gina jaata, aur program 3 print karta hai. Statement "kam se kam" kehta hai, aur wo `>=` hai.

Teesra galat mod type hai. Java me `int total` aur `int need = t * k` samples par theek dikhte hain. Par 10^9 ki 3 readings 3 · 10^9 banati hain, aur `int` 2147483647 par ruk jaata hai. Java crash nahi hota: number **ghoom kar** negative value ban jaata hai, -1294967296. Ab `T = 700000000` aur `k = 3` lo. Asli total 3000000000 `need = 2100000000` se bahut upar hai, par ghooma hua total -1294967296 usse neeche hai, aur daur nahi gina jaata. Hamare tests me theek ye case hai. `total` ke liye `long` use karo aur `need` ko `t * k` se nikaalo jahan `t` pehle se `long` ho, taaki guna 64 bits me ho.

Chautha galat mod loop ki seema hai. Slide likhne ka ek aam tareeka hai "abhi wala daur check karo, phir khisko". Agar loop `for (s = 0; s < n - k; s++)` hai, to wo `0, 1, ..., n - k - 1` par shuru hone wale daur check karta hai, sirf `n - k`. `n - k` par shuru hone wala daur, jo aakhri ghante par khatam hota hai, kabhi check nahi hota. `k = n` ke saath loop chalta hi nahi aur 0 print karta hai, tab bhi jab akela daur heavy ho. `k = n` par apne loop ke check kiye daur gino: wo theek 1 hone chahiye.

> **Note:** `n` items par length `k` ki window ke liye pehli window index `k - 1` par khatam hoti hai, aakhri `n - 1` par, aur `n - k + 1` windows hain. Loop likhne se pehle ye 3 baatein zor se bolo.

**C++: `long long` me chalta total.**

```cpp
long long need = t * k;
long long total = 0;
for (int i = 0; i < k; i++) total += r[i];
int heavy = (total >= need) ? 1 : 0;
for (int i = k; i < n; i++) {
    total += r[i] - r[i - k];
    if (total >= need) heavy++;
}
cout << heavy << "\n";
```

Yahan `t` `long long` ki tarah padha gaya hai, to `t * k` 64 bits me hota hai. Agar `t` `int` hota, to `t * k` pehle 32 bits me hota aur phir `long long` me rakha jaata, jo bahut der hai.

**Java: wahi `long` ke saath.**

```java
long need = t * k;
long total = 0;
for (int i = 0; i < k; i++) total += r[i];
int heavy = (total >= need) ? 1 : 0;
for (int i = k; i < n; i++) {
    total += r[i] - r[i - k];
    if (total >= need) heavy++;
}
System.out.println(heavy);
```

`t` ko `in.nextLong()` se padho aur readings `long[]` me rakho. Ginti khud `int` me fit hoti hai, kyunki wo zyada se zyada 2 · 10^5 hai.

## Code likho

Ye blank-file problem hai: padhna, logic aur print karna tum khud likhte ho. Pehle sanity checks:

- Kya tum pehli line se `n`, `k` aur `T` padhte ho, phir theek `n` readings?
- Kya `need = T · k` 64 bits me nikla hai?
- Kya pehla daur indices 0 se `k - 1` ka sum hai, aur kya wo loop se pehle compare hota hai?
- Kya loop `i = k` se `i = n - 1` tak chalta hai, `r[i]` jodta aur `r[i - k]` ghatata hai?
- Kya comparison `>=` hai?
- Kya tum newline ke saath 1 number print karte ho, tab bhi jab wo 0 ho?

[[code-tabs]]

Saare 5 programs pehla daur banate hain, use compare karte hain, phir 1 jod aur 1 ghataav se 1 ghanta ek baar me khiskate hain. C++, Java aur C 64-bit integers use karte hain. JavaScript numbers 2^53 tak exact hain, lagbhag 9 · 10^15, to 2 · 10^14 tak ke total safe hain. Java input `BufferedReader` se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers slow honge.

## Jaancho aur seekho

Example 1 par code chalao aur window ko khiskate dekho.

[[visual:rain-spell-dry-run]]

Pehle daur ka total 60 hai aur wo ginta hai. Phir har step 1 ghanta andar laata hai aur 1 bahar bhejta hai: 73, 48, 70, 61. Sirf 48 kam padta hai, aur ginti 4 par khatam hoti hai.

**Time complexity:** O(n). Pehla daur `k` jod leta hai aur har move 2 aur operations, to lagbhag `n + (n - k)` steps. `n = 2 · 10^5` ke liye ye 4 · 10^5 se kam hai, jabki `k = n / 2` par brute force 10^10 karta hai.

**Space complexity:** Readings rakhne ke liye O(n). Window khud sirf 1 number hai, `total`.

Dilchasp observations:

- **Bhaag ki jagah guna karo.** `total ≥ T · k` exact hai; average ek fraction hai.
- **Window 1 andar aur 1 bahar se khisakti hai.** Beech ka sab wahin rehta hai.
- **Brute force `k = n / 2` par sabse slow hai,** to tests wahin dabaav daalte hain.
- **"Kam se kam" `>=` hai.** Tie wala case jaan boojh kar samples me hai.
- **`k = n` seema ka test hai.** Agar wahan tumhara loop theek 1 daur check nahi karta, to wo galat hai.

Humne kaise test kiya:

- Brute force ne, har daur jodkar, har chhota test check kiya.
- Wo tests jahan har daur theek `T · k` par hai, `>` ko pakadte hain.
- Wo tests jahan sirf aakhri daur heavy hai, aur `k = n` wale tests, 1 pehle rukne wale loop ko pakadte hain.
- 10^9 ke paas readings aur 2^31 se zara neeche `T · k` wale tests `int` total ko pakadte hain.
- `n = 2 · 10^5` aur lagbhag `n / 2` wale `k` ke tests brute force se lagbhag 10^10 jod karwaate hain.
- `T = 0` aur har average se upar `T` wale tests 2 extreme ginti check karte hain, sab aur 0.

Aam galtiyan:

- `>=` ki jagah `>` use karna.
- `total` ya `T · k` ko `int` me rakhna.
- `t` ko `int` rakhkar `t * k` nikaalna, chahe result `long long` me rakha jaaye.
- Sirf `n - k` daur check karna.
- Bahar jaane wali reading ghatana bhool jaana, to total badhta hi rehta hai.
- Har daur ko shuru se phir jodna.

Is chapter ke related problems: `window-sums-printout` ginne ki jagah har window ka total print karta hai, `vowel-rich-window` ek string par vowels ki ginti khiskata hai, aur `calm-k-minutes-trick` wahi window ek twist ke saath use karta hai. Prefix sums chapter se, `average-target-check` alag lengths ki kai ranges ke liye yahi average wala sawaal poochhta hai.

Interview follow-ups:

- **Agar `T` 12.5 jaisa decimal ho to?** Use dasve hisse me padho, 125, aur `10 · total ≥ 125 · k` compare karo. Phir bhi poore numbers, phir bhi exact.
- **Agar `k` har query me badle to?** Prefix sums ek baar banao; tab koi bhi window total O(1) me `pre[r] - pre[l - 1]` hai, to har `k` O(n) leta hai.
- **Agar kam se kam `T` average wala sabse lamba daur (koi bhi length) chahiye to?** Har reading se `T` ghatao; tab daur accha hai jab uska total kam se kam 0 ho. Ye prefix-sum aur monotonic-stack ka sawaal hai, jo course me aage aata hai.
- **Agar readings live aayen, har ghante 1, aur har ghante ke baad batana ho ki latest daur heavy hai ya nahi?** Aakhri `k` readings ek queue me rakho aur chalta total; har naya ghanta O(1) hai.
- **Agar readings negative ho sakti hon to?** Kuch nahi badalta. `k` ab bhi positive hai, to usse guna karne par `≥` ki disha wahi rehti hai.

**Revision card:** need = `T · k` 64 bits me; pehla total indices 0 se `k - 1` par; `i = k` se `n - 1` tak `total += r[i] - r[i - k]` se slide; `total >= need` par gino; `n - k + 1` daur; O(n).

**Jab niyam average ki baat kare, bhaag ki jagah guna karo: poore numbers exact compare hote hain, aur sliding total har window 2 steps me deta hai.**
