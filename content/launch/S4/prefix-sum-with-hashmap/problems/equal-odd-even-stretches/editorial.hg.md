## Samasya

**`n` readings `a[1..n]` (kuch negative) di hain. Lagaatar readings ke wo stretches gino jinme jitni odd readings hain utni hi even readings hain. -7 jaisi negative reading odd hai; 0 aur -4 even hain.**

```
Input:
6
3 -4 -7 2 0 5

Output:
7
```

Har reading ko mark karo: 3 odd, -4 even, -7 odd, 2 even, 0 even, 5 odd. Balanced stretches hain readings 1 se 2, 2 se 3, 3 se 4, 5 se 6 (har ek me ek odd aur ek even), 1 se 4 aur 3 se 6 (dono ke do-do), aur 1 se 6 (dono ke teen-teen). Ye 7 hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki in readings ke liye "odd" ka matlab kya hai, kyunki numbers negative ho sakte hain, aur phir ye ki hum kya gin rahe hain.

Reading **odd** hai agar wo 2 ka multiple nahi hai, aur **even** hai agar hai. Maths me ye seedha hai: -7 odd hai kyunki `-7 = 2 · (-4) + 1`, aur -4 even hai kyunki `-4 = 2 · (-2)`. 0 even hai. Sign ka koi role nahi. Dhyaan hume is baat ka rakhna hai ki program ye sawaal kaise poochhta hai, aur hum us par wapas aayenge.

Wajah, chhote me. Jab koi language -7 ko 2 se bhaag deti hai, to use ek poora quotient chunna padta hai. C++, Java, C aur JavaScript 0 ki taraf kaatti hain: `-7 / 2` -3 hai, aur phir remainder `-7 - 2 · (-3) = -1` hai. Python neeche round karta hai: `-7 // 2` -4 hai, aur remainder `-7 - 2 · (-4) = 1` hai. Dono "kitna bacha" ka imaandaar jawab hain, bas alag quotient chunte hain. Hamare sawaal "kya kuch bacha?" ke liye dono chalte hain, bas hum poochhein "kya remainder 0 nahi hai?" aur ye nahi ki "kya remainder 1 hai?".

Ek **stretch** readings `l` se `r` tak hai, `l ≤ r` ke saath. Wo **balanced** hai agar usme odd readings ki ginti even readings ki ginti ke barabar ho. Hum saare balanced stretches ginte hain.

Wo details jo output tay karti hain:

- **Sirf odd ya even maayne rakhta hai.** Reading ka size, 3 ho ya 999999999, jawab kabhi nahi badalta. To problem asal me do tarah ke nishaanon ki list ke baare me hai.
- **Balanced stretch ki length even hoti hai.** Agar usme `t` odd aur `t` even readings hain, to uski length `2t` hai. Akeli reading kabhi balanced nahi ho sakti, aur `t` kam se kam 1 hona chahiye, to khaali stretch nahi ginta.
- **Hum stretches ginte hain, readings nahi.** Ek hi reading kai balanced stretches me hoti hai. Example me reading 3 7 me se 5 me hai.
- **Ginti bahut badi ho sakti hai.** Jab odd aur even readings baari-baari aati hain, to even length ka har stretch balanced hai. Ye lagbhag `n^2 / 4` stretches hain, `n = 2 · 10^5` ke liye lagbhag 10^10, 2^31 - 1 se bahut upar.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, a -> mark each reading odd or even -> for every stretch (l, r): odd count == even count? -> count the yes answers -> print
```

> **Note:** Jab problem kahe "jitne X utne Y", to shart ko "(X ki ginti) - (Y ki ginti) = 0" likho. Jo fark 0 hona chahiye wo ek sum hai jo 0 hona chahiye, aur stretches ke sums hi prefix sums ka kaam hain.

### Input ke baare me sawaal

- Kitni readings? **1 se 2 · 10^5 tak.**
- Reading kitni badi? **-10^9 se 10^9 tak.** Negative, zero aur positive. Sirf parity maayne rakhti hai.
- Kya saari readings odd, ya saari even ho sakti hain? **Haan.** Tab jawab 0 hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** ek ginti, shayad 0.
- Ye kitni badi ho sakti hai? **Lagbhag `n^2 / 4`, yaani 10^10.** Isko 64 bits chahiye: C++ me `long long`, Java me `long`.
- Kya ye unique hai? **Haan.**

Chhote sawaal, par ye do cheezein tay karte hain: odd ki dhyaan se jaanch, aur 64-bit counter.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 6`, readings `3 -4 -7 2 0 5` → `7`.

**Kyun ye example?** Isme negative odd aur negative even readings hain, aur zero reading bhi, jo even hai. Length 2, 4 aur 6 ke balanced stretches sab aate hain, aur unme se kai ek doosre par chadhte hain. Ye haath se list karne laayak chhota hai aur pattern dikhane laayak bada.

**Example 2:** `n = 3`, readings `2 -4 0` → `0`.

**Kyun ye example?** Har reading even hai, to kuch balanced nahi. Ye jaanchta hai ki hum 0 print karein aur khaali stretches na ginein.

**Example 3:** `n = 4`, readings `1 2 3 4` → `4`.

**Kyun ye example?** Odd aur even baari-baari aate hain, apne size ke liye sabse zyada balanced stretches wala case. Length 2 ke stretches (teen) aur poori list balanced hain: 4.

Chalo Example 1 par index 0 se shuru karte hain aur stretch-ba-stretch ginte hain, start ke hisaab se. Odd ke liye O aur even ke liye E likho: `O E O E E O`.

- `l = 1`: length 2 (O E) haan, 4 (O E O E) haan, 6 (O E O E E O) haan. Odd lengths kabhi balanced nahi ho sakti. **Ab tak 3.**
- `l = 2`: length 2 (E O) haan, length 4 (E O E E) nahi: 1 odd, 3 even. **Ab tak 4.**
- `l = 3`: length 2 (O E) haan, length 4 (O E E O) haan. **Ab tak 6.**
- `l = 4`: length 2 (E E) nahi.
- `l = 5`: length 2 (E O) haan. **7.**

Jawab 7 hai. Humne har start ke liye do running counts rakhe. Yahi brute force hai.

Observations:

- **Sirf O aur E ka pattern maayne rakhta hai.** Har reading ko padhte hi uski kism se badal sakte hain.
- **"Jitne odd utne even" ka matlab "(odd) - (even) = 0".** Har odd reading ko +1 aur har even reading ko -1 do. Tab stretch theek tab balanced hai jab uska sum 0 ho.
- **Stretches ke sums prefixes ke fark hain.** `bal[0] = 0` aur `bal[i] = bal[i - 1] + (+1 or -1)` ke saath, `l..r` ka sum `bal[r] - bal[l - 1]` hai.
- **Jawab jodon ki ginti hai,** zyada se zyada lagbhag `n^2 / 4`. Hume jodon ko list kiye bina ginna hoga.

### Brute force

Har start aazmao, end badhao, aur dono counts rakho, ya sirf unka fark.

```
ans = 0
for l = 1 to n:
    diff = 0
    for r = l to n:
        if a[r] is odd: diff = diff + 1 else: diff = diff - 1
        if diff == 0: ans = ans + 1
print ans
```

Ye sahi hai: har stretch theek ek baar dekha jaata hai, aur `diff` usme odd readings ki ginti minus even readings ki ginti hai.

Ye kitna dheema hai? Ye saare `n(n + 1) / 2` stretches dekhta hai: `n = 2 · 10^5` ke liye lagbhag **2 · 10^10**. Har step sasta hai, ek jod aur ek compare, par 2 · 10^10 steps C++ me bhi lagbhag 20 second lete hain, aur limit 1 second hai. Chhote tests par ye hamara checker hai, `brute.py`.

Brute force apne `diff` me +1/-1 idea pehle se use karta hai. Usme kami hai ek saath kai stretches ginne ke tareeke ki.

Do chhote speed-ups dimaag me aate hain, aur ye dekhna laayak hai ki wo kaafi kyun nahi. Pehla: odd lengths chhod do, kyunki wo kabhi balanced nahi ho sakti. Isse kaam aadha hokar lagbhag 10^10 steps reh jaata hai, phir bhi bahut zyada. Doosra: `odd[i]` pehle se nikaal lo, pehli `i` readings me odd ki ginti, taaki koi bhi stretch O(1) me `2 · (odd[r] - odd[l - 1]) = r - l + 1` se jaancha jaaye. Formula achha hai, par ye phir bhi stretches ko ek-ek karke jaanchta hai, aur wo lagbhag 2 · 10^10 hain. Dono idea har step sasta karte hain; koi bhi steps ki ginti kam nahi karta. Ginti khud 10^10 ho sakti hai, to jo bhi tareeka balanced stretches ko ek-ek karke dhoondhta hai wo pehle se hi bahut dheema hai. Hume ek operation se unme se kai jodne honge.

### Optimal

Chalo observations ko aakhir tak le chalte hain. Har reading ko `+1` (odd) ya `-1` (even) me badlo, aur running balance par chalo:

```
bal[0] = 0
bal[i] = bal[i - 1] + (a[i] is odd ? +1 : -1)
```

Stretch `l..r` tab balanced hai jab uska sum 0 ho:

```
bal[r] - bal[l - 1] = 0   <=>   bal[l - 1] = bal[r]
```

To **balanced stretch barabar balances ka ek joda hai**, ek stretch se pehle aur ek uske ant par. Balanced stretches ginna jode `(d, r)` ginna hai jinme `d < r` aur `bal[d] = bal[r]`, jahan `d = l - 1` `0..n - 1` par chalta hai.

Balance ko number line par ek chaal socho jo 0 se shuru hoti hai aur odd reading par daayein aur even par baayein kadam rakhti hai. Balanced stretch chaal ka wo hissa hai jo wahin khatam hota hai jahan shuru hua. Har baar jab chaal kisi pehle dekhe point par lautti hai, to wo har pehle ki visit ke liye ek balanced stretch band karti hai.

Barabar jode ginna map ka kaam hai. `i = 1..n` par chalo. `cnt` rakho, ek map jo balance se le jaaye ki **kitni pehle ki positions** (`bal[0..i - 1]`) par wo tha. Position `i` par, same balance wali har pehle ki position `i` par khatam hone wala ek balanced stretch band karti hai. To `ans += cnt[bal]`, aur phir baad ki positions ke liye `cnt[bal] = cnt[bal] + 1`. Map **`{0: 1}`** se shuru hota hai: pehli reading se pehle balance 0 hai, aur wo position reading 1 se shuru hone wale har balanced stretch ka baayan sira hai.

Chalo Example 1 chalate hain. `cnt = {0: 1}`, `ans = 0`.

- Reading 1 3 hai, odd: `bal = 1`. `cnt[1] = 0`, `ans = 0`. Ab `cnt[1] = 1`.
- Reading 2 -4 hai, even: `bal = 0`. `cnt[0] = 1`, `ans = 1` (readings 1 se 2). Ab `cnt[0] = 2`.
- Reading 3 -7 hai, odd: `bal = 1`. `cnt[1] = 1`, `ans = 2` (readings 2 se 3). Ab `cnt[1] = 2`.
- Reading 4 2 hai, even: `bal = 0`. `cnt[0] = 2`, `ans = 4` (readings 1 se 4 aur 3 se 4). Ab `cnt[0] = 3`.
- Reading 5 0 hai, even: `bal = -1`. `cnt[-1] = 0`, `ans = 4`. Ab `cnt[-1] = 1`.
- Reading 6 5 hai, odd: `bal = 0`. `cnt[0] = 3`, `ans = 7` (readings 1 se 6, 3 se 6 aur 5 se 6). Ab `cnt[0] = 4`.

Jawab 7 hai, haath wale wahi 7 stretches, har ek apni aakhri reading par ek baar gina gaya.

> **Note:** Har "prefix map se stretches gino" loop me step ke andar kram tay hai: pehle `cnt[key]` jawab me jodo, phir `cnt[key]` badhao. Pehle jodne ka matlab hai ki nayi position ko sirf purani positions se jodte hain. Pehle badhaane par wo khud se bhi jud jaati, jo khaali stretch hai, aur wo har reading par ek baar gin jaata.

Example 3 uchhalti chaal hai: `1 2 3 4` shuruaati 0 ke baad balances `1, 0, 1, 0` deta hai. Position 0 indexes 0, 2 aur 4 par dekhi jaati hai, aur position 1 indexes 1 aur 3 par. To jawab `3 · 2 / 2 + 2 · 1 / 2 = 3 + 1 = 4` hai. Aam taur par, agar koi balance `c` baar dekha jaaye, to wo `c(c - 1) / 2` balanced stretches deta hai, aur running map unhe ek-ek visit par jodta hai: `0 + 1 + 2 + ... + (c - 1)`.

Map kitna bada ho sakta hai? Balance har reading par theek 1 hilta hai, to `i` readings ke baad wo `-i` aur `i` ke beech hai. Poori list par zyada se zyada `2n + 1` alag balances hain, aur aksar bahut kam, kyunki ek taraf khisakti chaal apne zyaadatar purane spots par kabhi nahi lautti. Example 1 par map `{-1: 1, 0: 4, 1: 2}` par khatam hota hai, aur values jod kar 7 banti hain, positions `0..6` ki ginti. Ye kisi bhi run ka jaldi self-check hai: `cnt` ki values hamesha ab tak dekhi positions ki ginti tak judti hain.

Ab lalchaane wale galat raaste.

Pehla hai odd ki jaanch. Hum me se zyaadatar ne seekha "odd matlab `x % 2 == 1`". Python me ye negatives ke liye bhi sahi hai, kyunki wahan `-7 % 2` 1 hai. **Par C++, Java, C aur JavaScript me `-7 % 2` -1 hai.** Ye languages quotient ko 0 ki taraf round karti hain, to remainder baayein hisse ka sign le leta hai. Tab `-7 % 2 == 1` jhoot hai, aur -7 even gina jaata hai. Example 1 par -7 "even" ban jaata hai: nishaan `O E E E E O` ho jaate hain, balances `1, 0, -1, -2, -3, -2`, aur program 7 ki jagah sirf 2 balanced stretches dhoondhta hai. **Lekin ye galat jawab hai!** Aur sirf positive readings wale test par kuch ajeeb nahi dikhta. Seekh: odd ko **`x % 2 != 0`** se jaancho, jo har language me sahi hai, kyunki odd number ka remainder 1 ya -1 hai, kabhi 0 nahi. Ek aur surakshit jaanch `(x & 1) == 1` hai, jo sabse neeche wala bit dekhti hai; ye two's complement me negative numbers ke liye chalti hai.

> **Note:** C++, Java, C aur JavaScript me `x % 2` ka sign `x` ke peeche chalta hai. "Kya ye odd hai?" hai `x % 2 != 0`. "Kya ye even hai?" hai `x % 2 == 0`. Jab `x` negative ho sakta hai, to remainder ko kabhi 1 se compare mat karo.

Doosra galat raasta hai `{0: 1}` bhoolna. Tab pehli reading se pehle wali position map me nahi hai, aur reading 1 se shuru hone wala har balanced stretch kho jaata hai. Example 1 par wo readings 1 se 2, 1 se 4 aur 1 se 6 hain, aur program 4 print karta hai. Seekh wahi hai jo is chapter ke har counting problem me: khaali prefix ek asli position hai.

Teesra galat raasta hai `int` counter. Chhote examples par kuch galat nahi hota. 2 · 10^5 baari-baari wali readings par jawab theek 10,000,000,000 hai, aur `int` 2,147,483,647 ke baad ghoom jaata hai. Balance khud chhota hai, `-n` aur `n` ke beech, to balance aur map ki values ke liye `int` theek hai. Sirf `ans` ka 64-bit hona zaroori hai.

Chautha idea sliding window hai: "jab tak odd aur even paas hain badhao, warna sikodo". Iska koi chalne wala niyam nahi. 3 odd aur 1 even wala stretch balanced ban sakta hai agar 2 even readings aage aayein, to hum use chhod nahi sakte, aur pehle se jaan bhi nahi sakte. Jin counting problems me shart theek barabari ki ho, wo lagbhag hamesha prefixes chahte hain, windows nahi.

**Ye sahi kyun hai?** Position `i` par `cnt[b]` `0..i - 1` me un positions `d` ki ginti hai jinke liye `bal[d] = b`. Har aisa `d` stretch `d + 1..i` deta hai, jiska sum `bal[i] - bal[d]` 0 hai, to wo balanced hai, aur `i` par khatam hone wale har balanced stretch ka aisa `d` hai. To `ans += cnt[bal[i]]` theek `i` par khatam hone wale balanced stretches jodta hai. Har stretch ki ek aakhri reading hai, to total har ek ko theek ek baar ginta hai.

**C++: odd ke liye `a % 2 != 0`, `int` balance, 64-bit jawab.**

```cpp
unordered_map<int, long long> cnt;
cnt[0] = 1;
int bal = 0;
long long ans = 0;
for (int i = 1; i <= n; i++) {
    bal += (a[i] % 2 != 0) ? 1 : -1;
    long long c = cnt[bal];
    ans += c;
    cnt[bal] = c + 1;
}
cout << ans << "\n";
```

Nayi key ke saath `cnt[bal]` 0 insert karke lautata hai, jo pehle kabhi na dekhe balance ke liye theek wahi ginti hai.

**Java: wahi `HashMap<Integer, Integer>` ke saath.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>();
cnt.put(0, 1);
int bal = 0;
long ans = 0;
for (int i = 1; i <= n; i++) {
    bal += (a[i] % 2 != 0) ? 1 : -1;
    int c = cnt.getOrDefault(bal, 0);
    ans += c;
    cnt.put(bal, c + 1);
}
System.out.println(ans);
```

Balance `int` hai, to yahan key ka type `Integer` hai, aur shuruaati entry `cnt.put(0, 1)` usse match karti hai. Ek balance zyada se zyada `n + 1` baar dikhta hai, to map ki values `Integer` me aa jaati hain. Sirf `ans` `long` hai.

Kyunki balance `-n` aur `n` ke beech rehta hai, size `2n + 1` ka saada array map ki jagah le sakta hai: balance `b` ki ginti index `b + n` par rakho. Hamara C solution yahi karta hai, aur ye kisi bhi hash map se tez hai. Phir bhi hum C++ aur Java me map wala version dikhate hain, kyunki ye is chapter ka pattern hai, aur kyunki ye tab bhi chalta hai jab key chhota number na ho, jaise `stretches-divisible-by-k` me.

## Code likho

Agar +1/-1 wali chaal saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya "odd" `a % 2 != 0` se jaancha gaya, `a % 2 == 1` se nahi?
- Kya odd reading 1 jodti hai aur even reading 1 ghataati hai?
- Kya map `{0: 1}` se shuru hota hai?
- Kya current balance ki ginti badhaane se pehle jodi gayi?
- Kya jawab 64-bit hai?
- Agar array use karte ho, kya index `n` se khiskaaya gaya taaki negative balance fit ho?

[[code-tabs]]

Python, C++, Java aur JavaScript programs balance se count tak ke map ke saath readings par ek baar chalte hain. JavaScript me `-7 % 2` C++ ki tarah -1 hai, to wo bhi `!== 0` jaanchta hai, aur jawab, zyada se zyada lagbhag 10^10, saade number me exact hai. C program `n` se khiskaaya hua size `2n + 1` ka array use karta hai. Java input `In` reader se padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur chaal ko apne purane spots par lautte dekhte hain.

[[visual:odd-even-dry-run]]

Balance 1, 0, 1, 0, -1, 0 chalta hai. Har kadam usi spot ki pehle ki visits ki ginti jodta hai: 0, 1, 1, 2, 0 aur 3. Kul 7.

**Time complexity:** average me O(n). Har reading ek parity jaanch, ek jod aur do map operations leti hai. `n = 2 · 10^5` ke liye ye lagbhag 10^6 saade steps hain, brute force ke 2 · 10^10 ke muqable.

**Space complexity:** O(n): balance zyada se zyada `2n + 1` alag values leta hai, to map ya array zyada se zyada utni ginti rakhta hai.

Dilchasp observations:

- **"Jitne X utne Y" +1 aur -1 ka 0 ke barabar sum hai.** Ye ek transform counting ki shart ko prefix sum me badal deta hai.
- **Barabar prefixes sum 0 wala stretch band karte hain.** Balanced stretches ginna chaal ka pehle ke spot par lautna ginna hai.
- **`c` baar dekha gaya balance `c(c - 1) / 2` stretches deta hai.** Running map unhe ek-ek visit par jodta hai.
- **Negatives ki parity language ka jaal hai, maths ka nahi.** `x % 2 != 0` har jagah surakshit odd jaanch hai.
- **Chhoti keys array ki ijaazat deti hain.** Balance `-n..n` me rehta hai, to `n` se khiskaaya array hash map ki jagah le leta hai.

Humne kaise test kiya:

- Brute force ne, har stretch jaanch kar, har chhota test jaancha.
- Bahut si negative odd readings wale tests `a % 2 == 1` ko pakadte hain. Pehle sample me isi wajah se -7 hai.
- Jin tests me balanced stretch reading 1 se shuru hota hai, wo khaali shuruaati map ko pakadte hain.
- Baari-baari wali odd aur even readings, 2 · 10^5, jawab ko 10^10 tak le jaati hain aur `int` counter ko pakadti hain.
- Sirf odd ya sirf even readings wale tests ka jawab 0 hai.
- `n = 2 · 10^5` wale tests brute force ko lagbhag 19 second chalaate hain.

Do tarah ke generated tests par ek baat. "blocks" tests 1 se 20 odd readings ke daur likhte hain, phir even readings ke daur, aur aise hi. Tab chaal lambi dhalaanon me chadhti aur girti hai, aur balanced stretches ek doosre ke andar baithte hain, jaise edge test `1 1 1 2 2 2`, jiske balanced stretches readings 3 se 4, 2 se 5 aur 1 se 6 hain. "bias" tests 60% readings odd banate hain, to chaal 0 se door khisakti hai aur kam hi lautti hai; zyaadatar balances kuch hi baar dekhe jaate hain, aur jawab barabar mili readings se kaafi chhota hai. Dono shakalein us solution ke liye galat karna aasan hain jo sirf chhote ya achhe se mile inputs par chalta hai.

Ek hidden test haath se chalaana achha hai: `-5 -5 -5 -6 -6 -6`. Nishaan `O O O E E E` hain, aur balances `0, 1, 2, 3, 2, 1, 0`. Barabar balances ke jode `(0, 6)`, `(1, 5)` aur `(2, 4)` hain, to balanced stretches readings 1 se 6, 2 se 5 aur 3 se 4 hain: beech ke charon taraf ek ke andar ek. C++ me `a % 2 == 1` ke saath har reading "even" hai, balance sirf neeche jaata hai, koi do balances barabar nahi, aur program 3 ki jagah 0 print karta hai.

Aam galtiyan:

- C++, Java, C ya JavaScript me odd ko `a % 2 == 1` se jaanchna.
- Khaali map se shuru karna.
- Jawab `int` me ginna.
- `cnt[bal]` ko jodne se pehle badhaana, jo har reading par ek khaali stretch gin leta hai.
- Balance ke liye array ko `n` se khiskaaye bina use karna, taaki negative balance negative index ban jaaye.
- 0 ko na odd na even maanna. Wo even hai.

Is chapter ke related problems: `equal-vowel-consonant-stretches` (letters par wahi +1/-1 chaal), `longest-even-team-line` (wahi balance, par pehli-occurrence map ke saath sabse lamba stretch), aur `stretches-divisible-by-k` (barabar balances ki jagah barabar remainders gino).

Interview follow-ups:

- **Agar ginti ki jagah sabse lamba balanced stretch chahiye?** Har balance ki pehli position rakho, `{0: 0}` se shuru, aur `i - first[bal]` naapo.
- **Agar "balanced" ka matlab barabar nahi, zyada se zyada 1 ka fark ho?** Un jodon ko gino jinme `bal[d]` `bal[i]`, `bal[i] - 1` ya `bal[i] + 1` ke barabar hai: har position par teen lookups.
- **Agar teen kism hon, maan lo odd, even aur zero, aur teeno ginti barabar honi chahiye?** Map me key ke roop me ek joda use karo, jaise `(odd - even, even - zero)`.
- **Agar kai query ranges `[L, R]` ke liye ginti chahiye?** Har query chhote tukde par wahi counting hai; uske liye aage ke auzaar chahiye, jaise queries ko offline process karna.
- **Agar readings ek-ek karke aayein aur har ek ke baad ginti print karni ho?** Running map pehle se yahi karta hai: har reading ke baad `ans` print karo.
- **Agar theek 0 wali readings ko chhodna ho, na odd gina jaaye na even?** Unhe 0 ka kadam do. Unpar balance nahi hilta, aur wahi map wo stretches ginta hai jinme baaki readings balanced hain. Sirf zeros wala stretch tab bhi ginta hai; agar nahi ginna, to un daur ko alag se ghataao.

**Revision card:** odd (`a % 2 != 0`) → +1, even → -1; `cnt = {0: 1}`; har reading `bal += ±1`, `ans += cnt[bal]`, `cnt[bal]++`. O(n), 64-bit jawab. Balanced stretch ⇔ uske pehle aur baad ke balance barabar.

**"Jitne odd utne even" +1 aur -1 ki chaal hai jo wahin lautti hai jahan thi: lautne ko map se gino, odd ko `!= 0` se jaancho, aur jawab ko 64 bits do.**
