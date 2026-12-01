## Samasya

**2 conveyor belts parcels ko 1 packing station tak laate hain. Station hamesha wo waiting parcel leta hai jo sabse pehle aaya (tie par belt 1 pehle), kuch na aaya ho to wait karta hai, aur size `s` ke parcel par `s` seconds lagata hai. Har parcel ka finish time aur station ke idle baithne ka sabse lamba stretch print karo.**

```
Input:
3 2
0 4
2 1
5 3
1 2
0 5

Output:
4
12
15
6
11
0
```

Belt 1 ke parcels time 0, 2 aur 7 par aate hain: har line same belt ke pichhle parcel ke baad ka gap `d` aur packing time `s` deti hai. Belt 2 ke dono parcels time 1 par aate hain. Station belt 1 ka pehla parcel 0 se 4 tak pack karta hai. Time 4 par 3 parcels wait kar rahe hain: belt 1 ka doosra (2 par aaya) aur belt 2 ke 2 parcels (1 par aaye). Sabse pehle aane wale jeet-te hain, to belt 2 ke parcels aage jaate hain, 4 se 6 aur 6 se 11. Phir belt 1 ka doosra parcel, 11 se 12, aur uska teesra, 12 se 15. Station kabhi idle nahi tha, to aakhri line 0 hai.

Ye rules ke saaf set wala simulation hai. Har rule code ki 1 line hai, par har ek ko thoda galat karna aasaan hai: tie rule, wait rule, output ka order, aur numbers ka size. Aur ek speed trap hai: seedha "agla parcel dhoondhne ke liye har parcel dekho" quadratic hai.

## Samasya samjho

Seedha code par mat kudo. Pehle statement ko ek checklist ki tarah likhte hain.

1. Parcel ka arrival time uske belt ke gaps `d` ka jod hai, uski apni line tak aur usko milakar. To belt 1 ke parcels order me aate hain, aur belt 2 ke bhi.
2. Station time 0 par free hai.
3. Jab bhi station free ho, wo un parcels ko dekhta hai jo **aa chuke** hain aur abhi pack nahi hue. Wo us parcel ko leta hai jo **sabse pehle** aaya.
4. Agar belt 1 ka parcel aur belt 2 ka parcel same moment par aaye, belt 1 wala pehle jaata hai. 1 belt par, parcels apne input order me jaate hain.
5. Agar abhi tak koi parcel nahi aaya, station agla parcel aane tak **idle** rehta hai. Phir wo rules 3 aur 4 lagata hai.
6. Jo parcel time `b` par size `s` ke saath shuru hota hai, wo `b + s` par khatam hota hai, aur station us moment phir free hai.
7. Finish times input order me print karo: pehle belt 1 ke parcels, phir belt 2 ke. Phir time 0 aur aakhri finish ke beech ka sabse lamba idle stretch print karo, ya 0 agar station kabhi idle nahi tha.

> **Note:** Rule 7 input order maangta hai, packing order nahi. Sample me, belt 2 ke parcels belt 1 ke doosre parcel se pehle pack hote hain, par wo belt 1 ke saare parcels ke baad print hote hain. To hume har parcel ka finish time uske apne slot me yaad rakhna hai, chalte-chalte print nahi karna.

### Input ke baare me sawaal

- Kitne parcels? **Kul 10^5 tak,** aur 1 belt par bilkul koi nahi ho sakta (`n1 = 0` ya `n2 = 0`). To code ko khaali belt sambhalna hai, aur total O(n²) scan ke liye bahut bada hai.
- Numbers kitne bade hain? **Gap 10^12 tak, size 10^9 tak.** Arrival time 10^5 gaps tak ka jod hai, to wo 10^17 tak pahunch sakta hai. Finish time 10^5 sizes tak aur jodta hai. Dono ko C++ me `long long` aur Java me `long` chahiye. Ek akela gap bhi `int` me nahi aata.
- Kya gap 0 ho sakta hai? **Haan.** Tab same belt par 2 parcels same moment par aate hain, aur rule 4 kehta hai wo input order me jaate hain.

### Output ke baare me sawaal

- Kitni lines? **`n1 + n2 + 1`.**
- Sabse lamba idle stretch kitna bada ho sakta hai? **Zyada se zyada 1 gap,** to 10^12 tak. Phir bhi `int` ki capacity se zyada.
- Kya jawab unique hai? **Haan.** Har free moment par rules 3 se 5 theek 1 parcel chunte hain, to poora schedule tay hai.

### State

Har moment par hume kya jaanna hai?

- `cur`: wo time jab station agli baar free hai.
- Har belt ke liye, pehla parcel jo abhi pack nahi hua. Inhe **fronts** kaho, positions `i` aur `j` par.
- `longest`: ab tak ka sabse lamba idle stretch.
- Har parcel ka finish time, uske apne slot me.

Kya ye sach me kaafi hai? Hume abhi dikhana hai ki sirf 2 fronts matter karte hain. Ye is problem ka key fact hai, aur agla hissa ise prove karta hai.

### Statement se corner cases

Koi bhi code likhne se pehle, un inputs ki list banate hain jahan laaparwah loop toot sakta hai:

- **1 belt khaali hai.** Tab har parcel doosre belt se aata hai, aur code ko khaali belt ka front kabhi nahi padhna chahiye.
- **0 ka gap.** Same belt par 2 parcels same moment par aate hain. Wo input order me jaate hain.
- **Pehla gap 0 nahi hai.** Station time 0 se pehle arrival tak idle hai, aur wo stretch ginta hai.
- **Dono belts par barabar arrivals.** Belt 1 pehle jaata hai, har baar.
- **Ek parcel jo station free hone ke bahut baad aata hai.** Clock ko uske arrival tak jump karna hai.
- **Kul sirf 1 parcel.** Uska finish time uska arrival plus uska size hai, aur idle stretch uska arrival hai.

## Hal tak pahuncho

Chhote cases haath se chalate hain.

**Example 1:** upar wala sample.

Time 4 par station free hai aur 3 parcels wait kar rahe hain: belt 1 ka doosra, jo 2 par aaya, aur belt 2 ke 2 parcels, jo 1 par aaye. Rule 3 arrival 1 chunta hai, to belt 2 ka parcel. Rule 4 kehta hai belt 2 ke parcels input order me jaate hain, to pehla wala.

**Kyun ye example?** Ye dikhata hai ki station sirf belts ko baari-baari nahi leta, aur pehle belt 1 khaali nahi karta. Wo arrival time se chalta hai. Belt 2 lagaatar 2 parcels bhejta hai jabki belt 1 wait karta hai, kyunki wo pehle aaye.

**Example 2:**

```
2 2
3 5
0 1
3 2
0 7
```

Saare 4 parcels time 3 par aate hain. Belt 1 ke sizes 5 aur 1 hain, belt 2 ke 2 aur 7. Station 0 se 3 tak idle hai. Phir tie rule kehta hai belt 1 pehle: uske parcels 3 se 8 aur 8 se 9. Phir belt 2 ke: 9 se 11 aur 11 se 18. Output 8, 9, 11, 18 aur sabse lamba idle stretch, 3.

**Kyun ye example?** Sab kuch tie hai, to rule 4 poora order tay karta hai. Agar tie par belt 2 pehle jaata, to finish times 17, 18, 5 aur 12 hote: har line galat. Bilkul shuruaat ka idle stretch bhi ginta hai.

**Example 3:**

```
0 3
1000000000000 1000000000
1000000000000 1000000000
0 1
```

Belt 1 khaali hai. Belt 2 ke parcels 10^12, 2 · 10^12 aur 2 · 10^12 par aate hain. Station 10^12 seconds wait karta hai, pehla parcel 1001000000000 tak pack karta hai, phir 2 · 10^12 tak wait karta hai, doosra 2001000000000 tak pack karta hai, aur phir teesra 2001000000001 tak. Sabse lamba idle stretch pehla wala hai, 10^12.

**Kyun ye example?** Ek khaali belt, `int` se bahut aage ke numbers, aur idle stretches. Station ko apna clock har arrival tak aage jump karna hai. Jo solution sirf sizes jodta hai wo pehla finish time 1000000000 print karega, jaise parcel aane se pehle hi pack ho gaya.

**Example 4:**

```
3 2
2 3
1 2
6 1
4 1
5 2
```

Belt 1 ke parcels 2, 3 aur 9 par aate hain. Belt 2 ke 4 aur 9 par.

| free kab | fronts (arrival) | leta hai | idle | pack | finish |
|---|---|---|---|---|---|
| 0 | belt 1: 2, belt 2: 4 | belt 1 | 2 | 2 se 5 | 5 |
| 5 | belt 1: 3, belt 2: 4 | belt 1 | 0 | 5 se 7 | 7 |
| 7 | belt 1: 9, belt 2: 4 | belt 2 | 0 | 7 se 8 | 8 |
| 8 | belt 1: 9, belt 2: 9 | belt 1 (tie) | 1 | 9 se 10 | 10 |
| 10 | belt 2: 9 | belt 2 | 0 | 10 se 12 | 12 |

Output 5, 7, 10, 8, 12 aur sabse lamba idle stretch, 2.

**Kyun ye example?** Isme sab kuch thoda-thoda hai: shuruaat me idle, ek parcel jo 1 belt par wait karta hai jabki doosre belt ka front purana hai, idle stretch ke baad ek tie, aur ek belt jo pehle khatam hota hai.

Hum kya notice karte hain?

- **Station ne hamesha 2 fronts me se 1 liya.** Kabhi belt par peeche ka parcel nahi.
- **Chunaav sirf fronts ke arrival times par depend karta tha,** kabhi sizes ya `cur` par nahi.
- **Idle stretches theek wo moments hain jab chuna gaya parcel `cur` ke baad aaya.**

### Sirf fronts kyun matter karte hain

Pehle 2 observations prove karte hain, kyunki fast solution unhi par tika hai.

Har belt par, arrival times kabhi kam nahi hote, kyunki har gap kam se kam 0 hai. To har belt par, front ka arrival us belt ke bache saare parcels me sabse pehla hai, aur rule 4 kehta hai tie par wo apne belt ke baaki parcels se pehle jaata hai. To rules 3 aur 4 se chuna gaya parcel hamesha 2 fronts me se 1 hai.

Ab kaunsa front? Maan lo station time `cur` par free hai.

- Agar dono fronts aa chuke hain, rule 3 pehle wala leta hai, aur rule 4 tie par belt 1.
- Agar sirf 1 front aaya hai, wo use leta hai. Uska arrival zyada se zyada `cur` hai, aur doosre front ka arrival `cur` ke baad, to wo bhi pehle wala front hai.
- Agar koi nahi aaya, station pehle arrival ka wait karta hai, jo pehle wala front hai, aur tie par dono saath aate hain aur belt 1 pehle jaata hai.

Har case me station **chhote arrival time wala front leta hai, tie par belt 1**. Sizes aur `cur` chunaav me kabhi nahi aate. To packing order bas 2 belts ko arrival time se merge karna hai, jaise merge sort 2 sorted lists merge karta hai, ties belt 1 ko.

### Brute force

Theek wahi karo jo statement kehta hai, bina kisi insight ke:

```
now = 0
while some parcel is unpacked:
    waiting = all unpacked parcels with arrival <= now
    if waiting is empty:
        next = smallest arrival among unpacked parcels
        longest = max(longest, next - now)
        now = next
        continue
    p = the waiting parcel with the smallest (arrival, belt, position)
    now = now + size of p
    finish of p = now
```

Ye sahi kyun hai? Ye rules 3 se 6 hain, shabd ba shabd. Key `(arrival, belt, position)` rule 4 hai: sabse pehla arrival pehle, phir belt 2 se pehle belt 1, phir belt par input order.

Kitna fast hai? Har pick saare `n` parcels scan karta hai, aur `n` picks hain. `n = 10^5` ke liye ye lagbhag 10^10 steps hain. Har pick ke liye saare parcels scan karne wala C++ version hamare sabse bade tests par lagbhag 6.5 seconds le gaya, 1 second ki limit ke saamne. Phir bhi ye chhote tests ke liye perfect checker hai, aur hamara brute force theek yahi hai.

### Optimal

Ab merge use karo. 2 pointers rakho, belt 1 par `i` aur belt 2 par `j`, dono 0 se shuru. Jab tak dono belts khaali na ho jaayein, repeat karo:

1. Belt chuno. Belt 1 agar belt 2 khaali hai, ya agar belt 1 khaali nahi hai aur `arr1[i] <= arr2[j]`. Warna belt 2.
2. `start = max(cur, chune gaye front ka arrival)`.
3. `idle = start - cur`. Agar ye `longest` se bada hai, to store karo.
4. `cur = start + size`. `cur` ko chune gaye parcel ke finish time ki tarah store karo, aur us belt ka pointer 1 aage badhao.

Step 1 ka `<=` tie rule hai. Step 2 ka `max` wait rule hai. Step 3 idle rule hai. Step 4 packing rule hai. Statement ki har checklist line code ki 1 line hai.

Hum step 1 ko saaf naam wale chhote helper ki tarah likhte hain, `belt1Next(i, j)`, taaki khaali belt ke checks 1 jagah rahein:

```
belt1Next(i, j):
    if i == n1: return false      // belt 1 is empty
    if j == n2: return true       // belt 2 is empty
    return arr1[i] <= arr2[j]     // ties go to belt 1
```

Ye sahi kyun hai? Upar ka proof dikhata hai ki agla pack hone wala parcel hamesha step 1 me chuna gaya front hai. Wo parcel diya hone par, steps 2 se 4 theek rules 5 aur 6 hain: station tab shuru karta hai jab wo free ho aur parcel wahan ho, jo 2 moments me se baad wala hai, aur unke beech ka koi bhi gap idle time hai. Parcels par induction se, har finish time aur har idle stretch wahi hai jo statement batata hai.

Kitna fast hai? Har loop 1 parcel pack karta hai aur O(1) kaam karta hai. To ye O(n1 + n2) hai, sabse bade test ke liye lagbhag 10^5 steps.

Loop se Example 2 check karte hain. `cur = 0`. Dono fronts 3 par aate hain, `3 <= 3`, to belt 1. `start = max(0, 3) = 3`, idle 3, `cur = 8`. Fronts phir 3 aur 3, belt 1: `start = 8`, idle 0, `cur = 9`. Belt 1 khaali hai, to belt 2: `start = 9`, `cur = 11`. Phir `start = 11`, `cur = 18`. Output 8, 9, 11, 18 aur 3.

> **Note:** Arrival times padhte waqt hi ban sakte hain, har belt ke running sum se. Belt 2 ki lines se pehle sum ko 0 par reset karo. Reset bhoolne par belt 2 ke parcels aise aate hain jaise belt 2 belt 1 ke aakhri parcel ke baad shuru hua ho.

### Saare parcels sort hi kyun na kar dein?

Kyunki order "arrival time se, phir belt 2 se pehle belt 1, phir input order" hai, ek aur sahi tareeka hai saare parcels ko 1 list me rakhkar key `(arrival, belt, position)` se sort karna. Phir sorted list par wahi 3 lines chalao: `start = max(cur, arrival)`, idle, `cur = start + size`. Ye O(n log n) hai, jo 10^5 parcels ke liye bhi kaafi fast hai.

Key me saare 3 hisse hone chahiye. Agar tum sirf arrival se unstable sort karte ho, jaise C++ `std::sort`, to same arrival wale 2 parcels kisi bhi order me nikal sakte hain, aur tie rule kho jaata hai. Sirf arrival par `std::stable_sort` ties par input order rakhta hai, par sirf tab jab list me belt 1 ke parcels belt 2 ke parcels se pehle rakhe gaye hon. Java ka objects ke array par `Arrays.sort` bhi stable hai, to wahan bhi yahi shart lagti hai. Stability par bharosa karne se behtar hai poora rule key me daalna, kyunki code ko aage edit karne wale ko shayad pata na ho ki list ka order matter karta hai.

Merge yahi kaam O(n) me karta hai, bina extra list aur bina sort ke. Dono belts pehle se sorted hain, to sort sirf wo kaam dohraayega jo input ne hamare liye pehle hi kar diya.

### Lalchane wala galat raasta: `<=` ki jagah `<`

Merge step 2 arrival times compare karta hai. `arr1[i] < arr2[j]` likha ho to ye natural padhta hai: "belt 1 lo agar uska parcel pehle aaya". Par tie par `<` false hai, aur belt 2 pehle jaata hai.

**Lekin ye galat jawab deta hai!** Example 2 me har arrival tie hai. `<` ke saath, belt 2 ke parcels pehle jaate hain: 3 se 5 aur 5 se 12, phir belt 1 ke: 12 se 17 aur 17 se 18. Output 17, 18, 5, 12 ban jaata hai, aur saare 4 finish times galat hain. Ties rare nahi hain: alag belts par same arrival wale koi bhi 2 parcels inhe banate hain, aur hamare tests jaan-boojhkar 1 belt ke gaps doosre par copy karte hain.

> **Note:** Simulation ke har comparison ke liye poochho "barabar hone par kya hota hai?" aur statement me wo sentence dhoondho jo iska jawab deta hai. Yahan wo rule 4 hai: belt 1 pehle. Wo `<=` hai, `<` nahi.

### Baaki galat raaste

**Galat raasta 2: clock kabhi wait nahi karta.** `cur = max(cur, arrival) + size` ki jagah `cur = cur + size` likho. Parcels ka order abhi bhi sahi hai, kyunki merge `cur` use nahi karta. Par jo parcel `cur` ke baad aata hai wo aane se pehle hi pack ho jaata hai. Example 3 me pehla finish time 1001000000000 ki jagah 1000000000 ban jaata hai, aur station kabhi idle nahi hota, to aakhri line 10^12 ki jagah 0 hai.

**Galat raasta 3: har pick ke liye har parcel scan karo.** Ye brute force hai: sahi, par O(n²), 10^5 parcels ke liye lagbhag 10^10 steps.

**Galat raasta 4: 32-bit times.** Akela gap hi 10^12 ho sakta hai. Agar gaps fit hone layak chhote bhi hote, finish times 10^9 tak ke 10^5 sizes tak ke jod hain, lagbhag 10^14. `cur` ya finish times ke liye `int` 2147483647 ke baad wrap ho jaata hai.

**Galat raasta 5: packing order me print karo.** Ye sahi numbers galat lines me print karta hai. Sample me, doosri line 12 ki jagah 6 hogi.

**Galat raasta 6: khaali belt bhool jaao.** `n1 = 0` ke saath, comparison me `arr1[0]` padhna out of bounds hai. C++ me ye undefined behaviour hai, aur tumhari machine par shayad sahi jawab bhi print kar de. Helper ke pehle 2 checks ise rokte hain.

**Galat raasta 7: aakhri parcel ke baad ke time ko idle gino.** Statement idle stretches sirf aakhri finish tak ginta hai. Aakhri parcel ke baad wait karne ko kuch nahi hai, aur stretch naapne ke liye koi "agla arrival" nahi hai.

### C++ aur Java me types

C++ me, `std::max(cur, arrive)` ko dono arguments same type ke chahiye. Agar `cur` `long long` hai aur `arrive` `int`, to ye compile nahi hota, jo ek kaam ki warning hai. Har time `long long` rakho: gaps, arrivals, sizes, `cur`, `start`, `idle`, `longest` aur finish times. Gaps ko `long long` me `cin >> d` se padho (ya C me `%lld`).

Java me `Math.max(long, long)` hai aur kaam karta hai. Har jagah `long` use karo, aur input fast reader se padho. 10^5 lines `BufferedReader` aur `StringTokenizer` se theek hain, ya ek chhote byte reader se jaise hamara reference karta hai. `Scanner` kai guna slow hai aur use avoid karna chahiye.

## Code likho

Plan saaf hai. Pehle sanity checks:

- Kya arrivals har belt ke running sums hain, belt 2 ke liye sum 0 par reset karke?
- Kya saare times 64-bit hain?
- Kya belt ka chunaav `<=` use karta hai, taaki ties belt 1 ko jaayein?
- Kya ye front padhne se pehle khaali belt check karta hai?
- Kya start `max(cur, arrival)` hai, aur idle stretch `start - cur`?
- Kya har finish time apne parcel ke slot me store hota hai, aur input order me print hota hai?
- Kya shuruaat ka idle stretch gina jaata hai, aur aakhri parcel ke baad kuch nahi?

[[code-tabs]]

C++ aur Java code line by line match karte hain: padhte waqt wahi running sums, wahi helper `belt1Next`, aur wahi 4-line loop body. C++ output ko `string` me aur Java `StringBuilder` me jamaa karta hai, har ek ek baar print hota hai. JavaScript poora simulation `BigInt` me karta hai, kyunki times lagbhag 10^17 tak pahunchte hain, 2^53 se aage. Python apne integers use karta hai. C `long long` arrays aur 1 output buffer use karta hai.

## Jaancho aur seekho

Python reference ko Example 4 par chalate hain.

[[visual:belt-merge-dry-run]]

Station 0 se 2 tak idle hai aur belt 1 ka pehla parcel 5 tak pack karta hai. Belt 1 ka doosra parcel 3 par aaya, belt 2 ke front ke 4 se pehle, to wo aage jaata hai, 7 tak. Phir belt 2 ka front, jo 4 se wait kar raha hai, 8 tak. 8 par dono fronts 9 par aate hain: tie, to belt 1 pehle jaata hai, 1 ke idle stretch ke baad, 10 tak. Belt 2 ka aakhri parcel 12 par khatam hota hai. Sabse lamba idle stretch pehla wala hai, 2.

**Time complexity:** O(n1 + n2). Padhna 1 pass me arrival times banata hai, aur merge har loop me 1 parcel pack karta hai. Har pick par har parcel ka scan O((n1 + n2)²) hai.

**Space complexity:** arrivals, sizes aur finish times ke liye O(n1 + n2).

Dilchasp observations:

- **Jo queue "kai sorted streams me se sabse pehla" serve karti hai, wo merge hai.** 2 streams ke saath ye 2 pointers hai. Bahut saari streams ke saath ye fronts ka heap hoga.
- **Order aur timing alag sawaal hain.** Merge order sirf arrival times se tay karta hai, aur clock times tay karta hai. Ye split dekhna ek tricky event simulation ko 2 simple loops bana deta hai.
- **Har comparison ko tie rule chahiye, aur har clock ko wait rule.** Ye 2 lines, `<=` aur `max`, zyadatar galat jawabon ki jagah hain.
- **Corner cases checklist ka hissa hain:** khaali belt, 0 ke gaps, shuruaat me lamba idle stretch.

Humne ise kaise test kiya:

- Brute force ne, jo har free moment par har unpacked parcel scan karta hai, har chhota test check kiya.
- Jin tests me belt 2 belt 1 ke gaps copy karta hai wo bahut ties banate hain aur `<=` ki jagah `<` pakadte hain.
- Lambe pauses ke beech parcels ke bursts station ko aksar idle banate hain, aur kabhi wait na karne wala clock pakadte hain.
- 10^12 ke paas ke gaps aur 10^9 ke paas ke sizes 32-bit times pakadte hain.
- 1 khaali belt wale tests helper ke guards check karte hain.
- 10^5 parcels wale bade tests har parcel ke scan ka time khatam karwa dete hain.

Aam galtiyan:

- Belt ke chunaav me `<=` ki jagah `<`.
- `max(cur, arrival)` ke bina `cur += size`.
- Kisi bhi time ke liye `int`.
- Belt 2 ke liye running sum reset na karna.
- Packing order me print karna.
- Khaali belt ka front padhna.
- Agla parcel dhoondhne ke liye har parcel scan karna.

Is chapter ki related problems: `ration-queue-rounds` (fixed order me serve hone wali queue, round by round simulate ki hui) aur `bus-route-load` (route par running total, jahan events ka order matter karta hai).

Interview follow-ups:

- **Agar `b` belts hon to?** `b` fronts ko `(arrival, belt number)` se ordered min-heap me rakho. Har pick sabse chhota pop karta hai aur us belt ka agla parcel push karta hai: O(n log b).
- **Agar station waiting parcels me sabse pehla nahi, sabse chhota parcel le to?** Tab order `cur` par depend karta hai, aur merge kaam nahi karta. Har aaye hue parcel ko size se ordered heap me daalo, aur jab kuch wait na kar raha ho, agle arrival par jump karo.
- **Agar 2 packing stations hon to?** Dono stations ke free times rakho, aur agla parcel us station ko do jo pehle free ho. Parcel order abhi bhi merge hai, agar rule abhi bhi "sabse pehla arrival pehle" hai.

**Revision card:** agla parcel hamesha belt front hai, aur wo pehle arrival wala front hai, tie par belt 1, to order 2 pointers wala merge hai; `start = max(cur, arrival)`, `idle = start - cur`, `cur = start + size`; tie rule ke liye `<=`; arrivals har belt ke running sums hain; har time 64-bit hai; finish times har parcel ke liye store karo aur input order me print karo; O(n1 + n2).

**Statement ke har sentence ko 1 line banao, aur har barabari ka faisla soch-samajhkar karo: poora simulation ek merge, ek `max` aur ek `<=` hai.**
