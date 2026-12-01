## Samasya

**`t` jodiyan keystroke logs `a` aur `b` ki di hain, jahan letter khud ko text ke ant me jodta hai aur `#` aakhri letter mitata hai (aur khaali text par kuch nahi karta). Har us jodi ke liye `YES` print karo jiske 2 final texts ek jaise hain, warna `NO`.**

```
Input:
4
ab#c
ad#c
##ka#m
km
xy#z
xw
pq##r
r#pr

Output:
YES
YES
NO
NO
```

Jodi 1: `ab#c` `a`, `b` type karta hai, `b` mitata hai, `c` type karta hai: text `ac` hai. `ad#c` bhi `ac` deta hai. Jodi 2: shuru ke 2 `#` khaali text par girte hain aur kuch nahi karte, to `##ka#m` `km` deta hai, `km` jaisa hi. Jodi 3: `xz` ke saamne `xw`. Jodi 4: `pq##r` `r` deta hai, jabki `r#pr` `pr` deta hai.

## Samasya samjho

Turant code par mat koodo. Keyboard ke niyam saral hain, par har ek me ek jaal chhupa hai, to chalo unhe likhte hain.

- **Letter key** text ke ant me wo letter jodti hai.
- **`#`** text ka aakhri letter mitata hai. Ye kabhi `#` nahi mitata, kyunki `#` kabhi text me hota hi nahi: ye ek key hai, result ka character nahi.
- **Khaali text par `#`** bilkul kuch nahi karta. Ye baad ke liye bachaaya nahi jaata. `##a` `a` deta hai, khaali text nahi.
- **Sawaal sirf final texts ka hai.** 2 logs bahut alag hokar bhi ek hi text de sakte hain: `ab#c` aur `ac` dono `ac` dete hain. Aur 2 logs lagbhag ek jaise dikhkar bhi alag texts de sakte hain: `xy#` `x` deta hai, `x#y` `y` deta hai.

Ye raha Sample 1 ki jodi 1, key-dar-key:

| key | a | b | # | c |
|---|---|---|---|---|
| uske baad text | `a` | `ab` | `a` | `ac` |

Aur jodi 2 ka pehla log, jo backspaces se shuru hota hai:

| key | # | # | k | a | # | m |
|---|---|---|---|---|---|---|
| uske baad text | (khaali) | (khaali) | `k` | `ka` | `k` | `km` |

> **Note:** Interview me kuch bhi likhne se pehle poochho ki khaali text par backspace kya karta hai. Kuch editors beep karke use nazarandaaz karte hain, kuch programs crash ho jaate, aur kuch puzzles kehte hain ki wo ek mitaana "jama" kar leta hai. Yahan wo nazarandaaz hota hai. Ye 1 jawab tay karta hai ki tumhara code `##a` ko kaise sambhaale, aur hidden tests sabse pehle yahi check karte hain.

Hal ka dhaancha, hal jaane se pehle:

```
read t -> for each pair: read a and b -> work out whether the final texts are equal -> print YES or NO
```

### Input ke sawaal

- Kitni jodiyan? **1 se 10^4 tak.** To code har jodi ke liye ek baar chalta hai, aur har jodi ke liye sab kuch naye sire se set hona chahiye.
- Log kitna lamba? **1 se 4.5 · 10^5 characters tak,** aur saare logs milkar zyada se zyada `9 · 10^5`. To 1 jodi bahut badi ho sakti hai, ya bahut si jodiyan chhoti.
- Kaunse characters? **Sirf `a` se `z` aur `#`.** Koi space nahi, to har log 1 word ki tarah padha ja sakta hai.
- Kya log sirf `#` ho sakta hai? **Haan.** Uska text khaali hai.
- Kya log me letters se zyada `#` ho sakte hain? **Haan.** Faltu presses kuch nahi karte.

### Output ke sawaal

- Kitni lines? **Har jodi ki 1, `t` lines.**
- Theek kaunse shabd? **`YES` ya `NO`,** capital letters me.
- Agar dono texts khaali hon? **Wo barabar hain: `YES`.** Khaali text ke saamne non-empty text `NO` hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch jodiyan dekhte hain.

**Example 1:** `ab#c` aur `ad#c` → `YES`.

**Kyun ye example?** 2 logs ek letter me alag hain (`b` ke saamne `d`), par wo letter dono me mit jaata hai. Ye dikhata hai ki hum texts ki tulna karte hain, logs ki nahi, aur ki `#` ke pehle ka letter bas gayab ho jaata hai.

**Example 2:** `##ka#m` aur `km` → `YES`.

**Kyun ye example?** Ye khaali text par 2 backspaces se shuru hota hai. Jo hal bina jaanche "pichhla letter mitata hai" wo pehli hi key par crash ho jaata hai, ya kuch aisa mita deta hai jo use nahi mitaana chahiye.

**Example 3:** `pq##r` aur `r#pr` → `NO`.

**Kyun ye example?** Pehla text `r` hai, doosra `pr`. Unke aakhri letters barabar hain, to jo hal ant se tulna karta hai use pakadna hoga ki 1 text khatam ho jaata hai jabki doosre me abhi ek letter hai.

**Example 4:** `a##` aur `b#`, phir `xy` aur `xy` → `YES`, `YES`.

**Kyun ye example?** `a##` me letters se 1 backspace zyada hai. Wo faltu press jodi 1 me kuch nahi karta, aur use jodi 2 me nahi pahunchna chahiye. Jo program pending backspaces ka counter rakhta hai aur jodiyon ke beech use reset karna bhool jaata hai, wo jodi 2 galat karta hai.

Chalo index 0 se shuru karte hain aur Example 3 ki jodi haath se type karte hain, jaise keyboard karta hai.

- `pq##r`: `p` → `p`; `q` → `pq`; `#` → `p`; `#` → (khaali); `r` → `r`. Text `r` hai.
- `r#pr`: `r` → `r`; `#` → (khaali); `p` → `p`; `r` → `pr`. Text `pr` hai.

`r` aur `pr` barabar nahi, to jawab `NO` hai.

Observations:

- **`#` sirf apne baayen ke letters par asar karta hai.** `#` ke baad jo aata hai wo use palat nahi sakta.
- **Final text wahi hai jo ek stack rakhta.** Letters push hote hain, `#` pop karta hai. Ant me text neeche se upar tak stack hai.
- **Ant se padhte hue, `#` aur baayen 1 letter chhodne ka vaada hai.** Jab hum log ulta padhte hain, to har `#` us letter se pehle milta hai jise wo mitata hai. To hum baaki mitaane gin sakte hain aur utne letters chhod sakte hain.
- **Letter bachta hai agar, ant se padhte hue, use pahunchte waqt koi `#` intezaar me nahi.**
- **Texts ki tulna ant se utni hi achhi hai jitni shuru se.** 2 strings tabhi barabar hain jab unke aakhri letters barabar hon, aakhri se pehle wale barabar hon, aur aise hi, aur unki lambai ek ho.

**Aage se kyun na chalein?** Chapter ki pehli aadat baayen se daayen chalti 2 ungliyan hain. Ise `ab#c` aur `ac` par aazmao. Index 1 par `a` me `b` hai aur doosre log me `c`. Kya ye alag hain? Abhi nahi keh sakte: index 2 ka `#` `b` mitane wala hai, par humne use padha nahi. Aage se, letter ki kismat uske **baad** aane wali keys par tiki hai, to har tulna ko rukna padega. Peechhe se, letter ki kismat sirf un keys par tiki hai jo hum **pehle hi** padh chuke. Isiliye yahan disha maayne rakhti hai.

**Pehle ek galat raasta.** "Har `#` apne pehle ka letter mitata hai, to bas `s[i - 1]` hata do." `##ka#m` me sabse pehli key index 0 par `#` hai, aur `s[i - 1]` hai `s[-1]`. Python me khaali list par `list.pop()` error deta hai, aur program crash hota hai. C++ me khaali string par `s[-1]` ya `pop_back()` undefined behaviour hai: ye crash ho sakta hai, ya aisi memory mita sakta hai jo tumhari nahi. **Lekin ye galat jawab hai!** Ya koi jawab hi nahi. **Seekh: har "pichhli cheez hatao" ko "koi pichhli cheez nahi" ke liye pehredaar chahiye. Line likhne se pehle poochho ki khaali kinaare par kya hota hai.**

**Doosra galat raasta.** "Texts barabar hain agar unki lambai ek hai." Final lambai ginna aasan hai: letter par `+1`, `#` par `-1` jab lambai 0 se upar ho. Par `abc` aur `abd` dono ki lambai 3 hai. **Lekin ye galat jawab hai!** Letters maayne rakhte hain, sirf ginti nahi. **Seekh: ek jhatpat saar (lambai, jod, ginti) saabit kar sakta hai ki 2 cheezein alag hain, par kabhi saabit nahi kar sakta ki wo ek hain.**

### Brute force

Pehla idea jo zyaadatar log likhte hain: log ko hi badlo. Use baayen se chalo; har `#` par use uske pehle ke letter ke saath erase karo (ya shuru me sirf `#`), aur usi jagah se aage badho.

```
i = 0
while i < length of s:
    if s[i] == '#':
        if i > 0: erase s[i - 1] and s[i], and i = i - 1
        else:     erase s[0]
    else:
        i = i + 1
```

Ye sahi hai: har erase theek wahi karta hai jo keyboard karta hai, aur ant me jo bachta hai wo final text hai. Phir 2 results ki tulna karo.

Kitna dheema hai? String ke beech se erase karna muft nahi. String memory ka 1 block hai, to har erase uske baad ke saare characters ko 1 ya 2 jagah baayen khiskaata hai. `4.5 · 10^5` backspaces ka log `4.5 · 10^5` baar shuru se erase karta hai, aur har baar jo bacha hai sab khiskaata hai: 1 log ke liye lagbhag `(4.5 · 10^5)^2 / 2 ≈ 10^11` byte moves. Memory copy tez hai, par itni nahi: hamara C++ version aise 2 logs par lagbhag 5 second leta hai, 1 second ki limit ke saamne. Java me `StringBuilder.deleteCharAt` aise hi khiskaata hai, aur Python me `s = s[:i - 1] + s[i + 1:]` har baar poori nayi string banata hai, jo aur bhi dheema hai.

Barbaadi kahan hai? Har erase aise characters khiskaata hai jinka koi lena-dena nahi. Mita hua letter `#` ke theek bagal me hai; baaki 4 · 10^5 characters sirf isliye khiskte hain kyunki string ko 1 tukde me rehna hai.

### Better

Log mat badlo: text nayi jagah banao, jaise keyboard banata hai. Stack use karo (C++ me `push_back` aur `pop_back` ke saath ek `string`; Java me `append` aur `setLength(length - 1)` ke saath ek `StringBuilder`; Python me list).

```
text = empty
for each key c in s:
    if c == '#':
        if text is not empty: remove the last letter of text
    else:
        add c at the end of text
```

**Ant par** jodna aur hatana O(1) hai, kyunki kuch khiskaana nahi padta. To ek log type karna O(lambai) hai, aur dono logs milkar O(|a| + |b|). Phir 2 texts ki tulna karo. Ye sahi, tez, aur achha hal hai. Ye 2 texts ke liye O(n) extra memory leta hai.

Ise Example 3 par chalao: `pq##r` banata hai `p`, `pq`, `p`, (khaali), `r`; `r#pr` banata hai `r`, (khaali), `p`, `pr`. Tulna: `r` ke saamne `pr`, `NO`.

Kya texts banaaye bina tulna kar sakte hain? Ye two pointers chapter hai, to chalo koshish karte hain.

### Optimal

Dono logs **peechhe se** padho, `a` par ungli `i` aur `b` par ungli `j` ke saath.

**1 log ka aakhri bacha letter dhoondhna.** `skip = 0` se shuru karo, yaani kitne backspaces mile par abhi use nahi hue. Baayen chalo:

- `#` par: `skip = skip + 1`. Aur baayen ka koi letter isse mitega.
- `skip > 0` wale letter par: ye letter un backspaces me se ek se mitta hai. `skip = skip - 1`, aur chalte raho.
- `skip = 0` wale letter par: ise koi nahi mitata. **Ye bachta hai.** Yahin ruko.
- Agar ungli baayen sire se gir jaaye (`i = -1`): log me aur koi bacha letter nahi. Jo bhi `skip` bacha hai wo khaali text par dabaaye backspaces ka hai, aur wo kuch nahi karte, theek jaisa niyam kehta hai. To `##a` yahan koi pareshani nahi deta.

**Tulna.** `a` ka aakhri bacha letter (`i` par) aur `b` ka (`j` par) dhoondho.

- Agar dono logs khatam ho gaye (`i = -1` aur `j = -1`), to har letter mila: `YES`.
- Agar sirf 1 khatam hua, to texts ki lambai alag hai: `NO`.
- Agar 2 letters alag hain: `NO`.
- Warna wo milte hain. Dono ungliyan 1 baayen khiskao, aur har ek ka agla bacha letter **naye** skip counters ke saath dhoondho.

Naye kyun? Bache letter se pehle gine gaye backspaces saare uske daayen ke letters par khatam ho chuke (warna wo letter bachta nahi: `skip > 0` ke waqt mit jaata). Jab hum bache letter par rukte hain, to `skip` waise bhi 0 hai. To reset karna logic ka badlaav nahi; ye ek pehredaar hai jo counter ka daayra saaf karta hai, aur Example 4 ke bug se bachaata hai.

**Skip ka niyam keyboard jaisa kyun hai?** Keyboard par `#` us pal text ka aakhri letter mitata hai, jo uske baayen ka sabse paas ka abhi zinda letter hai. Peechhe se padhte hue, `skip` un padhe gaye backspaces ki ginti hai jinhe abhi apna letter nahi mila. Jab `skip > 0` ke waqt hum letter par pahunchte hain, to sabse haal ka intezaar karta `#` (uske daayen sabse paas wala) use le leta hai, theek keyboard ki tarah. Kaunsa intezaar karta `#` kaunsa letter leta hai, isse ye nahi badalta ki kaunse letters mitte hain, to hume sirf ginti chahiye, list nahi. Aur jo intezaar karta `#` kabhi letter nahi paata wo khaali text par dabaaya gaya tha, jo niyam ke hisaab se kuch nahi karta.

Chalo Sample 1 ki jodi 1, `a = ab#c`, `b = ad#c`, 0-based indexes ke saath chalaate hain:

- `i = 3`: `c`, `skip_a = 0`, bachta hai. `j = 3`: `c`, bachta hai. `c = c`: match. `i = 2`, `j = 2` par jao.
- `i = 2`: `#`, `skip_a = 1`; `i = 1`: `skip_a = 1` ke saath `b`, mita, `skip_a = 0`; `i = 0`: `a`, bachta hai. `b` ke liye bhi yahi: `#`, phir `d` mita, phir `j = 0` par `a` bachta hai. `a = a`: match. `i = -1`, `j = -1` par jao.
- Dono ek saath khatam hue: `YES`.

Aur jodi 4, `a = pq##r`, `b = r#pr`:

- `i = 4`: `r` bachta hai. `j = 3`: `r` bachta hai. Match. `i = 3`, `j = 2` par jao.
- `a`: `#` (skip 1), `#` (skip 2), `q` mita (skip 1), `p` mita (skip 0), aur `i = -1`: `a` khatam. `b`: `j = 2` par `p` hai, `skip_b = 0`, bachta hai.
- Sirf `a` khatam hua: `NO`.

**Teesra galat raasta.** Koi ulta scan likhta hai aur "kaam bachaane" ke liye `skip_a` aur `skip_b` program ke upar ek baar declare karta hai. Example 4 dekho. Jodi 1 me `a = a##` peechhe se padha jaata hai: `#` (skip 1), `#` (skip 2), `a` mita (skip 1), aur ungli `skip_a = 1` baaki rehte sire se gir jaati hai. Sahi program me wo 1 phenk diya jaata hai, kyunki wo khaali text par dabaaye backspace ka hai. Yahan wo rehta hai, aur jodi 2 me, `a = xy`, wo `y` mita deta hai. To `a` `x` ban jaata hai jabki `b` `xy` hai, aur program `NO` print karta hai. **Lekin ye galat jawab hai!** Jawab `YES` hai. **Seekh: 1 test case ka har counter, flag aur index test cases wale loop ke andar banna chahiye. Pichhle case se bachi cheez multi-test problems ke sabse aam bugs me se ek hai.**

> **Note:** Ulta scan isliye chalta hai kyunki `#` sirf apne baayen asar karta hai. Jab kisi cheez ka asar 1 disha me jaata ho, to doosri taraf se scan karne par kaaran us cheez se pehle dikhta hai jis par wo asar karta hai. Ye tarkeeb kisi bhi "undo" jaise operation ke liye yaad rakho.

**C++.**

```cpp
int i = (int)a.size() - 1, j = (int)b.size() - 1;
bool equal = true;
while (true) {
    int skipA = 0;
    while (i >= 0) {
        if (a[i] == '#') skipA++;
        else if (skipA > 0) skipA--;
        else break;
        i--;
    }
    int skipB = 0;
    while (j >= 0) {
        if (b[j] == '#') skipB++;
        else if (skipB > 0) skipB--;
        else break;
        j--;
    }
    if (i < 0 || j < 0) { equal = (i < 0 && j < 0); break; }
    if (a[i] != b[j]) { equal = false; break; }
    i--;
    j--;
}
```

Ungliyan `int` hain, `size_t` nahi. `size_t` ke saath `i >= 0` hamesha sach hai, aur 0 se `i--` ghoomkar ek bahut bada number ban jaata hai: loop kabhi khatam nahi hota, ya string ke bahut baahar padhta hai. Ye wahi C++ jaal hai jiski lesson ne `l - 1` ke liye chetavni di thi.

**Java.**

```java
int i = a.length() - 1, j = b.length() - 1;
boolean equal = true;
while (true) {
    int skipA = 0;
    while (i >= 0) {
        if (a.charAt(i) == '#') skipA++;
        else if (skipA > 0) skipA--;
        else break;
        i--;
    }
    int skipB = 0;
    while (j >= 0) {
        if (b.charAt(j) == '#') skipB++;
        else if (skipB > 0) skipB--;
        else break;
        j--;
    }
    if (i < 0 || j < 0) { equal = (i < 0 && j < 0); break; }
    if (a.charAt(i) != b.charAt(j)) { equal = false; break; }
    i--;
    j--;
}
```

`charAt` 1 character O(1) me padhta hai, aur kuch banta nahi, to poori jodi logs ke alaava O(1) extra memory leti hai.

**Ye O(n) kyun hai?** Har ungli sirf baayen chalti hai, 1 kadam ek baar me, aur kabhi wapas nahi aati. Poori jodi me `i` zyada se zyada `|a| + 1` kadam leta hai aur `j` zyada se zyada `|b| + 1`, chahe andar ke loops unhe kaise bhi baantein. To 1 jodi O(|a| + |b|) hai, aur saari jodiyan milkar O(kul lambai).

**Complexity ke dabbe.** Brute force khiskaane ki wajah se O(n^2) hai. Stack ise O(n) space ke saath O(n) time banata hai. 2 ungliyan O(n) time rakhti hain aur extra space O(1) tak le aati hain. O(n) time se behtar nahi kar sakte: kahin bhi ek `#` jawab badal sakta hai, to har key padhni padegi.

## Code likho

Pehle sanity checks:

- Kya `i`, `j`, `skipA`, `skipB` aur `equal` sab jodiyon wale loop ke **andar** bante hain?
- Kya agla bacha letter dhoondhne par har baar skip counters 0 hote hain?
- Kya khaali text par `#` kuch nahi karta (na crash, na bachaaya mitaana)?
- Kya "sirf 1 log khatam" ka jawab `NO` hai, aur "dono khatam" ka `YES`?
- C++ me kya ungliyan signed `int` hain, taaki `i >= 0` jhootha ho sake?
- Kya jawab jama karke ant me ek baar print hote hain, kyunki 10^4 jodiyan ho sakti hain?

**Input ke size ke baare me.** `9 · 10^5` tak characters, shayad `4.5 · 10^5` ki 1 line me. C++ `ios::sync_with_stdio(false)` ke baad har log `cin >> a` se padhta hai. Java `In` class use karta hai, jiska `BufferedReader` lambi line 1 tukde me padhta hai; `Scanner` yahan dheema hoga. Python saara input ek saath `sys.stdin.buffer.read().split()` se padhta hai.

**Logs padhne ke baare me.** Har log bina space ka 1 word hai, to `cin >> a`, `in.next()` aur `split()` sab use poora padhte hain. Log khaali nahi ho sakta, to khaali line ki chinta nahi. Agar aage ka koi version khaali logs allow kare, to line-dar-line padhna padega, kyunki words se padhna khaali lines ko bina bataaye chhod deta hai.

**Stack version ke saath test karo.** Stack version chhota hai aur galat karna mushkil, jo use perfect checker banata hai. Letters `a`, `b` aur `#` ke chhote logs ki random jodiyan banao, bahut se `#` ke saath, aur 2 programs ki tulna karo. Har test me kai jodiyan rakho: Example 4 ka reset bug tabhi dikhta hai jab pehle ki jodi pending skip chhode. Hamare hidden tests theek yahi karte hain: letters se zyada backspaces wale logs, aur uske baad aur jodiyan.

[[code-tabs]]

C++, Java, Python aur JavaScript references 2 ungliyon wala version hain. C reference jagah par kiya stack version hai: ek write index `w` letter par aage aur `#` par peechhe jaata hai (kabhi 0 se neeche nahi), to final text log ke upar hi banta hai, aur phir 2 texts ki tulna `memcmp` se hoti hai. Jagah par likhna sirf aage badhta hai, to ye O(n) rehta hai, erase ke ulat.

## Jaancho aur seekho

Chalo code Sample 1 par chalaate hain. 2 ungliyon ko aakhri bache letters dhoondhte, tulna karte, aur baayen khiskte dekhte hain, saari 4 jodiyon ke liye.

[[visual:backspace-dry-run]]

Jodi 1 `c` aur `a` milaati hai aur dono ungliyan -1 par khatam hoti hain: `YES`. Jodi 2 `m` aur `k` milaati hai: `YES`. Jodi 3 `z` ke saamne `w` par rukti hai: `NO`. Jodi 4 `r` milaati hai, phir pehla log khatam hota hai jabki doosre me abhi `p` hai: `NO`.

**Time complexity:** har jodi O(|a| + |b|), to poore input ke liye O(kul lambai), zyada se zyada lagbhag `9 · 10^5` kadam. Erase wale brute force ko usi input par lagbhag `10^11` byte moves tak chahiye.

**Space complexity:** logs ke alaava O(1) extra: 2 ungliyan, 2 skip counters aur ek flag. Stack version O(n) use karta hai.

Dilchasp observations:

- **Ulta padhna "pichhla mitao" ko "agla chhodo" me badal deta hai.** Yahi stack ki zaroorat hataata hai.
- **Counter stack ki jagah le leta hai** jab stack se sirf "kitne intezaar me hain" chahiye, "kaun se" nahi.
- **Bache skips 1 log ke andar bekhatar hain aur logs ke paar nuksaandeh.** Baayen sire par wo khaali text par dabaaye backspaces hain.
- **Jawab jaldi aa sakta hai.** 2 ungliyon wala version bache letters ki pehli alag jodi par ruk jaata hai, jabki stack version hamesha dono logs ant tak type karta hai. Jo logs apne ant ke paas alag hain unpar ungliyan sirf kuch keys padhti hain.
- **Peechhe se barabar matlab barabar.** 2 sequences tabhi ek hain jab wo ant se element-dar-element milein aur saath khatam hon.
- **Array ke beech erase karna har baar O(n) hai.** Bahut se quadratic hal 1 maasoom dikhne wale `erase` ya `remove` call me chhupe hote hain.

Humne kaise test kiya:

- Stack version (Python) ne har chhota test check kiya.
- `#` se shuru hone wale logs, aur letters se zyada `#` wale logs, bina pehredaar wala pop pakadte hain.
- 1 test me kai jodiyan, jahan pehle ka log pending backspaces chhodta hai, reset na hone wale skip counters pakadti hain.
- Jin jodiyon ke texts ki lambai ek hai par 1 letter alag hai wo sirf lambai ki tulna pakadti hain.
- Jin jodiyon me 1 text doosre ka suffix hai (`r` aur `pr`) wo "sirf 1 khatam hua" case check karti hain.
- `4.5 · 10^5` backspaces ke logs, aur backspaces ki lambi kataar se shuru hone wale logs, string se erase karna pakadte hain.

Aam galtiyan:

- Text khaali hone par `#` se pehle ka letter pop ya erase karna.
- Skip counters (ya ungliyan) jodiyon wale loop ke baahar declare karna.
- Sirf lambai, ya sirf aakhri letters ki tulna karna.
- C++ me jis ungli ko -1 tak pahunchna hai uske liye `size_t` use karna.
- Har `#` par string ke andar erase karna, jo quadratic hai.

Is chapter ki judi problems: `is-subsequence-word` (2 sequences par 2 ungliyan, unme se 1 chhodti hui), `remove-repeat-tokens` (array ko jagah par compact karti dheemi aur tez ungli, bina khiskaaye "mitaane" ka sahi tareeka) aur `clean-palindrome-first-mismatch` (2 ungliyan jo un characters ko chhodti hain jo nahi ginte).

Interview ke follow-ups:

- **Agar "poora word mitao" wali key bhi ho?** Peechhe se padhte hue iska matlab "1 chhodo" nahi rehta, to counter wala idea toot jaata hai. Stack version phir bhi chalta hai: space ya shuru tak pop karo.
- **Agar logs stream ki tarah, letter-dar-letter, aage se aayein?** Tab peechhe se nahi padh sakte. Har log ke liye stack rakho, ya agar memory tang ho, to maujooda text ka rolling hash hashes ke stack ke saath.
- **Agar sirf tulna nahi, final text print karna ho?** Stack version use karo, ya C reference ka jagah par likhne wala write index.
- **Agar `#` 2 letters mitaaye?** `#` par `skip` me 2 jodo. Ulta scan koi bhi fixed ginti sambhaal leta hai.
- **Agar har log kai gigabytes ki file ho?** Tab stack bhi memory me nahi samaata, par ulta scan samaata hai: har file ko ant se blocks me padho, sirf 2 ungliyan aur 2 counters rakho, aur pehle farak par ruk jao.
- **Agar bahut se logs hon aur barabar final texts ko group karna ho?** Har text stack se banao aur text se ginti wale hash map me daalo. Kul O(kul lambai).

**Revision card:** dono logs peechhe se padho; har khoj par `skip = 0`; `#` → `skip++`, `skip > 0` wala letter → `skip--`, `skip = 0` wala letter → bachta hai; tulna karo, baayen khiskao; `YES` tabhi jab dono saath khatam hon; O(n) time, O(1) space; har jodi par sab reset karo; khaali text se kabhi pop mat karo, string ke andar kabhi erase mat karo.

**Jab koi operation sirf apne se pehle ki cheez par asar kare, to input ulta padho: tab kaaran apne asar se pehle aata hai, aur ek saada counter poore stack ka kaam kar sakta hai.**
