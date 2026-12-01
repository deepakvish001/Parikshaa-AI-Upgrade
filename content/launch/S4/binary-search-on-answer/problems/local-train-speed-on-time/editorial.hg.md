## Samasya

**Ek train `n` sections chalti hai jinki lambai `d[1..n]` km hai, 1 poori speed `s` km per hour par. Har beech ke station par wo nikalne se pehle agle poore ghante tak rukti hai; aakhri section ke baad wait nahi karti. Wo sabse chhoti `s` print karo jo train ko `H` ghante ke andar aakhri station tak laaye (`H` me 2 decimals hain), ya `-1` agar koi speed aisa nahi karti.**

```
Input:
3 2.50
3 5 2

Output:
5
```

Speed 5 par train station 2 par 0.6 ghante me pahunchti hai aur hour 1 tak rukti hai. Section 2 theek 1 ghanta leta hai, to wo station 3 par hour 2 par pahunchti hai aur turant nikal jaati hai. Section 3 0.4 ghante leta hai: wo 2.4 par pahunchti hai, 2.5 ke andar. Speed 4 par ye 0.75 (1 tak wait), phir 2.25 (3 tak wait), phir 3.5 hai: bahut late. To jawab 5 hai.

## Samasya samjho

Turant code par mat koodo. Is problem me ek ajeeb rule wali ghadi hai, decimals wali ek deadline hai, aur ek jawab jo input ke numbers se kaafi bada ho sakta hai. In teeno me ek-ek jaal chhupa hai, to chalo ek-ek karke dekhte hain.

- **Input:** `n` sections jinki lambai `d[i]` hai, aur ek deadline `H` jo `2.50` jaisi likhi hai.
- **Speed:** poore run ke liye 1 poora number `s`. Section `i` `d[i] / s` ghante leta hai, jo aksar poora number nahi hota.
- **Ghadi ka rule:** train hour 0 par shuru hoti hai. Station 2 se `n` (beech wale) par wo sirf poore ghante par nikal sakti hai. Agar wo 1.3 ghante par pahunche, to 2 par nikalti hai. Agar theek 2 par pahunche, to 2 par hi nikalti hai. **Aakhri section ke baad koi wait nahi.** Ye zaroori hai: aakhri section baaki sab se alag hai.
- **Output:** sabse chhota `s` jiska pahunchne ka time zyada se zyada `H` ho. Theek `H` par pahunchna on time ginta hai. Agar koi `s` kaam nahi karta, to `-1` print karo.

Chalo ghadi ke rule ko formula me likhte hain. Aakhri ko chhod kar har section poore ghante par shuru hota hai aur poore ghante ka wait karke khatam hota hai, to uski keemat poore ghanton ki ek ginti hai: `ceil(d[i] / s)`. Aakhri section `d[n] / s` ghante leta hai, ek fraction. To speed `s` par pahunchne ka time hai

```
time(s) = ceil(d[1] / s) + ... + ceil(d[n-1] / s) + d[n] / s
```

Sample par speed 5 ke saath check karo: `ceil(3/5) + ceil(5/5) + 2/5 = 1 + 1 + 0.4 = 2.4`. Speed 4 par: `ceil(3/4) + ceil(5/4) + 2/4 = 1 + 2 + 0.5 = 3.5`. Dono kahani se milte hain.

> **Note:** Interview me waiting rule zor se padho aur uske kinaaron ke baare me poochho: "Kya train aakhri section ke baad wait karti hai? Kya theek ghante par pahunchi train 1 aur ghanta rukti hai?" Yahan jawab hain nahi aur nahi. Har "haan" formula badal deta, aur code phir bhi theek dikhta.

Hal ka dhaancha, hal jaane se pehle:

```
read n, H and d[1..n] -> find the smallest s with time(s) <= H -> print s or -1
```

### Input ke sawaal

- Kitne sections? **1 se 10^5 tak.** `n = 1` par koi beech ka station nahi aur koi wait nahi.
- Section kitna lamba? **1 se 10^6 km tak.** Kabhi 0 nahi, to beech ka har section kam se kam 1 ghanta leta hai.
- `H` kaise likha hai? **Point ke baad theek 2 digits ke saath,** `0.01` se `1000000000.00` tak.
- Kya speed poora number hai? **Haan,** kam se kam 1. Statement me koi upper limit nahi, to wo humein khud dhoondhni hogi.

### Output ke sawaal

- Kya hamesha jawab hai? **Nahi.** Pehle `n - 1` sections har ek kam se kam 1 ghanta lete hain, aur aakhri 0 se zyada. To run hamesha `n - 1` ghante se zyada leta hai. Agar `H ≤ n - 1`, to `-1` print karo.
- Jawab kitna bada ho sakta hai? **10^8 tak.** Sample 3 dikhata hai kyun: jab `d` km ke section ke liye sirf 0.01 ghante bachein, to speed `100 · d` honi chahiye. `d = 10^6` ke saath ye `10^8` hai, input ke kisi bhi number se kaafi zyada.
- Times kitne bade ho sakte hain? Speed 1 par run `d[1] + ... + d[n]` ghante leta hai, `10^11` tak. Hundredths me ye `10^13` hai. **Iske liye 64 bits chahiye.**

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch examples haath se dekhte hain.

**Example 1:** Sample 1, `d = 3 5 2`, `H = 2.50` → `5`.

**Kyun ye example?** Isme ghadi ke rule ke saare 3 case hain: speed 5 par train station 2 par rukti hai (wo 0.6 par pahunchti hai), station 3 par nahi rukti (wo theek 2 par pahunchti hai), aur ek fraction par khatam hoti hai (2.4). Ye ye bhi dikhata hai ki speed 4, sirf 1 kam, poora ek ghanta late hai, kyunki 1 dheema section train ko agle ghante me dhakel deta hai.

**Example 2:** `d = 1 1 1`, `H = 2.00` → `-1`.

**Kyun ye example?** Ye bina jawab wala case hai. Bahut badi speed par bhi train station 2 se hour 1 par aur station 3 se hour 2 par nikalti hai, phir use thoda sa aur time chahiye. Har speed par run 2 ghante se zyada leta hai, to `H = 2.00` namumkin hai. Jawab `-1` search se nikalna chahiye, kisi special `if` se nahi.

**Example 3:** `d = 7 7`, `H = 1.01` → `700`.

**Kyun ye example?** Ye dikhata hai ki jawab kitna bada ho sakta hai. 7 se upar ki kisi bhi speed par section 1 hour 1 par khatam hota hai. Phir 7 km ke liye sirf 0.01 ghante bachte hain, to speed kam se kam `7 / 0.01 = 700` honi chahiye. Jawab input ke sabse bade number ka 100 guna hai. Jo search `max(d)` par ruk jaaye, wo ise chook jaati hai.

**Example 4:** `d = 3 7`, `H = 1.14` → `50`.

**Kyun ye example?** Speed 50 par run `1 + 7/50 = 1.14` ghante leta hai, theek `H`. Theek time par pahunchna allowed hai, to 50 jawab hai. Ye example floating point numbers ke liye jaal hai, jaisa abhi dekhenge.

Chalo speed 1 se shuru karte hain aur Example 1 haath se chalte hain, har baar `time(s)` nikalte hue:

- `s = 1`: `3 + 5 + 2 = 10` ghante. 2.5 se zyada.
- `s = 2`: `ceil(1.5) + ceil(2.5) + 1 = 2 + 3 + 1 = 6`. Bahut late.
- `s = 3`: `1 + ceil(1.67) + 0.67 = 1 + 2 + 0.67 = 3.67`. Bahut late.
- `s = 4`: `1 + 2 + 0.5 = 3.5`. Bahut late.
- `s = 5`: `1 + 1 + 0.4 = 2.4`. 2.5 ke andar. **Jawab 5 hai.**

Aur kuch aur, pattern dekhne ke liye: `s = 6` deta hai `1 + 1 + 0.33 = 2.33`, aur `s = 100` deta hai `1 + 1 + 0.02 = 2.02`. Times hain `10, 6, 3.67, 3.5, 2.4, 2.33, ..., 2.02`. Ye kabhi upar nahi jaate.

Observations:

- **Tez train kabhi late nahi hoti.** Upar ke walk ka har column `s` badhne par ghatta hai ya waisa hi rehta hai.
- **Jawab ek threshold hai.** 5 se neeche ki speeds fail hoti hain aur 5 se upar ki har speed kaam karti hai. To "kaam karti hai?" ke jawabon ki list `no no no no yes yes yes ...` jaisi dikhti hai.
- **Time kabhi `n - 1` ya usse neeche nahi girta.** Beech ka har section kam se kam 1 poora ghanta hai, aur aakhri section 0 se zyada.
- **Time jaldi check ho sakta hai.** 1 di gayi speed ke liye `time(s)` sections par 1 pass hai: O(n).

**Pehle ek galat raasta.** `H` decimal jaisa dikhta hai, to haath khud `double` ki taraf jaata hai: `H` ko float padho, `ceil(d[i] / s)` floats me jodo, `d[n] / s` jodo, `H` se compare karo. Example 4 par speed 50 par ye `1.0 + 7.0 / 50.0` hai. Computer me `7 / 50 = 0.14` theek-theek store nahi hota, aur `1 + 0.14` `1.1400000000000001` nikalta hai. Value `H = 1.14` bhi galat store hoti hai, `1.1399999999999999` ki tarah. Comparison `1.1400000000000001 <= 1.1399999999999999` false hai, to speed 50 reject hoti hai aur float program 51 print karta hai. **Lekin ye galat jawab hai!** **Seekh: jab input me decimals ki ginti tay ho, to 10 ki utni power se guna karo aur poore numbers me kaam karo. Barabar ko barabar hi rehna chahiye.**

**Doosra galat raasta.** Kuch padhne wale "eating speed" problem jaante hain, jahan jawab sabse bade dher se kabhi zyada nahi hota, aur `hi = max(d)` copy kar lete hain. Yahan, Example 3 par, `hi = 7` hai aur 1 se 7 tak har speed fail hoti hai, to wo program `-1` print karta hai. **Lekin ye galat jawab hai!** Jawab 700 hai. Aakhri section ke paas round up karne ke liye koi poora ghanta nahi, to tight deadline `max(d)` se kaafi upar ki speed maang sakti hai. **Seekh: hi aadat nahi hai. hi kaam karta hai, ye isi problem ke apne formula se saabit karo.**

### Brute force

Seedha tareeka upar wala haath ka walk hai: `s = 1, 2, 3, ...` try karo aur pehli speed par ruko jiska time fit ho.

```
for s = 1, 2, ..., 100 * max(d):
    if time(s) <= H: print s and stop
print -1
```

Ye saaf sahi hai: ye speeds order me check karta hai, to pehli jo fit ho wahi sabse chhoti hai. (Neeche dekhenge ki `100 · max(d)` par rukna safe kyun hai.)

Ye kitna dheema hai? Har check O(n) hai. Jawab `10^8` tak ho sakta hai, to loop `10^8` baar chal sakta hai. Worst case me ye `10^8 · 10^5 = 10^13` steps hain. 10^5 sections ke saath 10^6 ka jawab bhi `10^11` steps hai. C++ version hamare anti tests par 1 second ki limit ke saamne minutes tak chalta hai.

Barbaadi kahan hai? Walk har `s` ke liye poochhta hai "kya speed `s` kaam karti hai?", har baar 1. Par humein pehle se pata hai ki jawab `no no ... no yes yes ... yes` banate hain. Aisi sorted list me hum har entry nahi padhte: hum pehle `yes` ke liye binary search karte hain.

### Optimal

Ye is chapter ka idea hai: **answer par binary search.** Hum kisi array me search nahi karte. Hum mumkin speeds ki range me search karte hain, aur har probe par ek haan/na sawaal poochhte hain.

**Decision sawaal.** "Agar Meera speed `s` par chalaye, to kya train `H` ghante ke andar aakhri station par pahunchti hai?" Ise `ok(s)` kaho. Problem ka jawab sabse chhota `s` hai jiske liye `ok(s)` true ho.

**Ye monotone kyun hai.** Humein pakka hona chahiye ki agar speed `s` kaam karti hai, to speed `s + 1` bhi karti hai. Seedhe shabdon me: tez train kisi bhi section par zyada time nahi leti. To wo station 2 par late nahi pahunchti. Phir wo station 2 se usi poore ghante par ya pehle wale par nikalti hai, kyunki "pehle ke kisi pal ke baad ka agla poora ghanta" kabhi baad wala ghanta nahi hota. Wahan se wo section 2 dheeme nahi chalti, to station 3 par late nahi pahunchti, aur aise hi ant tak. Formula me: `d[i] / (s + 1) ≤ d[i] / s`, aur `ceil` kabhi chhote number ko bada nahi banata, to `time(s + 1)` ka har term `time(s)` ke usi term se zyada nahi. Agar `time(s) ≤ H`, to `time(s + 1) ≤ H`. To speeds par `ok` hai false, false, ..., false, true, true, ..., true, aur humein pehla true chahiye.

**O(n) me check.** Fixed `s` ke liye hum beech ke sections aur aakhri section jodte hain. Par humne floats na lene ka vaada kiya. `H` me theek 2 decimals hain, to chalo time ko **ghante ke hundredths** me ginte hain. `H` ko text ki tarah padho, point par todo, aur `Hc = 100 · (whole part) + (2 digits)` banao. `2.50` ke liye ye `250` hai.

Beech ke sections poore ghante hain, to wo `100 · ceil(d[i] / s)` hundredths hain, sab poore numbers. Aakhri section `d[n] / s` ghante hai, yaani `100 · d[n] / s` hundredths, shayad fraction. Run fit hota hai jab `100 · (middle hours) + 100 · d[n] / s ≤ Hc`. Poore hisse ko right me le jao: aakhri section ko `R = Hc - 100 · (middle hours)` hundredths me fit hona hai, aur `R` poora number hai. Poore number `R` ke liye "ek fraction `x ≤ R`" wahi hai jo "`ceil(x) ≤ R`". To hum aakhri section ko jawab badle bina poore hundredths tak round up kar sakte hain:

```
time_c(s) = 100 * (ceil(d[1] / s) + ... + ceil(d[n-1] / s)) + ceil(100 * d[n] / s)
ok(s)     = time_c(s) <= Hc
```

Yahan har number poora number hai, to barabar barabar hi rehta hai. Example 4 par speed 50 par: `100 · 1 + ceil(700 / 50) = 100 + 14 = 114 ≤ 114`. Accept, jaisa hona chahiye. Positive poore numbers ke liye `ceil(a / b)` integer division ke saath `(a + b - 1) / b` hai, to kahin float nahi aata.

**lo aur hi chunna.** Jawab `[lo, hi]` me hona chahiye, aur jab bhi koi jawab ho to `ok(hi)` true hona chahiye.

- `lo = 1`: speed kam se kam 1 ka poora number hai.
- `hi = 100 · max(d)`: us speed par har section ke liye `d[i] ≤ max(d) ≤ s`, to beech ka har section theek 1 ghanta leta hai, aur aakhri section `d[n] / s ≤ 1/100` ghanta leta hai. Run zyada se zyada `n - 1 + 0.01` ghante leta hai. Kyunki `H` me 2 decimals hain, `n - 1` se bada har `H` kam se kam `n - 1 + 0.01` hai. To agar koi speed kaam karti hai, to `hi` kaam karta hai. Agar `hi` kaam nahi karta, to `H ≤ n - 1` hai aur koi speed kaam nahi karti: search `ans` ko `-1` hi chhod kar khatam hoti hai, bina kisi special case ke.

Yahan `max(d) ≤ 10^6`, to `hi ≤ 10^8`, aur `lo + hi` 64-bit limit se bahut neeche rehta hai. Phir bhi hum `mid = lo + (hi - lo) / 2` likhte hain, chapter ki aadat.

**Search.** Hum module ka template use karte hain, closed range, "first true":

```
lo = 1, hi = 100 * max(d), ans = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if time_c(mid) <= Hc: ans = mid, hi = mid - 1
    else:                 lo = mid + 1
print ans
```

Jab `mid` kaam karta hai, wo ek candidate hai, aur shayad koi chhoti speed bhi kaam kare, to hum use save karke left dekhte hain. Jab `mid` fail hota hai, to `mid` tak har speed fail hai (monotone), to hum right dekhte hain. Jab `lo`, `hi` se aage nikal jaata hai, `ans` pehla true hai.

**Overflow ke baare me.** Speed 1 par beech ke ghante `10^5 · 10^6 = 10^11` tak hain, aur hundredths me `10^13`. Ye 32-bit `int` (lagbhag `2.1 · 10^9`) me nahi aata, isliye `hours` aur `time_c` C++ me `long long` aur Java me `long` hain. Hum jod ko jaldi rok bhi dete hain: jaise hi `100 · hours > Hc`, speed fail ho chuki hai aur exact time maayne nahi rakhta. Ye cap dheemi speeds ke liye har check chhota rakhta hai aur numbers chhote rakhta hai, un checks ke liye achhi aadat jinke jod bade ho sakte hain.

**C++.**

```cpp
long long trip(long long s) {
    long long hours = 0;
    for (int i = 0; i + 1 < n; i++) {
        hours += (d[i] + s - 1) / s;   // the leg ends, then wait for the next whole hour
        if (100 * hours > h) return h + 1;
    }
    return 100 * hours + (100 * d[n - 1] + s - 1) / s;   // the last leg: no wait after it
}

long long lo = 1, hi = 100 * mx, ans = -1;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (trip(mid) <= h) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

**Java.**

```java
static long trip(long s) {
    long hours = 0;
    for (int i = 0; i + 1 < n; i++) {
        hours += (d[i] + s - 1) / s;   // the leg ends, then wait for the next whole hour
        if (100 * hours > h) return h + 1;
    }
    return 100 * hours + (100 * d[n - 1] + s - 1) / s;   // the last leg: no wait after it
}

long lo = 1, hi = 100 * mx, ans = -1;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (trip(mid) <= h) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

Yahan `h` `Hc` hai, hundredths me deadline, aur `mx` `max(d)` hai. Java me `d` ek `long[]` hai, to `d[i] + s - 1` pehle se hi `long` jod hai.

Chalo Example 1 par search chalate hain: `Hc = 250`, `hi = 500`.

| lo | hi | mid | time_c(mid) | ok? | aage |
|---|---|---|---|---|---|
| 1 | 500 | 250 | 201 | yes | ans = 250, hi = 249 |
| 1 | 249 | 125 | 202 | yes | ans = 125, hi = 124 |
| 1 | 124 | 62 | 204 | yes | ans = 62, hi = 61 |
| 1 | 61 | 31 | 207 | yes | ans = 31, hi = 30 |
| 1 | 30 | 15 | 214 | yes | ans = 15, hi = 14 |
| 1 | 14 | 7 | 229 | yes | ans = 7, hi = 6 |
| 1 | 6 | 3 | 367 | no | lo = 4 |
| 4 | 6 | 5 | 240 | yes | ans = 5, hi = 4 |
| 4 | 4 | 4 | 350 | no | lo = 5 |

Ab `lo = 5 > hi = 4`, aur `ans = 5`. Walk ke 5 checks ki jagah 9 checks, par kharab test par walk ko 10^8 checks chahiye, aur search ko kabhi 27 se zyada nahi.

**Complexity ke dabbe.** Brute force O(answer · n) hai. Behtar kya ho sakta hai? Sort karne ko kuch nahi: sections order me rehne chahiye. Ek akela O(n) pass speed ka formula maangta, par `ceil` `time(s)` ko ek seedhi (staircase) bana deta hai jiska koi saaf ulta nahi. Kisi cheez ka O(log) binary search hai, aur humare paas theek wahi hai jo binary search ko chahiye: ek monotone haan/na sawaal. To keemat hai **log(range) × check**: `log2(10^8) ≈ 27` checks, har ek O(n).

> **Note:** Chapter 1 hi template rakhta hai: closed `[lo, hi]`, `while (lo <= hi)`, aur har true par `ans` save. Kuch log half-open search likhte hain, true par `hi = mid` ke saath `while (lo < hi)`. Wo bhi chalta hai, par tab `hi` ko sabse bade candidate se 1 upar shuru hona padta hai, aur "koi jawab nahi" wale case ko loop ke baad apna alag check chahiye. Closed form me, jab kuch kaam na kare to `ans = -1` bas bacha rehta hai.

## Code likho

Agar formula aur table saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `H` text ki tarah padha gaya aur poore hundredths me badla gaya, kahin bhi `double` ke bina?
- Kya beech ke sections `ceil(d[i] / s)` use karte hain aur aakhri `ceil(100 · d[n] / s)`, ulta nahi?
- Kya beech ke sections ka loop `i + 1 < n` hai, taaki aakhri section ghante tak round up na ho?
- Kya `hi = 100 · max(d)` hai, `max(d)` nahi?
- Kya loop se pehle `ans` ko `-1` set kiya, taaki namumkin deadline `-1` print kare?
- Kya `hours`, hundredths aur `mid` 64-bit hain?
- Kya check time ke `Hc` paar karte hi jaldi ruk jaata hai?

**`n = 1` ke baare me.** Tab beech ke sections ka loop 0 baar chalta hai, `hours = 0`, aur time bas `ceil(100 · d[1] / s)` hai. Code ise bina kisi extra branch ke sambhalta hai. Test `1 0.01` aur `d = 10^6` par jawab theek `hi = 10^8` hai, range ka sabse upar ka siraa. Jo search `hi` ko 1 kam se shuru kare, wo theek yahin fail hoti hai.

**`H` padhna.** C++ me use `string` me padho aur `'.'` par todo; Java me `next()` aur `indexOf('.')` use karo; Python me token decode karke `split(".")` karo. Validator vaada karta hai ki point ke baad theek 2 digits hain, to `"2.50"` deta hai `2 · 100 + 50 = 250` aur `"0.07"` deta hai `7`. `H` ko kabhi `stod` ya `Double.parseDouble` se parse karke 100 se guna mat karo: floating point me `0.29 · 100` `28.999999999999996` hai, aur integer me cast 28 deta hai.

[[code-tabs]]

C++, Java aur C versions ka 1 hi dhaancha hai: padho, `Hc` banao, `max(d)` dhoondho, phir ek `trip` function ke saath closed binary search jo jaldi ruk jaata hai. Python beech ke sections ke liye generator par `sum` use karta hai, jo kaafi tez hai: 10^5 divisions ke lagbhag 27 pass. JavaScript ke numbers 64-bit floats hain, par yahan har value `10^13` se neeche ka poora number hai, `2^53` se bahut neeche, to `Math.floor` division exact hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum `lo`, `hi`, probe `mid`, hundredths me uska time `t` aur ab tak ka sabse achha jawab dekhte hain.

[[visual:trial-speed-dry-run]]

Search range ko 500 speeds se 1 tak aadha-aadha karti hai. Speeds 250, 125, 62, 31, 15 aur 7 sab fit hoti hain, speed 3 bahut dheemi hai, speed 5 fit hoti hai aur speed 4 bahut dheemi hai, to jawab 5 hai.

**Time complexity:** har check O(n) hai, aur binary search lagbhag `log2(100 · max d) ≤ 27` checks karti hai. To time complexity O(n · log(100 · max d)) hai: `n = 10^5` ke liye lagbhag `2.7 · 10^6` simple steps, brute force ke `10^13` tak ke saamne.

**Space complexity:** O(n), section lambaiyan rakhne ke liye, kyunki check unhe har probe par dobara padhta hai.

Dilchasp observations:

- **Search speeds par hai, array par nahi.** Array sirf check ke andar use hota hai. Answer par binary search ka poora idea yahi hai.
- **Monotone saabit kiya, maana nahi.** "Tez kabhi late nahi" ko 1 chhoti baat chahiye thi: agle ghante tak round up karna times ka order banaye rakhta hai.
- **hi formula se aata hai.** Beech ke sections par `ceil` unhe 1 ghante par rok deta hai, par aakhri section par `ceil` nahi, to speed `max(d)` se 100 guna tak badh sakti hai.
- **Decimals poore numbers ban jaate hain.** 2 decimals ka matlab 100 ka factor, aur comparison `ceil(x) ≤ R` exact hai kyunki `R` poora hai.
- **Namumkin case muft me aata hai.** `ok(hi)` false ka matlab koi speed kaam nahi karti, aur template `ans = -1` chhod deta hai.

Humne kaise test kiya:

- Brute force (har speed, ghadi ke liye exact fractions ke saath) saare chhote tests check karta hai.
- Float jod ke baad theek `H` par pahunchna (`1 + 7/50` aur `1 + 39/100`) `double` ko pakadta hai.
- Aakhri section ke liye sirf 0.01 ghante wali deadlines jawab ko `100 · max(d)` tak le jaati hain aur `hi = max(d)` ko pakadti hain.
- 10^6 km ke 10^5 sections aur 1000 ka jawab 10^8 ghante ke runs banate hain, jo `int` hundredths ko pakadte hain.
- Theek `H = n - 1` aur chhoti deadlines `-1` case check karti hain.
- Jo sections theek ghante par khatam hote hain wo check karte hain ki train ek extra ghanta wait na kare.
- 10^5 sections aur 10^8 tak ke jawab wale tests speed-dar-speed loop ko pakadte hain.

Aam galtiyan:

- `H` ya time ke liye `double` use karna, aur ek exact tie kho dena.
- Kisi milte-julte problem se `hi = max(d)` le lena.
- Aakhri section ko bhi poore ghante tak round up karna, jaise train ant me wait karti ho.
- Theek ghante par pahunchi train ko 1 aur ghanta rokna (`ceil` ki jagah `d / s + 1`).
- Ghante ya hundredths 32-bit `int` me rakhna.
- Loop ke baad bina check kiye `lo` print karna ki koi speed kaam bhi kari ya nahi.

Is chapter ke related problems: `mango-eating-speed-for-guests` (wahi `ceil` jod, poore ghanton ki speed aur deadline ke saath), `tempo-capacity-in-d-days` (sabse chhoti capacity, order me items par greedy check ke saath) aur `ration-packet-size` (`ceil` ginti ke saath sabse chhota packet size).

Interview follow-ups:

- **Agar `H` me 3 decimals hote to?** 100 ki jagah 1000 se scale karo, aur `hi` `1000 · max(d)` ban jaata hai. Baaki sab wahi.
- **Agar speed koi bhi real number ho sakti to?** Reals par binary search: `[lo, hi]` par tay ginti ke iterations chalao (maan lo 100) aur result ko jaisa kaha ho round karke print karo. Check wahi rehta hai.
- **Agar trains har ghante ki jagah har `k` minute par nikalein to?** Time minutes me gino; beech ka har section `k · ceil(minutes / k)` ka padta hai. Monotonicity ka proof nahi badalta.
- **Agar har section ki apni speed limit ho to?** Tab time 1 number ka function nahi rehta. Poochho ki kya speed same rehni chahiye; agar nahi, to problem ek alag problem ban jaata hai.
- **Agar ek hi line ke liye kai deadlines ka jawab dena ho to?** Har query apni binary search hai, O(q · n · log). Bahut queries ke liye, `ceil(d[i] / s)` ki kuch alag values ke liye `time(s)` zyada samajhdaari se nikalo, ya pehle se compute karo.

**Revision card:** decision "kya speed `s` `H` tak pahunchti hai?"; monotone kyunki tez kabhi late nahi; lo = 1, hi = 100 · max(d); hundredths me time `100 · Σ ceil(d[i] / s) + ceil(100 · d[n] / s)`; first true; `hi` fail ho to `-1`; O(n log(100 · max d)); floats nahi, 64-bit.

**Jab jawab ek aisa number ho jise ek-ek karke try kar sako, to 1 value ke liye haan/na sawaal poochho, saabit karo ki value badhne par haan haan hi rehta hai, aur binary search ko pehla haan dhoondhne do.**
