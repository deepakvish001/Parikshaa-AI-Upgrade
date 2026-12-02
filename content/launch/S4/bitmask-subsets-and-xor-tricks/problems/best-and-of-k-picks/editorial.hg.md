## Samasya

**`2^30` se chhote `n` quality codes `a[i]` aur ek bundle size `k` diye hain. `k` alag packets aise chuno ki unke codes ka bitwise AND sabse bada ho, aur wo AND print karo.**

```
Input:
6 3
13 72 63 59 5 123

Output:
59
```

Codes 63, 59 aur 123 teeno me 59 (`111011` binary me) ki saari bits hain, to in 3 packets ka bundle tests 0, 1, 3, 4 aur 5 rakhta hai aur uska grade 59 hai. 3 packets ka koi bundle isse achha nahi karta.

## Samasya samjho

Turant code par mat koodo. Kahani me kuch shabd hain jinke peeche pakke rules chhupe hain, to chalo har ek ko bits me badalte hain.

- **Ek code paas hue tests ka set hai.** `a[i]` ki bit `b` 1 hai jab packet `i` test `b` me paas hua. Bits 0 se gini jaati hain, sabse neeche wali bit se, to bit 0 ki keemat 1 rupaya, bit 1 ki 2, aur bit 29 ki `2^29`.
- **Bundle ek test tabhi rakhta hai jab har packet usme paas hua.** Ye theek bitwise AND hai: `x & y & z` ki ek bit tabhi 1 hai jab wo 3 me se har ek me 1 ho.
- **Grade ek number hai,** rakhe gaye tests par `2^b` ka jod. To "best grade" ka matlab hai number ke roop me sabse bada AND.
- **Bundle me theek `k` packets hain,** alag packets. Do packets ka code ek jaisa ho sakta hai; wo phir bhi 2 packets hain.

Ye raha Sample 1 binary me, 7 bits chauda (har code 128 se chhota hai):

| packet | code | bit 6 | bit 5 | bit 4 | bit 3 | bit 2 | bit 1 | bit 0 |
|---|---|---|---|---|---|---|---|---|
| 1 | 13 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 2 | 72 | 1 | 0 | 0 | 1 | 0 | 0 | 0 |
| 3 | 63 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| 4 | 59 | 0 | 1 | 1 | 1 | 0 | 1 | 1 |
| 5 | 5 | 0 | 0 | 0 | 0 | 1 | 0 | 1 |
| 6 | 123 | 1 | 1 | 1 | 1 | 0 | 1 | 1 |

Bundle `{63, 59, 123}` ek column tabhi rakhta hai jab 3 me se har row me wahan 1 ho: bits 5, 4, 3, 1 aur 0. Ye hai `32 + 16 + 8 + 2 + 1 = 59`.

**Keemat ke baare me main baat.** Test `b` ki keemat `2^b` hai, aur `2^b` bada hai `2^0 + 2^1 + ... + 2^(b - 1) = 2^b - 1` se. To **1 ooncha test saare neeche ke tests ko milaakar bhi peeche chhod deta hai.** Sirf bit 5 wala bundle (grade 32) bits 0 se 4 wale bundle (grade 31) se behtar hai. Poora hal isi baat par khada hai.

> **Note:** Interview me sabse pehle poochho "kya codes repeat ho sakte hain?" aur "kya `k` kam se kam 2 hai?". Yahan codes repeat ho sakte hain, aur `k ≥ 2`. `k = 1` par jawab bas sabse bada code hota, kyunki 1 number ka AND wahi number hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and the codes -> decide the bits of the answer from the top -> print 1 number
```

### Input ke sawaal

- Kitne packets? **2 se 5 · 10^4 tak.**
- `k` kitna bada? **2 se `n` tak.** Jab `k = n`, bundle ko har packet lena padta hai aur jawab saare codes ka AND hai.
- Code kitna bada? **0 se `2^30 - 1 = 1073741823` tak.** Ye 32-bit `int` me aata hai, aur codes ka har AND bhi, kyunki AND apne kisi bhi input se bada nahi hota.
- Kya code 0 ho sakta hai? **Haan.** Wo packet kisi test me paas nahi hua, aur usse bane har bundle ka grade 0 hai.

### Output ke sawaal

- Kitne numbers? **1.** Sirf grade, packets nahi.
- Kya ye 0 ho sakta hai? **Haan,** jab koi `k` packets 1 bhi test share nahi karte. Sample 3 aisa hi case hai.
- Ye kitna bada ho sakta hai? **Zyada se zyada `2^30 - 1`,** jab `k` packets saare 30 tests me paas hue.

**Ye pichhle chapter ke pair wale problem se kaise alag hai?** `best-and-pair` me bundle hamesha 2 cards ka tha, aur task pairs ki ginti bhi maangta tha. Yahan bundle ka size `k` input ka hissa hai, 2 se lekar saare `n` packets tak. Greedy idea usi parivaar ka hai, par uske andar ka test "kam se kam 2 codes" se badalkar "kam se kam `k` codes" ho jaata hai, aur use saari rakhi hui bits ko ek saath dekhna padta hai. Hum dekhenge ki zyaadatar galat jawab isi "ek saath" wale hisse se aate hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se hal karte hain.

**Example 1:** Sample 1, `k = 3`, codes `13 72 63 59 5 123` → `59`.

**Kyun ye example?** Isme 1 input me 2 jaal hain. Sabse bade 2 codes 123 aur 72 hain, aur wo sirf bit 6 aur bit 3 share karte hain, to "sabse bade codes lo" galat jaata hai. Aur bit 2 3 codes me hai (13, 63, 5), bit 5 3 codes me (63, 59, 123), par koi 3 codes dono nahi rakhte, to "har wo bit rakho jo 3 codes me hai" bhi galat jaata hai.

**Example 2:** Sample 2, `k = 4`, codes `12 14 13 15` → `12`.

**Kyun ye example?** Yahan `k = n`. Koi choice hai hi nahi, aur jawab sabka AND hai: `1100 & 1110 & 1101 & 1111 = 1100 = 12`. Har tareeka is aasaan case se match hona chahiye.

**Example 3:** Sample 3, `k = 2`, codes `1 2 4 8 16` → `0`.

**Kyun ye example?** Har code me alag akeli bit hai, to koi 2 packets koi test share nahi karte. Jawab 0 hai, aur tareeke ko bina toote 0 print karna aana chahiye.

**Example 4:** `k = 2`, codes `3 5 6 0` → `4`.

**Kyun ye example?** Binary me ye `011`, `101`, `110` aur `000` hain. Bit 0 2 codes me hai (3 aur 5), bit 1 2 codes me (3 aur 6), bit 2 2 codes me (5 aur 6). Har bit akele ek pair me share hoti hai, par ye 3 pairs alag pairs hain. Sahi jawab `5 & 6 = 4` hai, 7 nahi.

Chalo sabse oopar ki bit se shuru karte hain aur Example 1 haath se hal karte hain. Codes 128 se chhote hain, to bits 29 se 7 tak har code me 0 hain, aur koi bundle unhe nahi rakh sakta. Phir:

- **Bit 6 (64).** Kin codes me hai? 72 aur 123. Sirf 2, aur hume 3 chahiye. To 3 ka koi bundle bit 6 nahi rakhta. Bit 6 bahar.
- **Bit 5 (32).** Isse wale codes: 63, 59, 123. Ye 3 hain. To kam se kam 32 grade wala bundle maujood hai. Kya bit 5 pakka lena faayde ka hai? Haan: bit 5 ke bina (aur bit 6 ke bina, jo waise bhi namumkin hai) har bundle ka grade zyada se zyada `31` hai, aur 32 usse bada hai. **Bit 5 andar.**
- **Bit 4 (16).** Ab hume wo codes chahiye jinme bit 5 **aur** bit 4 dono hon, yaani jo `32 + 16 = 48` rakhte hain. 63 (`111111`), 59 (`111011`) aur 123 (`1111011`) teeno rakhte hain. 3 codes, to bit 4 andar. Ab tak jawab 48.
- **Bit 3 (8).** Jo codes `56` rakhte hain: phir se 63, 59, 123. Andar. Jawab 56.
- **Bit 2 (4).** Jo codes `60` rakhte hain: sirf 63. 59 aur 123 me bit 2 0 hai. 1 code kaafi nahi. Bit 2 bahar, jabki poori list me 3 codes (13, 63, 5) me bit 2 akele hai.
- **Bit 1 (2).** Jo codes `58` rakhte hain: 63, 59, 123. Andar. Jawab 58.
- **Bit 0 (1).** Jo codes `59` rakhte hain: 63, 59, 123. Andar. Jawab 59.

Jawab 59 hai, aur bundle wahi 3 codes hain jo har check me bache.

Observations:

- **Oonchi bit ka faisla kabhi neeche ki bits par nahi tikta.** Agar bit 5 rakhi ja sakti hai, hum rakhte hain, neeche jo bhi ho, kyunki 32 neeche ki bits ke kisi bhi jod se bada hai.
- **Har check saari rakhi bits ke baare me ek saath hai.** Bit 2 par humne nahi poochha "kya 3 codes me bit 2 hai?" balki "kya 3 codes me bits 5, 4, 3 aur 2 ek saath hain?". Pehle sawaal ka jawab haan hai; doosre ka nahi.
- **"Code `v` me `cand` hai" ek submask test hai.** Matlab `cand` ki har 1 bit `v` me bhi 1 hai, jo hai `(v & cand) == cand`.
- **Jawab 30 steps me banta hai,** har bit ka 1, aur har step codes par 1 chakkar hai.

**Pehle ek galat mod.** Jaldi wala idea har bit ko akele dekhta hai: "agar kam se kam `k` codes me bit `b` hai, to jawab ko bit `b` milti hai". Example 4 me bits 0, 1 aur 2 har ek 2 codes me hain, to ye `7` print karta hai. **Par ye galat jawab deta hai!** Sahi jawab 4 hai. Bit 0 wale 2 codes 3 aur 5 hain, jabki bit 1 wale 2 codes 3 aur 6: alag packets. Bundle `k` packets ka 1 set hai, aur uski saari bits usi 1 set se aani chahiye. **Seekh: jab AND bana rahe ho, har nayi bit ko pehle chuni hui bits ke saath check karo, kabhi akele nahi.**

**Ek doosra galat mod.** "Bade code me bahut oonchi bits hoti hain, to `k` sabse bade codes le lo." Example 1 me 3 sabse bade 123, 72 aur 63 hain. `123 & 72 & 63 = 8`. **Par ye galat jawab deta hai!** Jawab 59 hai. 72 sirf bit 6 ki wajah se bada hai, aur wo baakiyon se lagbhag kuch share nahi karta. **Seekh: 1 number ka size ye kam batata hai ki wo doosron se kya share karta hai. AND sehmati ko inaam deta hai, size ko nahi.**

### Brute force

Sabse seedha idea har bundle try karta hai: `k` packets chunne ke saare `C(n, k)` tareeke, har ek ka AND, aur best rakho. Ye saaf taur par sahi hai. Par `C(5 · 10^4, 2)` hi lagbhag `1.25 · 10^9` hai, aur `C(5 · 10^4, 100)` saikdon digits wala number hai. Ye sirf bahut chhote `n` par chalta hai, aur chhote tests ka hamara checker aise hi kaam karta hai.

Ek smart brute force sawaal ko ulta kar deta hai. Packets chunne ki jagah grades try karo. Ek number `x` ke liye, un codes ko gino jinme `x` hai. Agar kam se kam `k` codes me `x` hai, to wo `k` codes ek bundle banate hain jiske AND me `x` hai, to best grade kam se kam `x` hai. Ab `x = 2^30 - 1, 2^30 - 2, ...` neeche ki taraf try karo aur pehle us `x` par ruko jisme kam se kam `k` codes hain.

```
for x = 2^30 - 1 down to 0:
    cnt = number of codes v with (v & x) == x
    if cnt >= k: print x and stop
```

**Pehla aisa `x` jawab ke barabar kyun hai?** Maan lo `A` sahi best grade hai, kisi bundle `B` se. `B` ke har code me `A` hai, to `x = A` test paas karta hai, aur scan `A` par ya usse pehle rukta hai. Kya ye pehle, kisi `x > A` par ruk sakta hai? Tab `k` codes me `x` hai, unke AND me `x` hai, to unka AND kam se kam `x > A` hai. Ye `A` ke best hone ke khilaaf hai. To scan theek `A` par rukta hai.

Ye sahi hai, aur bahut dheema hai. Rukne se pehle scan `2^30 - A` grades dekhta hai, aur har baar saare `n` codes padhta hai. Jab jawab chhota ho, to ye lagbhag `10^9` grades guna `5 · 10^4` codes hai, kareeb `5 · 10^13` steps. Jawab 0 wale ek chhote se input ko bhi `10^9` grades chahiye. Is idea ka C++ version har test par time se bahar jaata hai, samples par bhi.

Barbaadi kahan hai? Inme se zyaadatar `x` ek hi wajah se bekaar hain. Agar kisi `k` codes me bit 29 nahi hai, to bit 29 wala har `x` fail hota hai, aur ye saare grades ka aadha hai. Scan inme se har ek ko ek ek karke test karta hai. Hum aise poore aadhe hisse ko 1 step me hataana chahte hain.

### Optimal

Jawab **1 bit ek baar me, bit 29 se bit 0 tak** tay karo, aur ab tak tay ki bits `ans` me rakho.

Bit `b` par `ans` ki oonchi bits pehle se tay hain. `cand = ans | (1 << b)` try karo, ab tak ka jawab plus bit `b`. Un codes ko gino jinme `cand` hai:

- Agar kam se kam `k` codes me `cand` hai, bit rakho: `ans = cand`.
- Warna use chhod do, aur `ans` waisa hi rehta hai.

```
ans = 0
for b = 29 down to 0:
    cand = ans | (1 << b)
    cnt = number of codes v with (v & cand) == cand
    if cnt >= k: ans = cand
print ans
```

**Ye sahi kyun hai?** Hum 1 vaada nibhaate hain: bit `b` ke step ke baad `ans` ki bits 29 se `b` tak theek sahi jawab `A` ki bits 29 se `b` tak hain.

Maan lo bit `b` se pehle ye sach hai (shuru me hai: kuch tay nahi hua). Do cases:

- **Check paas hota hai.** `k` codes me `cand` hai, to kam se kam `cand` grade wala bundle maujood hai. Jo grade `b` ke oopar `ans` se milta hai par jisme bit `b` 0 hai, wo zyada se zyada `ans + 2^b - 1 < cand` hai. To sahi jawab me bit `b` 1 honi chahiye. Use rakhna sahi hai.
- **Check fail hota hai.** `k` se kam codes me `cand` hai. Jis bundle ke grade me `ans` ki oonchi bits aur bit `b` hon, use `k` aise codes chahiye jinme `cand` ho. Aise hain hi nahi. To sahi jawab me bit `b` 0 hai. Use chhodna sahi hai.

Bit 0 ke baad har bit tay hai, to `ans = A`. Greedy jab bhi ho sake oonchi bit leta hai, aur keemat ka rule `2^b > 2^b - 1` hi isse safe banata hai. Alag keemat ke saath, jaise agar neeche ke tests zyada keemti hote, greedy toot jaata.

Chalo Example 4 par bhi greedy chalaate hain, wo input jisne "bits akele" wale idea ko bewakoof banaya: `k = 2`, codes `3 5 6 0`. Bits 29 se 3 tak kisi code me nahi. Bit 2 par `cand = 4`, aur 5 aur 6 me ye hai: 2 codes, to `ans = 4`. Bit 1 par `cand = 6`: sirf code 6 me `110` hai, 1 code, chhoot gayi. Bit 0 par `cand = 5`: sirf code 5 me `101` hai, chhoot gayi. Jawab 4 hai, sahi wala. Greedy kabhi bit 1 ya bit 0 nahi jodta, kyunki wo unke baare me bit 2 ke saath poochhta hai.

**Ek tasveer jo madad karti hai.** Codes ko ek hall me log samjho. Har bit par hall chhota hota hai: sirf wo codes reh sakte hain jinme `cand` hai. Agar kam se kam `k` log hall me bache rahenge, bit le li jaati hai aur baaki chale jaate hain. Agar `k` se kam bachenge, bit chhod di jaati hai aur koi nahi jaata. Ant me hall me bacha har code `ans` rakhta hai, aur wo kam se kam `k` hain, to unme se koi bhi `k` ek best bundle banate hain. Example 1 me hall bit 5 par 6 codes se `{63, 59, 123}` ho jaata hai, aur wo 3 ant tak rehte hain.

Ye tasveer ek muft speed-up bhi deti hai: rakhi gayi bit ke baad jo codes `ans` nahi rakhte wo phir kabhi kaam ke nahi, to agle chakkar unhe chhod sakte hain. Isse worst case nahi badalta, kyunki hall bhara reh sakta hai, par ye achha touch hai.

> **Note:** C++ aur Java me `v & cand == cand` ka matlab hai `v & (cand == cand)`, kyunki wahan `==` `&` se pehle judta hai. Ye compile hota hai aur bakwaas deta hai. Hamesha `(v & cand) == cand` likho. Python me order ulta hai aur `v & cand == cand` sanyog se chal jaata hai, jisse language badalte waqt ye bug saath le jaana aur bhi aasaan ho jaata hai.

**C++.**

```cpp
int ans = 0;
for (int b = 29; b >= 0; b--) {
    int cand = ans | (1 << b);
    int cnt = 0;
    for (int v : a)
        if ((v & cand) == cand) cnt++;
    if (cnt >= k) ans = cand;
}
```

`1 << 29` `int` me aata hai, aur har `cand` `2^30` se chhota hai. Kahin overflow nahi, to `int` kaafi hai.

**Java.**

```java
int ans = 0;
for (int b = 29; b >= 0; b--) {
    int cand = ans | (1 << b);
    int cnt = 0;
    for (int v : a)
        if ((v & cand) == cand) cnt++;
    if (cnt >= k) ans = cand;
}
```

Loop ki condition `b >= 0` hai. `b > 0` likhna ek aasaan chook hai jo bit 0 chhod deti hai, aur tab har odd jawab 1 chhota aata hai.

**Ye kitna tez hai?** 30 bits, aur har bit ke liye `n` codes par 1 chakkar: `30 · 5 · 10^4 = 1.5 · 10^6` checks. Ye kuch bhi nahi, Python me bhi.

**Complexity ke dabbe.** Bundle wala brute force `O(C(n, k) · k)` hai; grade scan `O(2^30 · n)`. Kya sorting madad karegi? Numbers ke roop me codes ka order is baat se match nahi karta ki wo kya share karte hain, jaisa doosre galat mod ne dikhaya. Kya hash map madad karega? Hume `cand` ke supersets ginne hain, aur exact values ka map ye seedha nahi deta. `O(n)` ke 30 chakkar simple aur tez hain, aur hume waise bhi saare `n` codes padhne hain, to `O(30 · n)` jitna chahiye utna achha hai.

## Code likho

Agar hall wali tasveer saaf hai, to code 8 lines ka hai. Pehle sanity checks:

- Kya loop bit 29 se bit 0 tak **neeche** jaata hai, 0 ko milaakar?
- Kya `cand` `ans` se bana hai, taaki check saari rakhi bits use kare, sirf bit `b` nahi?
- Kya test brackets ke saath `(v & cand) == cand` hai?
- Kya comparison `cnt >= k` hai, `cnt > k` nahi? Bundle ke liye theek `k` codes kaafi hain.
- Kya `ans` sirf check paas hone par badalta hai?
- Kya code 0 print karta hai jab koi bit kabhi nahi rakhi jaati?

**Input size ke baare me.** Sabse bade tests me `5 · 10^4` codes hain, har ek 10 digits tak, lagbhag 550 KB. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai; Java `BufferedReader` wali chhoti `In` class. Output 1 number hai, to printing ki koi chinta nahi.

**Ise brute force se jaancho.** Yahan ek chhota stress loop bahut madad karta hai. `n` 10 tak aur codes 16 se chhote rakhkar random inputs banao, greedy aur "har bundle try karo" wala brute force chalao, aur milaao. Chhote codes me bits ka takraav zyada hota hai, to "bits akele" wali galti kuch hi koshishon me dikh jaati hai. Kam bits wale codes bhi lo, warna jawab lagbhag hamesha 0 hoga aur test kuch saabit nahi karega.

[[code-tabs]]

C++, Java aur C versions line-ba-line match karte hain. JavaScript version wahi loop use karta hai: uske bitwise operators 32-bit integers par kaam karte hain, aur har code `2^30` se chhota hai, to `&`, `|` aur `<<` yahan exact hain. `2^31` ya usse bade codes ke saath JavaScript ko `BigInt` ya 2 aadhon me todna padta.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum sirf wo bits dekhte hain jo rehti hain, kyunki wahi steps `ans` badalte hain.

[[visual:best-and-dry-run]]

Bits 5, 4, 3, 1 aur 0 rehti hain, aur `ans` `32, 48, 56, 58, 59` badhta hai. Bit 6 chhootti hai kyunki wo sirf 2 codes me hai, aur bit 2 chhootti hai kyunki `60` sirf 1 code me hai.

**Time complexity:** O(30 · n), codes par 30 chakkar, limits par lagbhag `1.5 · 10^6` checks. Grade scan ko `5 · 10^13` tak chahiye.

**Space complexity:** codes ke liye O(n), aur O(1) aur.

Dilchasp observations:

- **Oonchi bit saari neeche ki bits ko milaakar bhi peeche chhodti hai.** Isi wajah se "ho sake to bit lo" safe hai, aur ye har "top bit se best AND / best OR / best XOR" greedy ki neev hai.
- **Check ek superset ginti hai.** "Kam se kam `k` codes me `cand` hai" wahi hai jo "ek bundle hai jiske AND me `cand` hai". "Kya achha bundle maujood hai?" ko "kitne codes me ye mask hai?" me badalna hi main chaal hai.
- **Jawab wala bundle muft me milta hai.** Har code jisme final `ans` hai bundle me ho sakta hai, aur unme se koi bhi `k` theek `ans` dete hain. Zyada nahi, kyunki `ans` best hai.
- **AND sirf neeche jaata hai.** Bundle me packet jodne se sirf tests hat sakte hain. To theek `k` ka bundle "kam se kam `k`" jitna hi achha hai, aur check `cnt >= k` hi sahi hai.

Humne ise kaise test kiya:

- Bundle wale brute force ne har chhota test check kiya.
- Aise codes jinme har bit `k` codes me hai, par alag codes me, bits ko akele ginna pakadte hain.
- 1 bahut bade code wale inputs, jo kuch share nahi karta, "`k` sabse badon ka AND" pakadte hain.
- Odd jawab wo loop pakadte hain jo bit 0 se pehle ruk jaata hai.
- Bit 29 wale jawab, aur `2^30 - 1` ke barabar codes, range ka oopari hissa check karte hain.
- `k = n` bina choice wala case check karta hai, aur akeli-bit wale codes jawab 0.
- Aise `5 · 10^4` codes jinke jawab `2^30` se bahut neeche hain, grade scan pakadte hain.

Aam galtiyan:

- `ans | (1 << b)` ki jagah bit `b` akele check karna.
- C++ ya Java me bina brackets `v & cand == cand` likhna.
- `cnt >= k` ki jagah `cnt > k`.
- Loop ko `b > 0` par rokna, ya aadat se bit 31 se shuru karna (C++ me `1 << 31` `int` ko overflow karta hai).
- Sort karke top `k` codes ka AND lena.

Is chapter ke related problems: `xor-pair-sum-total` (har bit ki ginti, par saare pairs par XOR ke liye), `or-sum-of-stretches` (stretches par OR ke liye har bit wali soch) aur `closest-xor-pair` (sabse oonchi alag bit par ek tark).

Interview follow-ups:

- **Kitne bundles best grade tak pahunchte hain?** Maan lo `c` un codes ki ginti hai jinme final `ans` hai. Unme se har `k` theek `ans` dete hain, aur koi doosra bundle nahi, to ginti `C(c, k)` hai. `k = 2` par ye `best-and-pair` ki pair ginti hai.
- **Agar `k` packets ka sabse bada OR chahiye to?** Packets jodne par OR sirf badhta hai, aur greedy check badal jaata hai: ek bit kisi bhi 1 packet se aa sakti hai, to top bit wale idea ko alag test chahiye. Ye mushkil problem hai; chhote `n` ke liye ye bitmask search ban jaata hai.
- **Agar bundle shelf par paas-paas ke `k` packets ka hona chahiye to?** Tab ye stretch problem hai: length `k` ki har window ka AND, sliding window me har bit ki ginti ke saath.
- **Agar codes 60 bits ke hon to?** Wahi loop bit 59 se, 64-bit numbers (`long long`, `long`) aur `1LL << b` ke saath.
- **Kya ye 30 chakkar se tez ho sakta hai?** Hall wali chaal se har chakkar sirf hall me bache codes padhta hai. Worst case me ye phir bhi `O(30 · n)` hai, jo fixed bit width ke liye pehle se linear hai.

**Revision card:** `b` 29 se 0 tak, `cand = ans | (1 << b)`; agar kam se kam `k` codes me `(v & cand) == cand`, to `ans = cand`; O(30 · n); kabhi bit akele check mat karo, kabhi sabse bade codes par bharosa mat karo.

**Jab ek oonchi bit saari neeche ki bits se zyada keemti ho, to jawab top bit se neeche tay karo, aur har nayi bit ko pehle rakhi bits ke saath test karo.**
