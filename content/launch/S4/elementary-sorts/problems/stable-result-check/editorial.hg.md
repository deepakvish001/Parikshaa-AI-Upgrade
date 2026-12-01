## Samasya

**`n` records input order me aate hain, record `r` ke saath ek code `c[r]` aur ek naam. Ek claimed sorted order `p[1..n]` record numbers ki list hai. `YES` print karo agar order code se sorted (non-decreasing) aur stable (barabar codes apna input order rakhte hain) hai. Warna `NO NOT_SORTED` print karo agar koi code agle se bada hai, warna `NO NOT_STABLE`. Agar dono rules fail hon, to `NOT_SORTED` jeet-ta hai.**

```
Input:
6
3 asha
1 bilal
3 chetan
2 divya
1 esha
3 farhan
2 5 4 3 1 6

Output:
NO NOT_STABLE
```

Sandeep ke order me codes likho: records 2, 5, 4, 3, 1, 6 ke codes 1, 1, 2, 3, 3, 3 hain. Ye row kabhi neeche nahi jaati, to order sorted hai. Code-1 wale tiffins records 2 aur 5 hain, aur 2, 5 se pehle ikattha hua tha, to wo group theek hai. Code-3 wale tiffins records 3, 1, 6 ke roop me aate hain. Record 1, record 3 se pehle ikattha hua tha, par ab uske baad khada hai. Order sorted hai, par stable nahi.

Ye wahi check hai jo tum apne bubble, insertion ya selection sort par chalaoge ye dekhne ke liye ki wo stable hai ya nahi. Lesson ne bataya ki kaunse stable hain; ye task tumse asli output par use saabit karwata hai.

## Samasya samjho

Seedhe code par mat koodo. Yahan 2 rules aur 1 priority hai, aur har ek galat padha ja sakta hai.

Statement ko tod kar dekho:

- **Records ka ek fixed input order hai.** Record 1 pehle aaya, record `n` aakhir me. Wo order khud record number hai. Hume alag "time" field ki zaroorat nahi: chhota record number matlab pehle ikattha hua.
- **`p` claimed sorted order hai.** `p[1]` wo record hai jo pehle khada hai. To place `x` ka code `c[p[x]]` hai, `p` ke through ek lookup.
- **Rule 1, sorted:** us order me codes non-decreasing hone chahiye: `c[p[1]] ≤ c[p[2]] ≤ ... ≤ c[p[n]]`. Barabar padosi allowed hain.
- **Rule 2, stable:** **same** code wale records me record numbers left se right badhne chahiye. Alag codes wale records ko ek doosre ke input order se koi matlab nahi.
- **Naam bas naam hain.** Wo kisi rule ka hissa nahi. 2 tiffins ka naam same bhi ho sakta hai.
- **Priority:** agar rule 1 fail hota hai, to jawab `NO NOT_SORTED` hai, rule 2 kuch bhi kahe. Sirf sorted order ko unstable kaha ja sakta hai.

Hal ka dhaancha:

```
records, p -> codes in p's order -> any code drop? NOT_SORTED -> else any equal pair out of input order? NOT_STABLE -> else YES
```

> **Note:** Stability sirf us order ke liye define hai jo pehle se sorted ho. "Kya ye order stable hai?" ek doosra sawaal hai jo tum "kya ye sorted hai?" ke baad poochhte ho. Isiliye statement `NOT_SORTED` ko jitaata hai: jab order sorted hi nahi, to stability batane wali problem nahi hai.

### Input ke sawaal

- Kitne records? **1 se 2 · 10^4.** `n = 1` par koi pair nahi aur jawab `YES` hai.
- Code kitna bada? **1 se 10^9.** Ye `int` me aata hai; hum codes sirf compare karte hain.
- Kya codes dohra sakte hain? **Haan, aksar.** Bina repeats ke stability kabhi fail nahi ho sakti.
- Kya naam dohra sakte hain? **Haan.** Ek aur ishaara ki naam se records ko alag nahi pehchaana ja sakta.
- Kya `p` hamesha permutation hai? **Haan.** Har record theek ek baar aata hai, to missing ya dohraaye record numbers check karne ki zaroorat nahi.

### Output ke sawaal

- Kitne jawab possible hain? **3:** `YES`, `NO NOT_SORTED`, `NO NOT_STABLE`.
- Kya 2 outputs sahi ho sakte hain? **Nahi.** Dono rules fail hon to priority ka rule 1 wajah chunta hai.
- `n = 1` par kya print hota hai? **`YES`.**

Ye sawaal chhote hain, par inme se 2 code badalte hain: priority checks ka order tay karti hai, aur "naam keys nahi hain" tay karta hai ki rule 2 me hum kya compare karte hain.

## Hal tak pahuncho

Chalo 3 examples haath se karte hain. Har ek me pehle record numbers ke neeche codes likho, phir rule 1 check karo, phir rule 2.

**Example 1:** upar wala sample → `NO NOT_STABLE`.

```
place:   1 2 3 4 5 6
record:  2 5 4 3 1 6
code:    1 1 2 3 3 3
```

**Kyun ye example?** Ye sorted hai, to rule 1 pass hota hai, aur galti barabar codes ke ek group ke andar hai. Isme barabar codes ke 2 groups hain, ek theek aur ek toota hua, to jo check sirf ek group dekhta hai wo ise miss kar sakta hai.

**Example 2:** records 1 se 4 ke codes `7 7 2 7` naam sita, ravi, mohan, anil ke saath, aur order `3 1 2 4` → `YES`.

```
place:   1 2 3 4
record:  3 1 2 4
code:    2 7 7 7
name:    mohan sita ravi anil
```

**Kyun ye example?** Ye sahi hai, par code-7 group ke naam, sita, ravi, anil, alphabetical order me nahi hain. Jo program sochta hai ki "stable" matlab "naam sorted", wo yahan `NOT_STABLE` kehta hai. Record numbers 1, 2, 4 badhte hain, to group ne apna input order rakha.

**Example 3:** codes `4 4 9 6 9` aur order `2 1 3 5 4` → `NO NOT_SORTED`.

```
place:   1 2 3 4 5
record:  2 1 3 5 4
code:    4 4 9 9 6
```

**Kyun ye example?** Dono rules fail hote hain. Places 1 aur 2 par barabar codes ke records 2, 1 hain, input order se bahar. Places 4 aur 5 par code 9 se 6 par neeche jaata hai. Left se stability ki galti pehle aati hai, sort ki galti baad me, aur jawab phir bhi `NOT_SORTED` hona chahiye.

Chalo Example 1 ko place 1 se haath se chalate hain, jaise program karega.

Rule 1, sorted, padosi dar padosi:

- places 1, 2: codes 1, 1. Theek (barabar allowed hai).
- places 2, 3: codes 1, 2. Theek.
- places 3, 4: codes 2, 3. Theek.
- places 4, 5: codes 3, 3. Theek.
- places 5, 6: codes 3, 3. Theek.

Koi giravat nahi, to order sorted hai. Ab rule 2, sirf barabar codes wale padosiyon ke liye:

- places 1, 2: code 1, records 2 aur 5. 2 < 5, theek.
- places 4, 5: code 3, records 3 aur 1. 3 > 1. Record 1 pehle ikattha hua par baad me khada hai. Stable nahi.

Hum ruk jaate hain: jawab `NO NOT_STABLE` hai.

Haath ke runs se baatein:

- **Rule 1 ko hamesha sirf padosi chahiye.** Agar har padosi pair order me hai, to `a ≤ b ≤ c` ko jodte jodte poori row order me hai.
- **Sorted row me barabar codes saath khade hote hain.** Agar code 3 wale 2 records ke beech code-5 ka record hota, to row 3, 5, 3 jaati, jo ek giravat hai. To sorted row me barabar codes ka har group padosiyon ka 1 block hai.
- **To rule 2 ko bhi sirf padosi chahiye,** par sirf rule 1 pass hone ke baad. 1 block ke andar, agar har padosi pair ke record numbers badhte hain, to poore block ke badhte hain.

Aakhri baat ko ek aisi row par test karo jo sorted nahi: records 3, 2, 1 codes 5, 2, 5 ke saath. Code-5 wale 2 records, 3 aur 1, input order se bahar hain, par wo padosi nahi, to ties ka padosi check kuch bhi nahi dekhta. Yahan isse nuksaan nahi, kyunki rule 1 is row ko pehle hi `NOT_SORTED` bata deta hai. Par ye dikhata hai ki stability ke padosi check par tabhi bharosa ho sakta hai jab sorted check pass ho chuka ho: trick is par tiki hai ki barabar codes saath khade hon, aur sirf sorted row iska vaada karti hai.

### Brute force

Stability ki definition **har** barabar records ke pair ki baat karti hai, sirf padosiyon ki nahi. To sabse seedha program places `x < y` ka har pair check karta hai:

```
notSorted = false, notStable = false
for x = 1 to n:
    for y = x + 1 to n:
        if c[p[x]] > c[p[y]]: notSorted = true
        else if c[p[x]] == c[p[y]] and p[x] > p[y]: notStable = true
if notSorted: print "NO NOT_SORTED"
else if notStable: print "NO NOT_STABLE"
else: print "YES"
```

Ye definitions se seedha sahi hai: sorted matlab koi pair nahi jisme bada code pehle ho; stable matlab barabar codes ka koi pair nahi jisme baad wala record pehle ho. Priority aakhir me lagti hai, saare pairs dekhne ke baad, to ise galtiyon ke aane ke order se bewakoof nahi banaya ja sakta.

Keemat `n (n - 1) / 2` pairs hai: `n = 2 · 10^4` ke liye lagbhag 2 · 10^8 pair checks. C++ me ye shayad ek second me pass ho jaaye; Python me minutes lagenge. Aur ye bahut saare aise pairs check karta hai jinki upar ki baaton ke hisaab se hume kabhi zaroorat nahi.

Ab lalchaane wala galat mod. "Padosi kaafi hain, to padosi pairs par 1 pass dono rules ek saath check kar sakta hai aur pehli galti par ruk sakta hai." Ye tez hai aur saaf dikhta hai:

```
for x = 1 to n - 1:
    if c[p[x]] > c[p[x + 1]]: print "NO NOT_SORTED", stop
    if c[p[x]] == c[p[x + 1]] and p[x] > p[x + 1]: print "NO NOT_STABLE", stop
print "YES"
```

**Par ye galat jawab deta hai!** Example 3 par ise places 1 aur 2 ka barabar pair `2, 1` pehle milta hai aur ye `NO NOT_STABLE` print karta hai. Ye places 4 aur 5 par 9 se 6 wali giravat tak kabhi nahi pahunchta, jo sahi jawab `NOT_SORTED` banati hai. Seekh: jab 2 galtiyon me priority ho, to unhe **dhoondhna** aur unme se **chunna** alag kadam hain. Ya to oonchi priority wala check poori list par pehle khatam karo, ya dono flags yaad rakho aur aakhir me faisla karo.

Doosra galat mod is baare me hai ki stability ka matlab kya hai. "Stable matlab barabar wale acche order me hain, to unhe naam se sort karo." Nahi: stable matlab **input jaisa hi order**, jo record number hai. Example 2 naam sita, ravi, anil ke non-alphabetical order ke saath sahi hai.

> **Note:** Stable sort key ke alawa kisi field ke baare me koi vaada nahi karta. Wo sirf ye vaada karta hai ki barabar keys wale records ko dobara order nahi karega. Tie-break hai "pehle kaun aaya", kabhi doosri field nahi, jab tak task na kahe.

### Optimal

In 2 baaton ko jodo aur check padosi pairs par 2 chhote passes ban jaata hai.

**Pass 1 (sorted):** `x = 1 .. n - 1` ke liye, agar `c[p[x]] > c[p[x + 1]]`, to jawab `NO NOT_SORTED` hai aur kaam khatam. Stability ke baare me kuch batane se pehle ye pass end tak chalna chahiye.

**Pass 2 (stable),** sirf agar pass 1 ko kuch na mila: ab barabar codes blocks me khade hain. `x = 1 .. n - 1` ke liye, agar `c[p[x]] == c[p[x + 1]]` aur `p[x] > p[x + 1]`, to jawab `NO NOT_STABLE` hai.

Agar dono passes saaf hain, to jawab `YES` hai.

Ye sahi kyun hai? Pass 1 padosiyon ke liye theek rule 1 hai, aur jodne se padosi kaafi hain. Agar pass 1 pass hota hai, to barabar codes ka har block lagaatar hai, to 2 barabar records ya to padosi hain ya unke beech sirf barabar records hain; block ke andar badhte padosi matlab badhta block. To pass 2 tabhi galti paata hai jab barabar records ka koi pair input order se bahar ho, jo rule 2 hai.

```cpp
string answer = "YES";
for (int x = 1; x < n; x++) {
    if (key[p[x]] > key[p[x + 1]]) {
        answer = "NO NOT_SORTED";
        break;
    }
}
if (answer == "YES") {
    for (int x = 1; x < n; x++) {
        if (key[p[x]] == key[p[x + 1]] && p[x] > p[x + 1]) {
            answer = "NO NOT_STABLE";
            break;
        }
    }
}
cout << answer << "\n";
```

```java
String answer = "YES";
for (int x = 1; x < n; x++) {
    if (key[p[x]] > key[p[x + 1]]) {
        answer = "NO NOT_SORTED";
        break;
    }
}
if (answer.equals("YES")) {
    for (int x = 1; x < n; x++) {
        if (key[p[x]] == key[p[x + 1]] && p[x] > p[x + 1]) {
            answer = "NO NOT_STABLE";
            break;
        }
    }
}
System.out.println(answer);
```

Dono programs `key[1..n]` record number se rakhte hain aur `p[1..n]` jaisa padha. Place `x` ka code `key[p[x]]` hai. Naam padhe jaate hain aur phenk diye jaate hain; Java har naam `in.next()` se padhta hai, C++ ek dummy string me.

Ek doosra sahi tareeka bhi hai, jaanne laayak kyunki ye library ko dobara use karta hai. Khud ek sahi jawab banao: record numbers `1..n` ko code se **stable** sort karo (C++ me `stable_sort`, Java me `Integer[]` par `Arrays.sort` ya list sort, Python me `sorted`). Agar nateeja `p` ke barabar hai, to `YES` print karo. Agar nahi, to sirf codes compare karo: agar `p` ke order ke codes sahi order ke codes ke barabar hain, to `p` sorted hai par kuch barabar records ka order badla gaya, to `NOT_STABLE`; warna `NOT_SORTED`. Ye O(n log n) hai aur thoda bhaari, par ye accha saboot hai ki theek 1 stable sorted order hota hai.

> **Note:** C++ me `sort` stable nahi hai. Agar library wala tareeka use karo, to wo `stable_sort` hona chahiye, ya pair (code, record number) se sort karo. Barabar codes par `sort` chupchaap unka order badal sakta hai, aur tumhara "sahi" order khud galat hoga.

## Code likho

Submit karne se pehle sanity checks:

- Kya place `x` ka code `key[p[x]]` ke roop me, `p` ke through, padha gaya hai, `key[x]` nahi?
- Kya pass 1 `>` (giravat) use karta hai, taaki barabar padosi pass hon?
- Kya koi bhi `NOT_STABLE` print hone se pehle pass 1 poori list par khatam hota hai?
- Kya pass 2 record numbers `p[x]` aur `p[x + 1]` compare karta hai, naam nahi?
- Kya pass 2 sirf barabar codes wale padosi dekhta hai?
- Kya `n = 1` sambhala gaya? Dono loops 0 baar chalte hain aur `YES` print hota hai.
- Kya output theek `YES`, `NO NOT_SORTED` ya `NO NOT_STABLE` hai, 1 space ke saath?

[[code-tabs]]

Saare 5 programs codes ko record number se rakhte hain aur 2 passes order me chalate hain. Python claimed order me codes ki list `ks` ek baar banata hai, to dono passes seedhe `ks[x - 1]` aur `ks[x]` padhte hain. C aur JavaScript pass 2 ki 2 conditions ko `&&` se jodte hain. Input chhota hai (zyada se zyada lagbhag 4 · 10^5 bytes), to saada `scanf`, `cin`, `In` reader ya stdin ka poora read sab kaafi tez hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur 2 passes dekhte hain: 5 saaf padosi pairs, phir 2 barabar pairs, jinme se doosra stability todta hai.

[[visual:stable-check-dry-run]]

Pass 1 saare 5 pairs bina giravat ke chalta hai. Pass 2 alag codes wale pairs chhod deta hai aur sirf places 1, 2 (records 2, 5, theek) aur places 4, 5 (records 3, 1, toota) check karta hai.

**Time complexity:** O(n). Har pass `n - 1` padosi pairs dekhta hai, to `n = 2 · 10^4` ke liye zyada se zyada lagbhag 4 · 10^4 comparisons, jabki brute force me lagbhag 2 · 10^8 pair checks.

**Space complexity:** codes aur order ke liye O(n). Naam store nahi hote.

Dilchasp baatein:

- **Bubble sort aur insertion sort 1 symbol ki wajah se stable hain.** Bubble sort padosiyon ko tabhi swap karta hai jab left wala strictly bada ho, aur insertion sort sirf strictly bade items ko right khiskaata hai. Barabar item kabhi doosre barabar item ke paar nahi jaata. Kisi me bhi `>` ko `>=` karo aur wo stable nahi rehta, aur ye check use pakad lega.
- **Selection sort pehle minimum ke saath bhi stable nahi.** Uska swap door ka hota hai: codes `2 2 1` (records 1, 2, 3) par pass 1 places 1 aur 3 swap karta hai aur records 3, 2, 1 deta hai. Code 2 wale 2 records ab 2, 1 khade hain. Ye check `NO NOT_STABLE` print karta hai.
- **Stability se hi stages me sorting chalti hai.** Pehle naam se sort karo, phir code se stable-sort karo, aur har code ke andar records naam se sorted rehte hain. Unstable doosre sort ke saath pehla bekaar jaata hai.
- **Priorities ko poore passes chahiye.** Jab bhi 2 tarah ki galtiyon me mahatva ka order ho, to kisi bhi tarah ki pehli galti par mat ruko.

Aam galtiyan:

- Ek pass me mili pehli galti batana (Example 3 jaal dikhata hai).
- Barabar padosiyon ko unsorted maanna (pass 1 me `>=`).
- Pass 2 me record numbers ki jagah naam compare karna.
- Place `x` ka code `key[p[x]]` ki jagah `key[x]` padhna.
- Library wale tareeke me `stable_sort` ki jagah C++ `sort` use karna.

Tests jo edge cases cover karte hain: `n = 1`; har combination me 2 records; saare codes barabar, input order me aur ulte; saare codes alag aur naam ulte alphabetical order me; jab codes neeche jaate hain tab khud input order; bilkul pehle pair par giravat; sirf aakhri pair par tie ki galti; naam jo alphabetical hain jabki input order toota hai; barabar codes jo input order me hain par padosi nahi; sirf 1 se 3 alag codes wale bade orders; aur aage tie ki galti aur end ke paas giravat wale orders.

Interview ke follow-ups:

- **Agar har rule ke fail hone ki pehli jagah print karni ho to?** Pass 1 ko end tak chalao aur uski pehli giravat yaad rakho; pass 2 alag se chalao aur uski pehli galti yaad rakho; dono print karo.
- **Agar key ke 2 fields hon, code phir din?** Pass 1 me pair (code, day) compare karo aur pass 2 me "dono fields barabar" ko tie maano. Aur kuch nahi badalta.
- **Kisi sort function ko stability ke liye kaise test karoge?** Har record ko uska input index do, sort karo, phir theek yahi check chalao. Bahut kam alag keys wale random inputs unstable sorts sabse jaldi pakadte hain.
- **Kya koi sort stable ho par sorted na ho?** Is task ki bhasha me nahi: stability sorted order ki property hai. Aam taur par, stable sort sabse pehle ek sort hai.

**Pehle sorted check karo aur end tak, phir check karo ki barabar keys ne apna input order rakha; stability record number ko bachaati hai, naam ko nahi.**
