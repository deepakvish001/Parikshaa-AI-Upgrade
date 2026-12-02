## Samasya

**Playlist `a[1..n]` sirf shuru se chhoti ki ja sakti hai. Sabse chhota `k` dhoondho jisse `a[1..k]` hataane ke baad `a[k + 1..n]` me koi gaana do baar na ho. `t` playlists ka jawab do.**

```
Input:
2
7
3 1 4 1 5 9 2
4
7 7 7 7

Output:
2
3
```

Pehli playlist me gaana 1 jagah 2 aur 4 par hai. Agar sirf pehla gaana hataayein, to dono 1 abhi bhi hain. Agar pehle 2 gaane hataayein, to show `4 1 5 9 2` bajaata hai, sab alag. To `k = 2`. Doosri playlist me har gaana 7 hai, to sirf aakhri 7 reh sakta hai, aur `k = 3`.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki hataane ke baad kya bachta hai.

`a[1..k]` hataane se `a[k + 1..n]` bachta hai: **ek tukda jo hamesha aakhri gaane par khatam hota hai**. Aise tukde ko **suffix** kehte hain. To sawaal hai: **bina kisi gaane ke do baar wala sabse lamba suffix kaunsa hai?** Agar wo suffix jagah `k + 1` se shuru hota hai, to jawab `k` hai.

"Sabse lamba suffix" aur "sabse chhota `k`" ek kyun hain: chhota `k` zyada gaane rakhta hai, to lamba suffix rakhta hai. Hum jitna ho sake utna rakhna chahte hain, to humein sabse lamba suffix chahiye jo ab bhi accha ho.

Ek key property: **agar kisi suffix me dohraav nahi, to usse chhote har suffix me bhi dohraav nahi.** Chhota suffix wahi gaane hain jinme se kuch aage se hata diye gaye, aur gaane hataane se kabhi dohraav nahi banta. To acche suffix "kisi jagah se aage ke saare suffix" hain, aur dhoondhne ke liye ek seema hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> find the longest suffix with all songs different -> print n minus its length
```

### Input ke baare me sawaal

- Kitni playlists? **10^4 tak,** kul milaakar zyada se zyada 2 · 10^5 gaane.
- Gaanon ke number kitne bade? **1 se 10^9 tak.** Ye label hain: hum inhe sirf barabari ke liye compare karte hain, kabhi jodte nahi. To inhe 10^9 size ke array me index ki tarah use nahi kar sakte; humein set chahiye.
- Kya playlist me 1 gaana ho sakta hai? **Haan.** Tab kuch nahi dohraata aur jawab 0 hai.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Haan.** Sirf aakhri gaana rakhna hamesha kaam karta hai, to `k ≤ n - 1`.
- Kya ye 0 ho sakta hai? **Haan,** jab koi gaana nahi dohraata.
- Kya ye dohraaye gaanon ki ginti hai? **Nahi,** aur yahi mukhya jaal hai. Sirf aage ke gaane hat sakte hain, to aakhir ke paas ka 1 takraav lagbhag sab kuch bahar kar sakta hai.

> **Note:** "Sirf aage se hata sakte ho" (ya "sirf peeche se") kisi bhi subset ke sawaal ko suffixes (ya prefixes) ka sawaal bana deta hai. Zor se bolo ki operation ke baad kya bachta hai; yahan wo hamesha suffix hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `3 1 4 1 5 9 2` → 2.

**Kyun ye example?** Isme theek 1 dohraaya gaana hai, 1, aur jawab hai "pehli copy tak hatao". Ye wo case hai jahan jaldi wala idea aur sahi idea mel khaate hain, to shuru karne ki acchi jagah hai par rukne ki nahi.

**Example 2:** `5 2 5 2 5 2` → 4.

**Kyun ye example?** 2 gaane baari-baari aate hain. Aakhri 2 gaane `5 2` theek hain, par `2 5 2` me 2 do baar hai. To sirf 2 gaane reh sakte hain, aur 4 jaane chahiye. "Kitne gaane extra hain" ginna yahan bhi 6 - 2 = 4 deta hai, to ye abhi farak nahi dikhata.

**Example 3:** `6 1 6 2 2` → 4.

**Kyun ye example?** Aakhri 2 gaane barabar hain. To length 2 ka suffix bhi bura hai, aur sirf bilkul aakhri gaana reh sakta hai: 4 jaate hain. Par sirf 2 gaane "extra" hain (5 me 3 alag gaane hain). Jo hal `n - distinct` print karta hai wo 2 kehta hai. Ye "pehle dohraane wale gaane tak hatao" ko bhi todta hai: pehla aisa gaana jagah 1 wala 6 hai, aur use hataane se `1 6 2 2` bachta hai, jisme 2 abhi bhi do baar hai.

Chalo Example 1 par index 0 se shuru karte hain par ulta padhte hain, aakhri gaane se, kyunki har suffix wahin khatam hota hai:

- index 6, gaana 2: naya. Ab tak rakhe: {2}.
- index 5, gaana 9: naya. Rakhe: {2, 9}.
- index 4, gaana 5: naya. Rakhe: {2, 9, 5}.
- index 3, gaana 1: naya. Rakhe: {2, 9, 5, 1}.
- index 2, gaana 4: naya. Rakhe: {2, 9, 5, 1, 4}.
- index 1, gaana 1: **pehle se rakha.** Suffix index 1 ko shaamil karne tak nahi badh sakta. To index 0 aur 1 jaane chahiye: `k = 2`.

Observations:

- **Jo bachta hai wo suffix hai,** aur acche suffix theek wahi hain jo kisi jagah se aage hain.
- **Aakhir se padhte hue suffix har baar 1 gaana badhta hai,** aur use us pehle gaane par rukna padta hai jo pehle se usme hai.
- **Humein tez "kya ye gaana pehle se rakha hai?" chahiye.** Ye hash set (ya tree set) ka kaam hai.
- **Gaanon ke number 10^9 tak hain,** to gaane ke number se index hone wala array bahut bada hoga.

### Brute force

Seedha tareeka har `k` ko 0 se upar aazmata hai aur check karta hai ki baaki me dohraav hai ya nahi.

```
for k = 0, 1, 2, ...:
    if the songs a[k+1..n] are all different: print k, stop
```

Baaki ke liye "sab alag" check set ke saath O(n - k) me ho sakta hai. Ye saaf taur par sahi hai: ye pehla `k` lautaata hai jo kaam kare, jo sabse chhota hai.

Kitna slow hai? Sabse bure case me, jaise `1 2 3 ... (n-1) (n-1)`, `n - 1` tak har `k` fail hota hai, to hum `n + (n - 1) + ... + 1`, lagbhag `n^2 / 2` kadam karte hain. `n = 2 · 10^5` ke liye ye **2 · 10^10** kadam hain. C++ me bhi ye 1 second se bahut aage hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Jab brute force `k = 0, 1, 2, ...` aazmaata hai aur `k` badhne ke saath check **aasaan** hota jaata hai (chhota suffix acche hone ke zyada chance rakhta hai), to aksar doosri taraf se 1 pass me seema dhoondhne ka tareeka hota hai. Us sire se chalo jo har candidate share karta hai.

### Optimal

Har candidate suffix aakhri gaane par khatam hota hai. To wahin se shuru karo aur suffix ko baayen badhao, har baar 1 gaana, uske gaane ek set me rakhte hue:

```
kept = empty set
k = 0
for i = n-1 down to 0:          (0-based)
    if a[i] in kept:
        k = i + 1               (a[0..i] must go: i + 1 songs)
        stop
    add a[i] to kept
print k
```

Agar loop kabhi nahi rukta, to har gaana alag hai, aur `k` 0 rehta hai.

`i + 1` kyun? 0-based indexes me jo suffix bachta hai wo `a[i + 1..n - 1]` hai. Hataaye gaane `a[0..i]` hain, jo `i + 1` gaane hain. 1-based me takraav jagah `i + 1` par hai, aur jagah 1 se `i + 1` tak ke gaane jaate hain. Dono nazariye `i + 1` dete hain.

Ye sahi kyun hai? Jab loop index `i` par pahunchta hai aur `a[i]` naya hai, to suffix `a[i..n - 1]` me dohraav nahi: ye pichhla accha suffix plus 1 naya gaana hai. Jab `a[i]` pehle se set me hai, to suffix `a[i..n - 1]` me `a[i]` do baar hai, to wo bura hai, aur har lamba suffix bhi (sabme wo hai). To `a[i + 1..n - 1]` sabse lamba accha suffix hai, aur `k = i + 1`.

Chalo Example 3, `6 1 6 2 2`, chalaate hain:

- index 4, gaana 2: naya. Rakhe {2}.
- index 3, gaana 2: pehle se rakha. `k = 3 + 1 = 4`. Ruko.

Hum 4 print karte hain. Dekho loop kitni jaldi ruka: usne 6 ko dekha bhi nahi. 6 ka joda maayne nahi rakhta, kyunki 2 ka takraav pehle hi index 4 se pehle ka sab bahar kar deta hai.

Aur Example 2, `5 2 5 2 5 2`:

- index 5, gaana 2: naya. Rakhe {2}.
- index 4, gaana 5: naya. Rakhe {2, 5}.
- index 3, gaana 2: pehle se rakha. `k = 4`.

Hum 4 print karte hain.

Ek aur run, `1 2 1 2` par, wo case jo jaldi wala idea todta hai:

- index 3, gaana 2: naya. Rakhe {2}.
- index 2, gaana 1: naya. Rakhe {2, 1}.
- index 1, gaana 2: pehle se rakha. `k = 2`.

Suffix `1 2` bachta hai, aur pehle 2 gaane jaate hain. Dekho kis takraav ne chaal roki: index 1 aur 3 wale 2 ke jode ne, index 0 aur 2 wale 1 ke jode ne nahi. 1 ka joda pehle shuru hota hai, to baayen se daayen padhne wala use pehle dekhta hai, par 2 ka joda bilkul aakhir par khatam hota hai, aur wahi joda tay karta hai ki kitna jaana chahiye. Aakhir se padhna tay karne wale takraav se jaan-boojhkar pehle milta hai.

Loop ko bina kisi dohraav wali playlist par bhi check karna faaydemand hai, jaise `8 7 6 5`. Chaal 5, 6, 7 aur 8 jodti hai, loop bina `break` ke khatam hota hai, aur `k` apni shuruaati value 0 rakhta hai. Isiliye `k` ko 0 se shuru hona chahiye, `n` ya -1 jaisi kisi value se nahi: "koi takraav nahi" wala case seedha shuruaati value se print hota hai.

Ab lalchaane wale galat mod.

Pehla hai sirf pehla dohraav theek karna. Koi sochta hai: "pehla gaana dhoondho jo baad me phir aata hai, uske tak sab hatao". Example 1 par wo jagah 2 wala 1 hai, aur jawab 2 sahi hai. `1 2 1 2` par ye sirf pehla 1 hataata hai aur 1 print karta hai, par `2 1 2` me 2 abhi bhi do baar hai. **Par ye galat jawab deta hai!** Pehla dohraaya gaana akela takraav nahi; ek aur joda aage daayen baitha ho sakta hai. Seekh: seema **aakhir ke sabse paas wala** takraav tay karta hai, aur aakhir se padhna theek wahi pehle dhoondhta hai.

Doosra galat mod hai `n - distinct`, yaani `n` minus alag gaanon ki ginti. Ye ek alag sawaal ka jawab hai: "**kahin se bhi** sabse kam gaane hatao". Example 3 par ye 2 deta hai, par sirf aage ke gaane hat sakte hain, aur aakhir ke 2 barabar gaane 4 ko bahar karte hain. Seekh: operation bache hue ka shape tay karta hai. Yahan shape suffix hai, aur gaane ginna shape ko ignore karta hai.

Teesra galat mod `t` playlists ke baare me hai. Java me set ko `static` field banana natural lagta hai taaki "wo sirf ek baar bane". Par tab doosri playlist apne set me pehli ke saare gaanon ke saath shuru hoti hai, aur aise dohraav "dhoondh" leti hai jo playlist me hain hi nahi. Ya to set playlists ke loop ke andar banao, ya har ek ki shuruaat me `clear()` call karo.

**C++: `set<long long>` ke saath aakhir se padho.**

```cpp
set<long long> kept;
int cut = 0;
for (int i = n - 1; i >= 0; i--) {
    if (kept.count(a[i])) {
        cut = i + 1;
        break;
    }
    kept.insert(a[i]);
}
cout << cut << "\n";
```

`set` ek balanced tree hai, har kadam O(log n), numbers kuch bhi hon. Default hash wala `unordered_set` aam taur par tez hota, par dushman ke chune numbers ke saath use bahut slow kiya ja sakta hai; ye hashing pitfalls chapter ka anti-hash jaal hai. Agar hash ki speed chahiye, to random custom hash jodo.

**Java: wahi `HashSet<Long>` ke saath.**

```java
HashSet<Long> kept = new HashSet<>();
int cut = 0;
for (int i = n - 1; i >= 0; i--) {
    if (kept.contains(a[i])) {
        cut = i + 1;
        break;
    }
    kept.add(a[i]);
}
out.append(cut).append('\n');
```

Set playlists ke loop ke andar banta hai, to har playlist khaali shuru hoti hai. Java ke `HashMap` aur `HashSet` takraane wali keys ki lambi chain ko tree me badal dete hain, to buri keys bhi har kadam O(log n) par rehti hain.

## Code likho

Agar ulti chaal saaf hai, to code kuch lines ka hai. Pehle sanity checks:

- Kya loop aakhri index se 0 tak chalta hai?
- Kya jawab set me pehle se maujood pehle gaane par `i + 1` (0-based) hai, aur na ho to 0?
- Kya har playlist ke liye set naya hai?
- Kya loop pehle dohraav par rukta hai, chalte rehkar jawab ko chhote index se overwrite karne ki jagah?
- Kya gaanon ke number aise type me hain jo 10^9 rakh sake? (`int` kaafi hai, par `long` se nuksaan nahi.)

[[code-tabs]]

Python, C++, Java aur JavaScript set ke saath aakhir se chalte hain. C program random multiplier wali chhoti open-addressing hash table use karta hai; wo table saaf karne ki jagah har slot par playlist ka number likhta hai, taaki 10^4 playlists har baar 2^19 slots saaf karne ki keemat na chukaayein.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur rakhe hisse ko aakhir se badhta dekhte hain.

[[visual:playlist-dry-run]]

Pehli playlist me gaane 2, 9, 5, 1 aur 4 naye hain; phir index 1 wala 1 pehle se rakha hai, to 2 gaane jaate hain. Doosri playlist me aakhri 7 rakha jaata hai aur agla 7 chaal rok deta hai: 3 gaane jaate hain.

**Time complexity:** hash set ke saath har playlist par expected O(n), tree set ke saath O(n log n). Saari playlists par ye lagbhag 2 · 10^5 set kadam hain. Brute force ko sabse bure case me lagbhag 2 · 10^10 kadam chahiye.

**Space complexity:** set ke liye O(n).

Dilchasp observations:

- **"Sirf aage se hatao" ka matlab "suffix rakho".** Pehle bache hue ka shape naam do.
- **Acche suffix chhota karne par acche rehte hain,** to ek hi seema hai, jo aakhir se 1 pass me milti hai.
- **Aakhir ke sabse paas wala takraav jawab tay karta hai.** Wo mil jaaye to baayen ke takraav maayne nahi rakhte.
- **Set "pehle dekha?" 1 kadam me batata hai.** 10^9 tak ke gaanon ke number seedha array mana karte hain.
- **Kai playlists matlab kai naye sets.** Jo state 1 case ki hai wo case loop ke andar banti hai.

Humne kaise test kiya:

- Brute force, har `k` aazmaakar, har chhota test check karta hai.
- `1 2 1 2` jaise tests "sirf pehla dohraav" wala khayal pakadte hain.
- Jin tests me aakhri 2 gaane barabar hain wo `n - distinct` pakadte hain.
- Gaane share karne wali hazaaron chhoti playlists wale tests saaf na hone wala set pakadte hain.
- Bina dohraav, bilkul aage dohraav, aur 10^9 ke paas numbers wali lambi playlists speed aur 0 jawab check karti hain.

Aam galtiyan:

- Sirf pehla dohraav theek karna.
- `n - distinct` print karna, jo "kahin se bhi hatao" ka jawab hai.
- `i + 1` ki jagah `i` print karna, seema me off-by-one.
- Saari playlists me 1 set share karna.
- Dushman ke numbers par default hash wala `unordered_set`, S4 ki 10 aam galtiyon ka anti-hash item (hash set tricks aur hashing pitfalls chapters).

Is ladder ke related problems: `distinct-kite-counts` (ek aur "sabko alag banao" problem, jahan gaanon ki jagah counts kaate jaate hain), `letter-block-swaps` (operation jo bachaata hai usse bana check), aur `same-slope-saplings` (ek map jo ginta hai ki koi value kitni baar dikhi).

Interview follow-ups:

- **Agar dono siron se hata sako?** Tab jo bachta hai wo koi bhi lagaatar tukda hai, aur sawaal hai bina dohraav ka sabse lamba tukda. Iske liye saath chalne wale 2 pointers chahiye, doosre chapter ka sliding window idea.
- **Agar aage se hata sako, aur playlist aakhir me badhti rahe (ek stream)?** Map me har gaane ki aakhri jagah rakho, aur acche suffix ki shuruaat rakho; jab naya gaana shuruaat par ya uske baad aakhri baar dikha ho, to shuruaat ko theek uske aage le jaao.
- **Agar har gaana zyada se zyada do baar aa sake?** Set ki jagah gaane se ginti ka map use karo, aur us pehle gaane par ruko jiski ginti 3 ho jaaye.
- **Agar hataaye gaane batane hon?** Wo `a[1..k]` hain; `k` pata ho to unhe print karna aasaan hai.

**Revision card:** sirf aage wale ja sakte hain, to suffix bachta hai; set ke saath aakhir se chalo; index `i` par set me pehle se maujood pehla gaana `k = i + 1` deta hai, nahi to 0; har case me naya set.

**Jab operation sirf ek sira kaat sake, jawab doosre sire par rehta hai: wahan se chalo, aur pehla takraav batata hai ki kahan kaatna hai.**
