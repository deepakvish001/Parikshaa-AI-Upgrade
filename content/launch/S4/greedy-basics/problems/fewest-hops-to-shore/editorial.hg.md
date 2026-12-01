## Samasya

**`n` patthar ek line me nadi paar karte hain. Patthar `i` se tum aage `i + 1` se `i + a[i]` tak kisi bhi patthar par chhalaang laga sakte ho. Patthar 1 se shuru karke, patthar `n` tak sabse kam chhalaangein print karo, ya -1 agar wahan nahi pahuncha ja sakta.**

```
Input:
8
2 3 0 1 4 0 0 1

Output:
3
```

Raasta 1 → 2 → 5 → 8 3 chhalaangein leta hai: patthar 1 (number 2) patthar 2 tak pahunchta hai, patthar 2 (number 3) patthar 5 tak, aur patthar 5 (number 4) patthar 8 tak. 2 chhalaangon wala koi raasta nahi hai.

## Samasya samjho

Ye `stepping-stones-reach-end` ka bada bhai hai. Wahan sawaal tha "kya hum wahan pahunch bhi sakte hain?". Ab hume **sabse kam chhalaangein** bhi chahiye, aur isse badalta hai ki hume kya yaad rakhna hai.

Pehle shabd fix karte hain.

- **Ek chhalaang** patthar `i` se kisi bhi patthar `j` tak jaati hai jahan `i < j ≤ i + a[i]`. Patthar ka number **sabse lambi** chhalaang hai, akeli nahi. Chhoti chhalaang hamesha allowed hai.
- **0 wala patthar** dead end hai: tum us par khade ho sakte ho, par use chhod nahi sakte.
- **Aakhri patthar ka number kabhi maayne nahi rakhta.** Jab Chhotu patthar `n` par khada hai, kaam khatam.
- **Hum ginti print karte hain**, raasta nahi. Agar 2 raaston ko 3 chhalaangein chahiye, to jawab dono tarah 3 hai.

Ye Sample 1 0-based indexes ke saath hai, jaise code dekhega. Hum ye bhi likhte hain ki har patthar kitna door phenkta hai, `i + a[i]`:

| index i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| a[i] | 2 | 3 | 0 | 1 | 4 | 0 | 0 | 1 |
| i + a[i] | 2 | 4 | 2 | 4 | 8 | 5 | 6 | 8 |

Index 7 paar wala kinara hai. Raasta 0 → 1 → 4 → 7 Samasya wale section ka raasta hai, 0-based roop me.

Solution ka dhaancha, use jaanne se pehle:

```
read n and a[0..n-1] -> walk the stones once, counting hops layer by layer -> print the count or -1
```

### Input ke baare me sawaal

- Kitne patthar? **1 se 2 · 10^5 tak.**
- Number kitna bada? **0 se 10^6 tak.** Ye bache hue pattharon se bahut bada ho sakta hai; tab patthar seedha paar wale kinare tak pahunchta hai.
- Kya pehla patthar 0 ho sakta hai? **Haan.** Tab Chhotu hil nahi sakta, aur jawab -1 hai jab tak `n = 1` na ho.
- Kya peeche chhalaang laga sakte hain? **Nahi.** Har chhalaang kam se kam 1 patthar aage le jaati hai.

### Output ke baare me sawaal

- Agar `n = 1`? **0 print karo.** Chhotu pehle se paar wale kinare par khada hai.
- Agar patthar `n` pahunch se bahar hai? **-1 print karo.**
- Jawab kitna bada ho sakta hai? Zyada se zyada `n - 1`, jab har chhalaang sirf 1 patthar aage jaaye. Wo 2 · 10^5 se kam hai, to ginti ke liye `int` kaafi hai. Pahunch `i + a[i]` zyada se zyada lagbhag `2 · 10^5 + 10^6` hai, wo bhi aa jaati hai, par hamara code use phir bhi 64 bits me rakhta hai, to badi limit se nuksaan nahi hoga.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se hal karte hain.

**Example 1:** upar wala Sample 1, `a = 2 3 0 1 4 0 0 1` → `3`.

**Kyun ye example?** Patthar 1 se sabse badi chhalaang 0 par utarti hai. Jo rule "hamesha jitna ho sake utna door kudo" kehta hai wo turant atak jaata hai, jabki chhoti pehli chhalaang jawab tak le jaati hai. Isme aakhir ke paas 2 dead ends bhi hain (indexes 5 aur 6) jinhe sahi raasta kood kar paar karta hai.

**Example 2:** Sample 2, `a = 3 2 1 0 4` → `-1`.

**Kyun ye example?** Index 3 se pehle ka har patthar zyada se zyada index 3 tak pahunchta hai, aur index 3 par 0 hai. Ye ek deewar hai. Jawab -1 pehle patthar ke 0 se nahi aata, balki us 0 se jis par har raasta ko pair rakhna padta hai.

**Example 3:** Sample 3, `a = 2 1 1 0` → `2`.

**Kyun ye example?** Index 0 se hum index 1 ya index 2 tak pahunch sakte hain, aur dono par number 1 hai. Dono barabar lagte hain, par index 2 1 patthar aage phenkta hai, kyunki wo 1 patthar aage se shuru hota hai. Jo rule sirf pattharon ke numbers compare karta hai wo aise tie par galat chunta hai.

Chalo Example 1 haath se layers me hal karte hain. **Layer 0** wahan hai jahan se shuru karte hain: index 0. **Layer 1** har wo patthar hai jahan 1 chhalaang pahunchti hai: index 0 index 2 tak phenkta hai, to layer 1 indexes 1 aur 2 hai. **Layer 2** har naya patthar hai jahan layer 1 ka koi patthar pahunchta hai: index 1 4 tak phenkta hai, index 2 2 tak, to layer 2 indexes 3 aur 4 hai. **Layer 3**: index 3 4 tak phenkta hai, index 4 8 tak, to layer 3 indexes 5, 6 aur 7 hai. Index 7, paar wala kinara, layer 3 me hai. Jawab 3 hai.

Un layers ki shakal dekho: `{0}`, `{1, 2}`, `{3, 4}`, `{5, 6, 7}`. **Har layer padosi pattharon ka ek block hai, aur blocks bina gap ke ek ke baad ek aate hain.** Yahi mukhya observation hai, aur ye hamesha sach hai:

- Agar index `i` ka patthar index `j` tak pahunch sakta hai, to wo `i + 1` aur `j` ke beech ke har index tak bhi pahunch sakta hai, kyunki chhoti chhalaang hamesha allowed hai.
- To zyada se zyada `k` chhalaangon se pahunchne wale patthar theek indexes `0..end_k` hain, kisi `end_k` ke liye. Kabhi chhed nahi hote.
- Aur `end_{k+1}` `0..end_k` ke indexes `i` par `i + a[i]` ki sabse badi value hai (aakhri patthar par cap).

Observations:

- **Hume kabhi jaanna nahi padta ki kaunsa raasta use kiya.** Sirf ye ki current chhalaangein kitna door pahunchti hain.
- **Blocks sirf daayein badhte hain.** To baayein se daayein ek walk har block ko order me dekhta hai.
- **Agar block nahi badhta, to nadi band hai.** Agar `0..end_k` me sabse bada `i + a[i]` abhi bhi `end_k` hai, to aur chhalaangein madad nahi karti: -1 print karo.

**Pehle ek galat mod.** Zyaadatar log pehle ye greedy try karte hain: "har patthar se utna door kudo jitna wo patthar allow kare". Sahi lagta hai, kyunki hume kam chhalaangein chahiye, to har chhalaang lambi honi chahiye. Example 1 par ye index 0 se index 2 kudta hai, wahan 0 paata hai, aur -1 ke saath haar maan leta hai. **Par ye galat jawab deta hai!** Jawab 3 hai. Ek chhota counter-example: `a = 2 3 0 0 1` (5 patthar). Jitna ho sake utna door kudna index 2 (ek 0) par utarta hai, jabki 0 → 1 → 4 2 chhalaangein leta hai. **Seekh: lambi chhalaang tabhi achhi hai jab jis patthar par wo utre wo achha ho. Greedy ko chhalaang ko is baat se aankna chahiye ki wo aage kahan jaane deti hai, is baat se nahi ki wo kitni lambi hai.**

**Doosra galat mod.** Ek behtar koshish: "current patthar se pahunch me jo patthar sabse bada number rakhta hai, us par kudo". Ab hum ek kadam aage dekhte hain, jo fix jaisa lagta hai. Example 3 par index 0 se pahunch me index 1 (number 1) aur index 2 (number 1) hain. Tie hai; rule pehla leta hai, index 1. Index 1 se wo sirf index 2 tak pahunchta hai, aur wahan se index 3: 3 chhalaangein. **Par ye galat jawab deta hai!** 0 → 2 → 3 2 chhalaangein leta hai. Patthar ka number batata hai ki wo **jahan khada hai wahan se** kitna door phenkta hai, to sahi score `j + a[j]` hai, `a[j]` nahi. `a[j]` me tie par baad wala patthar hamesha 1 se jeetta hai. **Seekh: choices ko us cheez se compare karo jiski tumhe sach me parwah hai. Yahan wo hai sabse door ka index jahan agli chhalaang pahunch sakti hai.**

> **Note:** Dono galat greedy "theek lagte hain" aur kai random tests pass karte hain. Isiliye lesson kehta hai: greedy par bharosa karne se pehle ek chhota case banao jo uski kamzori par vaar kare. "Jitna door ho sake" ke liye, lambi chhalaang jahan utarti hai wahan 0 rakho. "Sabse bada number" ke liye, 2 numbers barabar karo.

### Brute force

Surakshit tareeka pattharon ko graph maanta hai: har chhalaang lambai 1 ka edge hai. Sabse kam chhalaangein ek shortest path hai, aur **breadth-first search** use dhoondhta hai. Ya, utna hi aasaan, pattharon par baayein se daayein chalo aur har chhalaang relax karo:

```
best[0] = 0, every other best[j] = infinity
for i = 0 .. n - 2:
    if best[i] is infinity: skip
    for j = i + 1 .. min(n - 1, i + a[i]):
        best[j] = min(best[j], best[i] + 1)
print best[n - 1], or -1 if it is infinity
```

Ye sahi hai kyunki har raasta daayein jaata hai, to jab loop me hum patthar `i` par pahunchte hain, `i` me aane wala har raasta pehle hi relax ho chuka hai aur `best[i]` final hai.

Kitna slow hai? Har patthar `a[i]` tak chhalaangein try karta hai. Jab numbers chhote hon to theek hai, par wo 10^6 tak jaate hain. Hamare sabse bade slow test me 1.3 · 10^5 patthar har ek aadhi nadi ya usse zyada phenkta hai, aur andar ka loop lagbhag **7.7 · 10^9** baar chalta hai. C++ version 1 second ki limit ke saamne kai seconds leta hai. Queue wala breadth-first search me bhi yahi dikkat hai: wo same pattharon ko kai alag shuruaati pattharon se dekhta hai.

Barbaadi kahan hai? Andar ka loop dekho: patthar `i` `j` ke poore block ke liye `best[j]` kam karta hai. Par ek layer ke saare pattharon ka `best` same hai. Same value ek block me baar-baar likhna theek wahi hai jisse layers wala idea bachata hai: hume sirf block ka **right end** chahiye.

### Optimal

Pattharon par ek baar chalo aur 3 numbers rakho:

- `jumps`: ab tak use hui chhalaangein.
- `end`: us block ka aakhri index jahan `jumps` chhalaangein pahunch sakti hain.
- `far`: ab tak dekhe har index par sabse bada `i + a[i]`, agle block ka end.

Har index `i` par (0 se `n - 2` tak):

1. `far = max(far, i + a[i])` update karo.
2. Agar `i == end`, to humne current block poora dekh liya, to hum jaante hain agla block kahan khatam hota hai. Agar `far <= i`, to kuch `i` ke aage nahi jaata: -1 print karo. Warna 1 aur chhalaang lo: `jumps += 1`, `end = far`. Agar `end >= n - 1`, to paar wala kinara naye block me hai: ruk jao.

Loop `n - 2` par kyun rokna? Kyunki aakhri patthar ka number maayne nahi rakhta, aur kyunki hume aakhri patthar **se** chhalaang nahi ginni. Yahi detail hamare ek galat solution ka bug hai.

Chalo Example 1 chalaate hain, `a = 2 3 0 1 4 0 0 1`:

| i | a[i] | i + a[i] | far | i == end? | jumps | end |
|---|---|---|---|---|---|---|
| start | - | - | 0 | - | 0 | 0 |
| 0 | 2 | 2 | 2 | yes | 1 | 2 |
| 1 | 3 | 4 | 4 | no | 1 | 2 |
| 2 | 0 | 2 | 4 | yes | 2 | 4 |
| 3 | 1 | 4 | 4 | no | 2 | 4 |
| 4 | 4 | 8 | 8 | yes | 3 | 8 |

`i = 4` ke baad `end = 8 ≥ 7`, to loop rukta hai aur 3 print karta hai. Index 2 dekho: wo 0 hai, par nuksaan nahi karta, kyunki `far` pehle se index 1 ki 4 tak ki pahunch yaad rakhta hai. Greedy kabhi kisi patthar par "khada" nahi hota; wo sirf poochta hai ki poora block kitna door pahunchta hai.

Example 2, `a = 3 2 1 0 4`: `i = 0` par `far = 3`, `i == end`, to `jumps = 1`, `end = 3`. `i = 1` par `far = 3`; `i = 2` par `far = 3`; `i = 3` par `far = max(3, 3 + 0) = 3` aur `i == end`. Ab `far <= i`: -1 print karo.

Example 3, `a = 2 1 1 0`: `i = 0` par `far = 2`, `jumps = 1`, `end = 2`. `i = 1` par `far = max(2, 2) = 2`. `i = 2` par `far = max(2, 3) = 3`, `i == end`, `jumps = 2`, `end = 3 ≥ 3`: 2 print karo. Index 1 aur index 2 ka number same tha, par `far` ne index 2 ki pahunch li kyunki usne `i + a[i]` use kiya.

**Doosra galat greedy, theek kiya hua.** Usme 1 cheez badlo: current patthar se, pahunch me us patthar `j` par kudo jiska `j + a[j]` sabse bada ho, aur agar paar wala kinara pehle se pahunch me hai, to wahan kudo. Ye version sahi hai, aur layer walk jitni hi chhalaangein ginta hai. Example 1 par index 0 se candidates index 1 (pahunch 4) aur index 2 (pahunch 2) hain, to wo index 1 par kudta hai. Index 1 se candidates indexes 2, 3 aur 4 hain, pahunch 2, 4 aur 8 ke saath, to wo index 4 par kudta hai, aur index 4 se paar wala kinara pahunch me hai: 3 chhalaangein. Phir layer walk kyun? Kyunki ye version har chhalaang ke baad pahunch ke patthar scan karta hai, aur agar har baar `i + 1` se scan kare to same pattharon ko baar-baar dekh sakta hai. Layer walk har patthar ko theek ek baar dekhta hai. Dono same idea hain: **sabse achha agla patthar wo hai jo sabse zyada nadi kholta hai.**

**Ye sahi kyun hai? "Stays ahead" argument.** Maan lo `end_k` `end` ki value hai jab greedy `k` chhalaangein gin chuka. Claim: **jis bhi patthar tak koi raasta `k` chhalaangon me pahunchta hai uska index zyada se zyada `end_k` hai, aur 0 se `end_k` tak har index zyada se zyada `k` chhalaangon me pahuncha ja sakta hai.**

- `k = 0` ke liye ye sach hai: sirf index 0, aur `end_0 = 0`.
- Maan lo ye `k` ke liye sach hai. `k + 1` chhalaangon wala koi bhi raasta lo. Uska `k`-th patthar kisi index `i ≤ end_k` par hai (`k` ke claim se), to uski aakhri chhalaang zyada se zyada `i + a[i] ≤ far` par utarti hai, aur us waqt `far` theek `end_{k+1}` hai. To `k + 1` chhalaangon wala koi raasta `end_{k+1}` ke aage nahi jaata. Greedy har raaste se **aage rehta hai**.
- Doosri disha me, jis index `i` ne `far` diya wo zyada se zyada `k` chhalaangon me pahuncha ja sakta hai, aur usse `i + a[i]` tak har index 1 chhalaang door hai. To `end_{k+1}` tak har index zyada se zyada `k + 1` chhalaangon me pahuncha ja sakta hai.

To pehla `k` jiske liye `end_k ≥ n - 1` theek sabse kam chhalaangein hai: kam chhalaangon se koi raasta paar wale kinare tak nahi pahunchta, aur `k` chhalaangon se koi raasta pahunchta hai. Aur agar block badhna band ho jaaye (`i == end` par `far <= i`), to claim se koi raasta kabhi `i` ke aage nahi jaata, to -1 sahi hai.

**Ek tasveer jo madad karti hai.** Breadth-first search ki layers ko nadi par bana hua socho. Aam graph me layers bikhre hue sets hain aur unhe rakhne ke liye queue chahiye. Yahan har layer ek thos block hai, to poori queue 2 numbers me simat jaati hai: current block kahan khatam hota hai (`end`) aur agla kahan (`far`). Greedy bina queue ka breadth-first search hai.

**C++.**

```cpp
long long jumps = 0, end = 0, far = 0;
for (int i = 0; i < n - 1; i++) {
    far = max(far, i + a[i]);
    if (i == end) {
        if (far <= i) { cout << -1 << '\n'; return 0; }
        jumps++;
        end = far;
        if (end >= n - 1) break;
    }
}
cout << jumps << '\n';
```

Is loop se pehle program `n == 1` par 0 print karke ruk jaata hai. `a` ek `vector<long long>` hai, to `i + a[i]` 64 bits me compute hota hai. `main` ke andar naam `end` theek hai; hum apne kisi function ka naam `end` nahi rakhte.

**Java.**

```java
long jumps = 0, end = 0, far = 0;
for (int i = 0; i < n - 1; i++) {
    far = Math.max(far, i + a[i]);
    if (i == end) {
        if (far <= i) { System.out.println(-1); return; }
        jumps++;
        end = far;
        if (end >= n - 1) break;
    }
}
System.out.println(jumps);
```

`a` ek `long[]` hai, to `i + a[i]` ek `long` hai, aur `i == end` ek `int` ko `long` se compare karta hai, jise Java surakshit tarike se widen karta hai.

**Complexity ke dabbe.** Relaxation `O(n · max a)` hai. Kya sort madad karega? Nahi: pattharon ko nadi ke order me rehna hai. Kya hum patthar chhod sakte hain? Nahi: koi bhi patthar wo bada number rakh sakta hai jo nadi kholta hai, to hume sab padhne honge. `O(n)` sabse achha mumkin hai, aur layer walk wahan pahunchta hai.

## Code likho

Likhne se pehle sanity checks:

- Kya `n = 1` sabse pehle handle hota hai, 0 print karke?
- Kya loop `i` ko 0 se `n - 2` tak chalata hai, `n - 1` tak nahi?
- Kya `far` `i == end` check se **pehle** update hota hai, taaki current patthar ki pahunch gine?
- Kya dead-end test `far <= i` hai, sirf `i == end` par check hota hai?
- Kya hum `end >= n - 1` hote hi rukte hain?
- Kya `i + a[i]` overflow se surakshit hai? Yahan wo zyada se zyada lagbhag 1.2 · 10^6 hai, to `int` bhi chalta, par 64 bits me kuch kharch nahi.

**Off-by-one ek tasveer me.** `a = 1 1 1 1 1` lo. Har block theek agle patthar par khatam hota hai: `end` 0, 1, 2, 3, 4 jaata hai, aur jawab 4 hai. Agar loop bina `break` ke `i = n - 1 = 4` tak chalta, to `i = 4` par phir `i == end` hota aur hum 5th chhalaang jodte, paar wale kinare **se** ek chhalaang. `end >= n - 1` par `break` aur bound `n - 1` dono ise rokte hain; hamare Java galat solution me dono nahi hain aur wo 5 print karta hai.

**Ek chhota stress test.** `n` 1 se 8 tak aur numbers 0 se 3 tak (bahut zeros, bahut dead ends) ke random arrays banao, layer walk ko upar wale relaxation se compare karo, aur pehle fark par ruko. Dono galat greedy kuch darjan koshishon me fail hote hain, aur off-by-one us pehle array par fail hota hai jiska aakhri block theek aakhri patthar par khatam ho.

[[code-tabs]]

C++, Java aur Python versions line by line same loop hain. C version `i + a[i]` `long long` me compute karta hai aur `far` ek `if` se update karta hai. JavaScript version loop ko ek chhote `solve()` function me lapet-ta hai taaki jaldi `return -1` kar sake; uske numbers plain `Number` hain, jo in values se bahut aage tak exact hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain aur `far`, `end` aur `jumps` ko badalte dekhte hain.

[[visual:far-bank-dry-run]]

Sabse door ki pahunch 2, 4, 4, 4, 8 jaati hai. Walk indexes 0, 2 aur 4 par chhalaang jodta hai, blocks `{0}`, `{1, 2}` aur `{3, 4}` ke end, aur 3rd chhalaang ke baad block index 8 tak pahunchta hai, index 7 ke paar wale kinare se aage.

**Time complexity:** `O(n)`. Har patthar ek baar dekha jaata hai, 1 `max` aur 1 comparison ke saath. 2 · 10^5 pattharon ke liye ye ek million steps se bahut kam hai, hamare sabse bade slow test par relaxation ke lagbhag 7.7 · 10^9 ke saamne.

**Space complexity:** input ke alawa `O(1)`: 3 numbers. Tum numbers ek-ek karke padh bhi sakte ho aur kabhi store na karo.

Dilchasp observations:

- **Lagaataar layers search ko ek sweep bana deti hain.** Aam tool breadth-first search hai; is graph ki khaas shakal (har patthar ek thos block tak pahunchta hai) 2 numbers ko queue ki jagah lene deti hai.
- **Choice ko is baat se aanko ki wo aage kya mumkin banati hai.** Dono galat greedy ne chhalaang ko kisi local cheez se score kiya (uski lambai, ya utarne wale patthar ka number); sahi score uske baad pahunchne wala sabse door index hai.
- **0 tab tak nuksaan nahi karta jab tak wo deewar na ho.** Zeros tabhi maayne rakhte hain jab block ka har patthar 0 se aage na pahunche.
- **Jawab -1 isi walk se tay hota hai.** Alag "kya pahunch sakte hain?" pass nahi chahiye: na badhne wala block hi saboot hai.
- **"Stays ahead" step-by-step greedy ka natural proof hai.** Har chhalaang ke baad greedy ki seema kisi bhi raaste jitni door hai.

Humne kaise test kiya:

- Breadth-first search wale brute force ne har chhota test check kiya.
- `n = 1` (0 ke saath aur number ke saath), pehle 0 ke saath `n = 2`, aur shuru me atakne wale cases edges check karte hain.
- Saare ones aur "exact" endings block end ko theek aakhri patthar par rakhte hain: wo 1 chhalaang zyada ginna pakadte hain.
- Pattern `2 3 0 0` dohraaya hua har baar jitna-door-ho-sake chhalaang ko 0 par bhejta hai.
- Pattern `2 1 1` dohraaya hua pahunch ke 2 pattharon ko unke number par tie karata hai: ye `a[j]` se chunna pakadta hai.
- Beech me zeros ki deewar, aur ek akela 0 jise ones ki line paar nahi kar sakti, bade inputs par -1 dete hain.
- 1.3 · 10^5 patthar jo har ek nadi ka zyaadatar hissa phenkte hain relaxation ko time se pakadte hain.

Aam galtiyan:

- Har patthar se jitna door ho sake utna kudna.
- Agla patthar `j + a[j]` ki jagah `a[j]` se chunna.
- Loop ko aakhri patthar tak chalana aur usse chhalaang ginna.
- `n = 1` (jawab 0) bhool jaana ya nadi band hone par ginti print karna.
- `far` ko `i == end` check ke baad update karna, jisse block khatam karne wale patthar ki pahunch kho jaati hai.
- Number ko exact chhalaang ki lambai samajhna, to `i` se sirf `i + a[i]` pahunch me hai. Statement har chhoti chhalaang bhi allow karta hai, aur unke bina layers thos blocks nahi rehti aur poora idea toot jaata hai.

Is chapter ke related problems: `stepping-stones-reach-end` (wahi patthar, par sirf "kya end tak pahunch sakte hain?"), `most-shows-one-hall` ("stays ahead" se prove hua ek aur greedy: sabse pehle khatam hone wali choice tumhe kisi bhi schedule se aage rakhti hai) aur `two-centre-exam-allotment` (iske badle exchange argument se prove hua greedy).

Interview follow-ups:

- **Kya tum sabse kam chhalaangon wala 1 raasta print kar sakte ho?** Jab `end` `far` par jaata hai, ye bhi yaad rakho ki kis index ne wo `far` diya. Wo indexes, pehle aur aakhri patthar ke saath, ek raasta banate hain.
- **Agar chhalaangein peeche bhi jaa sakein, kisi bhi taraf `a[i]` patthar tak?** Layers ab ek-tarfa blocks nahi rehti, to asli breadth-first search use karo, pehle se visited pattharon ko chhodne ki trick ke saath (jaise ek "next unvisited" pointer array) taaki wo tez rahe.
- **Agar har chhalaang ki cost uski lambai ho, aur hume sabse sasta raasta chahiye?** Tab chhalaangon ki ginti goal nahi hai, aur layer trick lagu nahi hoti; ye weights wala shortest-path problem hai.
- **Agar Chhotu zyada se zyada `k` dead-end pattharon par khada ho sake?** Ye state me ek dimension jodta hai, aur ye ek chhota dynamic programming problem ban jaata hai.
- **Agar bahut se sawaal alag shuruaati patthar poochein?** Har patthar ke liye agla block end sparse table (binary lifting) se pehle nikaal lo, phir har sawaal `O(log n)` me answer karo.

**Revision card:** `end` aur `far` rakho; `i == end` par, agar `far <= i` to -1 print karo, warna kudo aur `end = far` karo; `end ≥ n - 1` par ruko; `n = 1` → 0; `O(n)`; proof: `k` chhalaangon ke baad greedy ka block utna door pahunchta hai jitna koi bhi `k`-chhalaang raasta.

**Jab har choice ek thos block tak pahunche, to layers 2 numbers se gino: ye layer kahan khatam hoti hai aur agli kitni door pahunch sakti hai.**
