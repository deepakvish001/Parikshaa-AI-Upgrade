## Samasya

**Ek tanki me zyaada se zyaada `C` litre aata hai aur shuru me `L0` hai. Ek aage-peeche hua register `n` events deta hai, har ek "time `t` par `v` litre IN" ya "time `t` par `v` litre OUT". Unhe time ke order me lagao (ek jaise time par register ke order me), level ko kabhi `C` se upar (extra beh jaata hai) ya 0 se neeche mat jaane do. Har event ke baad ka level aur kul beha hua paani print karo.**

```
Input:
5 100 30
40 OUT 120
10 IN 60
25 IN 35
10 OUT 15
60 IN 50

Output:
90
75
100
0
50
10
```

Time ke order me level 90, 75, 100 (10 litre behte hain), 0 aur 50 hota hai. Aakhri line kul beha hua paani hai: 10.

## Samasya samjho

Ye ek simulation problem hai. Yahan koi chalaak idea nahi dhoondhna. Poora kaam hai bilkul wahi karna jo statement kehta hai, sahi order me, ek bhi rule chhode bina. Isliye hum waise shuru karte hain jaise ye chapter sikhaata hai: lambe statement ko chhoti checklist me badalte hain, aur tay karte hain ki kaunsa state rakhna hai.

Apne shabdon me: Meena Khejarli me panchayat ki paani ki tanki chalaati hai. Tankers paani daalte hain, supply lines paani nikaalti hain, aur wo har event likhti hai. Uske register ke panne mil-jul gaye, isliye lines time ke order me nahi hain. Hume din ko sahi tarah dobara chalaana hai aur har event ke baad level batana hai, saath me ye bhi ki kitna paani upar se bekaar gaya.

**Statement se checklist.** Statement dheere padho aur har rule ko numbered step ki tarah likho:

1. **Order.** Events ko badhte time `t` se lagao. Agar 2 events ka time ek hai, to jiski line input me pehle aati hai wo pehle jaata hai.
2. **Inflow.** `IN v` par level `level + v` ho jaata hai. Agar wo `C` se zyaada hai, to extra `level + v - C` beh jaata hai: use beha hua total me jodo aur level `C` karo.
3. **Outflow.** `OUT v` par level `level - v` ho jaata hai. Agar wo 0 se neeche hai, to tanki bas sookh jaati hai: level 0 karo. Kahin kuch nahi juda.
4. **Output.** Har event ke baad level print karo. Aakhir me beha hua total print karo.

Yahi poori problem hai. 4 lines. Is editorial ka har galat solution aage chalkar inme se theek 1 chhodta hai.

**State.** Din ko dobara chalaate waqt hume kya yaad rakhna hai? Sirf 2 numbers:

- `level`: abhi tanki me kitne litre hain.
- `spilled`: ab tak upar se kitne litre gaye.

Saath me events ki list, jise hum ek baar sort karte hain. Time ke saath aur kuch nahi badalta.

Ab limits padho, kyunki wo types tay karti hain:

- `n` zyaada se zyaada 30000 hai. 30000 events sort karna pal bhar ka kaam hai.
- `C` aur har `v` zyaada se zyaada 2·10^9 hain. Har 1 ek 32-bit `int` me aata hai (2147483647 tak). Par `C` tak kaatne se pehle `level + v` 2·10^9 + 2·10^9 = 4·10^9 ho sakta hai. Wo sum `int` me **nahi** aata. Khud check `level + v > C` galat ho jaayega.
- Beha hua total 30000 · 2·10^9 = 6·10^13 tak ja sakta hai. Use bhi 64 bits chahiye.

To `level`, `spilled` aur har `v` C++ me `long long` aur Java me `long` hain.

> **Note:** Simulation me checklist hi plan hai. Agar tumhare code me har rule ke liye ek line hai aur har line ke liye ek rule, to zyaadatar bugs ko chhupne ki jagah nahi milti. Koi bhi code likhne se pehle checklist likho.

Hal ka dhaancha:

```
read events -> sort by (time, line) -> for each: pour in or draw out -> print level -> print spilled
```

## Hal tak pahuncho

Pehle samples haath se karte hain. Simulation me haath se trace karna optional nahi hai: isi se pata chalta hai ki tumne har rule waise hi padha jaise problem setter ne.

**Example 1:** sample 1, `C = 100` aur `L0 = 30` ke saath.

**Kyun ye example?** Isme 3 tarah ki musibat ek saath hai: register order me nahi hai, 2 events ka time 10 hai, 1 inflow overflow karta hai, aur 1 outflow tanki me jitna hai usse zyaada maangta hai.

Pehle rule 1. 5 lines ko time se sort karo. Time 10 wale 2 events line 2 (`IN 60`) aur line 4 (`OUT 15`) hain. Line 2 register me pehle hai, isliye wo pehle jaati hai.

```
time 10  IN  60   (line 2)
time 10  OUT 15   (line 4)
time 25  IN  35   (line 3)
time 40  OUT 120  (line 1)
time 60  IN  50   (line 5)
```

Ab dobara chalao, `level = 30` aur `spilled = 0` se:

```
IN 60:   30 + 60 = 90                      level 90
OUT 15:  90 - 15 = 75                      level 75
IN 35:   75 + 35 = 110 > 100, spill 10     level 100, spilled 10
OUT 120: 100 - 120 = -20 < 0, run dry      level 0
IN 50:   0 + 50 = 50                       level 50
```

Output 90, 75, 100, 0, 50, aur phir 10 hai. Match karta hai.

**Example 2:** `C = 5`, `L0 = 5`, aur 3 events, sab time 0 par: `IN 3`, `OUT 5`, `IN 7`.

**Kyun ye example?** Har event ka time ek hai, isliye sirf tie rule order tay karta hai. Ye bhari tanki se shuru bhi hota hai. Pehla inflow saare 3 litre baha deta hai aur level 5 rehta hai. Phir `OUT 5` tanki ko theek 0 tak khaali karta hai. Phir `IN 7` 5 rakhta hai aur 2 bahaata hai. Levels 5, 0, 5, aur beha 3 + 2 = 5. Agar koi program in 3 lines ka order badal de, jaise `OUT 5` ko pehle rakh de, to wo 0, 3, 5 print karega. Aakhri level wahi, lines alag: output har step check karta hai, sirf ant nahi.

**Example 3:** `C = 2000000000`, bhari tanki, phir time 7 par `IN 2000000000` aur time 3 par `IN 1999999999`.

**Kyun ye example?** Ye type ka jaal hai. Time 3 pehle aata hai. `level + v = 2000000000 + 1999999999 = 3999999999`. Ye 2147483647 se zyaada hai, isliye `int` me ye ghoom kar negative number ban jaata hai. Negative number `C` se bada nahi hai, isliye `int` program sochta hai kuch nahi beha aur negative level rakhta hai. 64 bits ke saath: level 2000000000 rehta hai, aur beha hua total 1999999999 + 2000000000 = 3999999999 hai.

**Corner cases**, kisi bhi code se pehle likhe hue:

- Khaali tanki se nikaalna: level 0 hi rehta hai.
- Inflow jo tanki ko theek `C` tak bharta hai: kuch nahi behta. Check `level > C` hai, `level >= C` nahi. (Yahan `>=` se kuch nahi badalta, kyunki extra 0 hoga. Par `>` likhne se matlab saaf hota hai.)
- Nikaalna jo tanki ko theek khaali kare: level 0, jo theek hai.
- Ek hi time wale kai events: register ka order tay karta hai.
- Ulte time order me likha register: sort karna optional nahi hai.
- Bhari tanki me kai inflows: behna jud-ta jaata hai.
- Time 0 aur 10^9: bas numbers hain, par check karo ki tum unhe numbers ki tarah sort kar rahe ho, text ki tarah nahi. Text ki tarah "1000000000" "25" se pehle aata hai.

### Brute force

Rule 1 ka sabse seedha matlab hai: "har step par bacha hua sabse pehla event lagao". Isliye brute force kabhi sort nahi karta. Wo `n` baar dohraata hai: poore register me sabse chhote time wala bina use hua event dhoondho, tie par pehli line lo, use lagao, aur use hua mark karo.

```
used = all false
repeat n times:
    pick = the unused event with the smallest t (smallest line on a tie)
    apply pick with rules 2 and 3
    print level
print spilled
```

Event lagaane ke liye brute force `min` aur `max` use karta hai, jo rules 2 aur 3 ko 1-1 line me keh dete hain:

```
IN v:  spilled += max(0, level + v - C);  level = min(C, level + v)
OUT v: level = max(0, level - v)
```

Ye saaf taur par sahi hai: ye shabd-ba-shabd statement hai. Scan time par strict `<` use karta hai, isliye tie par pehli line jeet-ti hai. Par `n` me se har step saari `n` lines scan karta hai, to `n = 30000` par ye lagbhag `n · n` = 9·10^8 comparisons karta hai. Python me ye kai seconds hain. Hum ise apne stress test ke checker ki tarah rakhte hain.

### Optimal

Dekho brute force kya dohraata hai. Har scan "agla sabse pehla event" dhoondhta hai. Par din bhar events ka order kabhi nahi badalta: event lagaane se level badalta hai, time nahi. To poora order hum shuru me ek baar nikaal sakte hain. `n` cheezon ka ek key se poora order nikaalna theek wahi hai jo sorting karti hai, `O(n log n)` me.

Key pair `(t, line number)` hai. Is pair se sort karne par theek wahi order milta hai jo brute force chunta hai: sabse chhota time pehle, aur ek jaise time par chhota line number pehle. Line numbers sab alag hain, isliye koi 2 keys barabar nahi, aur order poori tarah tay hai.

Sort ke baad 1 pass rules 2, 3 aur 4 karta hai. Rules 2 aur 3 ko hum ek-ek chhota helper dete hain, saaf naam ke saath. C++ me ye lambdas hain jo `level`, `spilled` aur `cap` capture karte hain:

```
pourIn(v):  level += v; if level > cap: spilled += level - cap; level = cap
drawOut(v): level -= v; if level < 0: level = 0
```

Phir main loop checklist jaisa padhta hai:

```
sort events by (t, line)
for each event e:
    if e is IN: pourIn(e.v) else: drawOut(e.v)
    print level
print spilled
```

Ye sahi kyun hai? Sorted order wahi order hai jo brute force ek-ek step karke banata hai. Aur har helper `min`/`max` lines jaisa hi kaam karta hai: agar `level + v > C`, to dono `C` rakhte hain aur `level + v - C` jodte hain; warna dono `level + v` rakhte hain aur 0 jodte hain. Draw bhi waisa hi hai, `C` ki jagah 0 ke saath. To dono programs same lines print karte hain.

**Galat mod 1: events jaise aate hain waise lagao.** Ye sabse natural pehla program hai. Line padho, lagao, level print karo. Ye simulation jaisa dikhta hai, aur har us test ko pass karta hai jahan register pehle se sorted hai. **Lekin ye galat jawab deta hai!** Sample 1 par ye time 40 ke `OUT 120` se shuru karta hai: tanki 30 se 0 tak sookh jaati hai. Phir `IN 60` se 60, `IN 35` se 95, `OUT 15` se 80, aur `IN 50` se 130, jo 100 par kat-ta hai aur 30 behta hai. Ye 0, 60, 95, 80, 100 aur 30 print karta hai, jabki asli jawab 90, 75, 100, 0, 50 aur 10 hai. Statement ne "panne aage-peeche ho gaye" kisi wajah se kaha tha. Isne checklist item 1 chhod diya.

**Galat mod 2: 0 wala floor bhool jaana.** Aisa program jo overflow rule dhyaan se likhta hai par outflow ko seedha `level -= v` maanta hai. Sample 1 par 100 ke level se `OUT 120` -20 chhodta hai, aur agla inflow 50 ki jagah 30 deta hai. Tanki me negative paani nahi ho sakta. Isne checklist item 3 chhod diya.

**Galat mod 3: level ke liye `int`.** Har input value `int` me aati hai, to `int level` safe lagta hai. Java me `level = 2000000000` aur `v = 1999999999` ke saath `level += v` -294967297 deta hai. Ye `C` se bada nahi, to kuch nahi behta, aur program -294967297 print karta hai. Sample 3 par ye pehli hi line par fail hota hai. Agar level ke liye `long` aur total ke liye `int` lo, tab bhi 2 bade spills ke baad total 2^31 paar kar jaata. Dono ko 64 bits chahiye.

**Galat mod 4: tie kisi aur tarah todna.** Jaise "ek jaise time par pehle outflows lagao" ya "pehle inflows". Ye sunne me theek lagte hain, par statement ye nahi kehta. Sample 2 par outflow pehle lagaane se 0, 3, 5 aata hai. Statement ka rule register ka order hai, to hum wahi code karte hain.

> **Note:** C++ ka `std::sort` stable nahi hai: ek jaise time wale 2 events kisi bhi order me nikal sakte hain. Ya to time se `std::stable_sort` use karo, ya, jaise hamara code karta hai, time barabar hone par line number compare karo. Java ka `Arrays.sort` objects (jaise `Integer[]`) par stable hai, par comparator me tie rule bolne ka kuch kharcha nahi aur baat saaf ho jaati hai.

**C++ details.** Har event ko ek chhote `struct` me rakho, jisme `t`, line number `idx`, ek flag `in` aur `v` ho. Shabd ko `cin >> kind` se `string` me padho aur `"IN"` se compare karo. `cap`, `level` aur `spilled` ko `long long` rakho.

**Java details.** `BufferedReader` aur `StringTokenizer` se padho. `cap`, `level`, `spilled` aur amounts ke liye `long` lo. 2 helpers ko `static` methods banao jo `static` fields badlein, taaki main loop chhota rahe. Shabdon ko `.equals("IN")` se compare karo, kabhi `==` se nahi, jo references compare karta hai.

**Python aur JavaScript.** Python integers kabhi overflow nahi hote. JavaScript me yahan har value 2^53 se neeche rehti hai (sabse badi lagbhag 6·10^13 hai), isliye plain numbers exact hain. Python tuples `(t, i, kind, v)` sort karta hai; `i` har event ke liye alag hai, isliye comparison kabhi `kind` tak pahunchta hi nahi.

## Code likho

Type karne se pehle code ko checklist se milao:

- Rule 1: kya sort key `(t, line number)` hai, aur kya time numbers ki tarah compare ho rahe hain?
- Rule 2: kya level ko `C` karne se pehle extra `level + v - C` `spilled` me juda? (Agar level pehle set karo, to extra `C - C = 0` ban jaata hai.)
- Rule 3: kya outflow 0 par rukta hai?
- Rule 4: kya har event ke baad level print hota hai, aur total ek baar, sabse aakhir me?
- Types: kya `level`, `v` aur `spilled` 64-bit hain?

Inflow helper ke andar order par dhyaan do. `spilled += level - cap` tab chalna chahiye jab `level` me abhi bhi bahut bada value ho. Simulations me ye ek aam chhoti galti hai: 2 updates jo ek doosre par depend karte hain, galat order me.

[[code-tabs]]

C++ code events ko ek `vector<Event>` me padhta hai, use ek lambda se sort karta hai jo time aur phir line number compare karta hai, aur 2 helper lambdas ko 1 loop me chalaata hai. Saara output 1 `string` me jaata hai aur ek baar print hota hai. Java code line numbers ke `Integer[]` ko time se sort karta hai, usi tie rule ke saath, aur output `StringBuilder` me banata hai. Python code tuples sort karta hai aur har level ko list `out` me jodta hai, jo aakhir me join hoti hai.

## Jaancho aur seekho

Chalo Python code ko sample 1 par dekhte hain.

[[visual:tank-dry-run]]

Sort ke baad pehla event time 10 ka `IN 60` hai, aur level 30 se 90 hota hai. Agla `OUT 15` hai, wo bhi time 10 par, aur level 75 hai. Phir time 25 par `IN 35`: 110, 100 se zyaada hai, to 10 litre behte hain aur level 100 hai. Phir time 40 par `OUT 120`: tanki sookh jaati hai aur level 0 hai. Aakhir me time 60 par `IN 50` 50 deta hai. Kul beha 10 hai.

Pehle teeno 3 samples chalao aur har line compare karo. Phir corner cases haath se check karo:

- `C = 10`, `L0 = 0`, `OUT 5` phir `IN 3`: levels 0 aur 3, beha 0.
- `C = 10`, `L0 = 4`, `IN 6` phir `IN 1`: levels 10 aur 10, beha 1. Pehla inflow theek bharta hai aur kuch nahi bahaata.
- `C = 5`, `L0 = 0`, phir 3 baar `IN 9`: levels 5, 5, 5, beha 4 + 9 + 9 = 22.

Phir stress test: bahut saare chhote random registers, brute force ke saamne tez code.

```
for i in $(seq 1 500); do
  echo "$i 8 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Small mode me kshamta 20 tak, amounts 15 tak aur time 0 se 8 tak hain. Sirf 9 mumkin times aur 8 events ke saath lagbhag har test me tie hota hai, aur tanki baar-baar overflow hoti hai aur sookhti hai. Hamara code saare 500 seeds par brute force se match hua. Register ka order lagaane wala version pehle hi seed par fail hua.

> **Note:** Simulations ke liye stress test ke numbers jaan-boojh kar chhote rakho. Chhoti tanki aur chhote amounts se edge rules (overflow, sookhna, ties) baar-baar chalte hain. Random bade numbers se time me tie lagbhag kabhi nahi hota.

**Time complexity:** sort ke liye `O(n log n)`, phir pass ke liye `O(n)`. `n = 30000` par ye har language me pal bhar ka hai.

**Space complexity:** events aur output ke liye `O(n)`.

Dilchasp baatein:

- **Ek baar sort, phir simulate.** Jab statement "time ke order me" kahe aur input us order me na ho, to pehle sort karo. Brute force ka baar-baar "agla dhoondho" bhes badla hua slow sort hai.
- **Dono taraf clamp.** Seemit cheez (paani, battery, bina udhaar wale wallet me paisa) ko upar aur neeche dono jagah check chahiye. Sirf 1 likhna classic simulation bug hai.
- **Updates ka order maayne rakhta hai.** Level kaatne se pehle behna jodo.
- **Chhoti values bade sums bana sakti hain.** Har input `int` me aata hai, phir bhi unme se 2 ka sum nahi aata.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- Naye se purane order me likhe registers sort chhodne wale program ko pakadte hain.
- Jin registers me zyaadatar events 3 times par hain, wo tie rule check karte hain.
- Chhoti tanki se zyaadatar-outflow wale registers baar-baar 0 ke floor ko chhoote hain.
- 2·10^9 ki tanki me bade inflows `level + v` aur total ko `int` se aage dhakelte hain.

Aam galtiyan:

- Time ke order ki jagah register ka order lagana.
- 0 par floor nahi, ya `C` par cap nahi.
- Behna jodne se pehle level ko `C` karna.
- Level ya total ke liye `int`.
- Time ko strings ki tarah sort karna.

Is chapter ki related problems: `parking-gate-log` (entries aur exits ke log ko dobara chalaana) aur `bus-route-load` (stops par badhti-ghatti ginti, ek limit ke saath).

Interview follow-ups:

- **Agar tanki har unit time me 1 litre leak bhi kare?** Har event se pehle level se `t - last_t` ghatao (0 se neeche nahi). Ab sort aur bhi zaroori hai, kyunki times ke beech ke gap maayne rakhte hain.
- **Agar wo total demand bhi chahiye jo poori nahi hui?** Outflow helper me, jab `level - v < 0`, to 0 set karne se pehle `v - level` ko doosre total me jodo. Behne jaisa hi pattern.
- **Agar events live aate rahein, pehle se time order me?** Tab sort chhodo aur har event aate hi lagao: har event `O(1)`.
- **Agar sawaal kai `T` ke liye "time `T` par level" ho?** Events ek baar sort karo, har ek ke baad ka level store karo, aur har sawaal ka jawab us aakhri event ke binary search se do jiska time zyaada se zyaada `T` ho.

**Revision card:** `(time, line)` se sort, phir 2 helpers ke saath 1 pass. Pour in: jodo, extra bahao, `C` par kaato. Draw out: ghatao, 0 par roko. 64-bit level aur total.

**Simulation me statement ke rules ko checklist ki tarah likho, har rule ko apna chhota helper do, aur check karo ki tumhare code se koi rule chhoota nahi.**
