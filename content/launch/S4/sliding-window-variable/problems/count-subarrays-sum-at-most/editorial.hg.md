## Samasya

**`n` dino ki baarish `r[1..n]` (kabhi negative nahi) aur ek limit `S` di hai. Lagaatar dino ke un daur ko gino jinki kul baarish zyada se zyada `S` hai.**

```
Input:
6 5
2 1 3 0 4 1

Output:
13
```

Saare 6 akele din sookhe hain, kyunki har ek me zyada se zyada 5 mm hai. 5 jode 3, 4, 3, 4 aur 5 total karte hain, sab zyada se zyada 5. 4 triples me se `1 + 3 + 0 = 4` aur `0 + 4 + 1 = 5` sookhe hain, jabki `2 + 1 + 3 = 6` aur `3 + 0 + 4 = 7` nahi. Har lamba daur un geele triples me se ek rakhta hai. To ginti `6 + 5 + 2 = 13` hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki hum kya gin rahe hain aur kya galat ho sakta hai.

Ek **daur** ek jodi `(l, r)` hai jahan `l ≤ r`: din `l` se `r` tak, saare, bina gap. `n` dino ke saath `n · (n + 1) / 2` daur hain. Hum unhe ginte hain jinka **total zyada se zyada `S`** hai. "Zyada se zyada" me "barabar" shaamil hai: theek `S` ka total sookha hai. Ye is chapter ke product wale problem ka ulta hai, jahan `K` ke barabar haar tha, to har baar shabd dhyaan se padho.

Wo baatein jo tareeka tay karti hain:

- **Baarish kabhi negative nahi.** Daur me ek din jodne se 0 ya zyada judta hai, to total badhta hai ya utna rehta hai. Din hatane se wo ghat ta hai ya utna rehta hai.
- **To niyam monotone hai.** Agar daur `l..r` bahut geela hai, to use rakhne wala har daur bahut geela hai. Agar `l..r` sookha hai, to uske andar ka har daur sookha hai.
- **0 baarish wale din allowed hain,** aur wo maayne rakhte hain: 0 ki lambi line bahut saare sookhe daur banati hai.
- **Numbers bade hain.** Ek din me `10^9` mm ho sakta hai aur `S` `10^14` ho sakta hai. `10^9` ke 3 din ka total pehle hi `int` se zyada hai. Aur 0 wale `10^5` dino ke saath saare `5000050000` daur sookhe hain, jise bhi 64 bits chahiye.

Hal ka dhaancha, hal jaanne se pehle:

```
read r, S -> for each last day, find how many dry stretches end there -> add them up -> print
```

> **Note:** Window method ko chahiye ki "badhne se kabhi fayda nahi". Sums ke saath ye tabhi sach hai jab koi value negative na ho. Jab sum window dekho, pehle input range me negative numbers check karo; agar allowed hain, to window ka total badhte hue gir sakta hai, aur method toot jaata hai.

### Input ke baare me sawaal

- Kitne din? **1 se 10^5 tak.**
- Har din kitni baarish? **0 se 10^9 tak.** Zero allowed hai, negative nahi.
- `S` kitna bada? **0 se 10^14 tak.** Ise padhne ke liye bhi 64-bit type chahiye.
- Kya `S` 0 ho sakta hai? **Haan.** Tab sirf poori tarah 0 baarish wale dino ke daur sookhe hain.

### Output ke baare me sawaal

- Kya jawab 0 ho sakta hai? **Haan,** jab har akele din me pehle hi `S` se zyada ho.
- Kitna bada ho sakta hai? **`5000050000` tak,** jab har daur sookha ho.
- Kya ek hi sahi jawab hai? **Haan,** ye ginti hai.

Chhote sawaal, par har ek code badalta hai: 64-bit `S`, total aur count, niyam me `<=`, aur zeros par dhyaan.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch cases haath se dekhte hain.

**Example 1:** `S = 5`, baarish `2 1 3 0 4 1` → `13`.

**Kyun ye example?** Window ko do baar sikudna padta hai, aur doosri baar ek saath 2 din. Isme ek 0 hai, aur ek daur jiska total theek `S` hai (`0 + 4 + 1 = 5`). Kaagaz par karne layak chhota.

**Example 2:** `S = 0`, baarish `0 0 0 0` → `10`.

**Kyun ye example?** Har daur ka total 0 hai, aur `0 ≤ 0`, to saare `4 · 5 / 2 = 10` daur ginte hain. Ye dikhata hai ki "zyada se zyada" me barabar shaamil hai, aur ye us test ka chhota roop hai jo ginti ko bahut bada banata hai.

**Example 3:** `S = 4`, baarish `5 1 2 6 3` → `4`.

**Kyun ye example?** Kuch akele din pehle hi bahut geele hain. Aise din par window khaali honi chahiye, aur wahan khatam hone wale sookhe daur 0 hain. Laaparwaah ginti theek wahin galat hoti hai.

Example 1 par index 0 se shuru karte hain (0-based) aur daur ka **aakhri din** fix karte hain:

- Aakhri din 0 (baarish 2): `2`. 1 sookha daur.
- Aakhri din 1 (baarish 1): `1`, `2 1` = 3. 2 sookhe.
- Aakhri din 2 (baarish 3): `3`, `1 3` = 4, `2 1 3` = 6. 2 sookhe.
- Aakhri din 3 (baarish 0): `0`, `3 0` = 3, `1 3 0` = 4, `2 1 3 0` = 6. 3 sookhe.
- Aakhri din 4 (baarish 4): `4`, `0 4` = 4, `3 0 4` = 7. 2 sookhe.
- Aakhri din 5 (baarish 1): `1`, `4 1` = 5, `0 4 1` = 5, `3 0 4 1` = 8. 3 sookhe.

`1 + 2 + 2 + 3 + 2 + 3 = 13`. Sahi.

Fixed aakhri din ke liye sookhe daur hamesha **sabse chhote** hote hain, aur wo starts ki ek line banate hain: kisi `left` se aakhri din tak. Jab ek start daur ko bahut geela bana de, to har pehle ka start bhi bahut geela hai. To `right` par khatam hone wale sookhe daur `right - left + 1` hain.

Observations:

- **Har aakhri din ke liye sookhe starts ek range `left..right` hain.**
- **Aakhri din aage badhne par `left` kabhi peeche nahi jaata,** kyunki jo daur bahut geela tha wo ek aur din jodne par bhi bahut geela rehta hai.
- **Hum daur ko unke aakhri din se ginte hain,** to har daur theek ek baar gina jaata hai.
- **Window khaali ho sakti hai.** Jab ek akela din `S` se upar ho, `left`, `right` ke paar chala jaata hai, aur us din ki ginti 0 hai.

### Brute force

Seedha tareeka har start aazmata hai aur aage din jodta hai.

```
count = 0
for l = 0 to n - 1:
    total = 0
    for j = l to n - 1:
        total = total + r[j]
        if total > S: break      // every longer stretch from l is too wet
        count = count + 1
print count
```

Ye saaf taur par sahi hai: har start ke liye ye pehle geele daur tak sookhe daur ginta hai, aur `break` safe hai kyunki total kabhi neeche nahi jaata.

Ye kitna dheema hai? Agar totals jaldi `S` paar karte hain, har start kuch dino baad ruk jaata hai. Par lambe sookhe daur me, saare 0 aur `S ≥ 0` ke saath, kuch bhi `S` paar nahi karta, aur har start aakhri din tak chalta hai. Ye `n · (n + 1) / 2` kadam hain, `n = 10^5` par lagbhag **`5 · 10^9`**. Lagbhag `10^9` simple kadam prati second ke saath, ye 1-second limit ke saamne kai second hai. Hamare tests me 0 wale `10^5` din hain. Chhote tests par brute force hamara checker hai, `brute.py`.

> **Note:** Ginti wale problems me **sabse bade jawab** wala input aksar brute force ko maarta hai, kyunki jo brute force har gini hui cheez ko ek baar chhoota hai wo kam se kam "jawab" jitne kadam karta hai. Yahan sabse bada jawab lagbhag `5 · 10^9` hai, to daur ek-ek karke ginne wala koi bhi tareeka bahut dheema hai.

### Optimal

Jawab `5 · 10^9` ho sakta hai, to hume ek kadam me kai daur ginne honge. Lesson wali window yahi karti hai.

`left`, window `r[left..right]`, aur uska `total` rakho. Har `right` ke liye:

1. **Badhao:** `total += r[right]`.
2. **Bahut geela ho to sikodo:** jab tak `total > S`, `total -= r[left]` aur `left++` karo.
3. **Gino:** `right - left + 1` jodo, `right` par khatam hone wale sookhe daur ki ginti.

Kya shrink loop ko `left <= right` jaisa guard chahiye? Yahan, nahi. Agar `left`, `right` ke paar jaaye, to window khaali hai aur uska total 0 hai, aur `0 ≤ S` kyunki `S ≥ 0`. To loop tab tak hamesha ruk jaata hai. `left = right + 1` ke saath kadam 3 `right - (right + 1) + 1 = 0` jodta hai. Akele bahut geele din ke liye theek yahi ginti hai.

Example 1 chalate hain. `S = 5`, `left = 0`, `total = 0`, `count = 0`.

- `right = 0`: `total = 2`. 1 jodo. `count = 1`.
- `right = 1`: `total = 3`. 2 jodo. `count = 3`.
- `right = 2`: `total = 6 > 5`. Din 0 (2) hatao: `total = 4`, `left = 1`. 2 jodo. `count = 5`.
- `right = 3`: `total = 4`. 3 jodo. `count = 8`.
- `right = 4`: `total = 8 > 5`. Din 1 (1) hatao: 7, `left = 2`. Ab bhi 5 se upar. Din 2 (3) hatao: 4, `left = 3`. 2 jodo. `count = 10`.
- `right = 5`: `total = 5`, 5 se upar nahi. 3 jodo. `count = 13`.

Hum 13 print karte hain. Raashiyaan 1, 2, 2, 3, 2, 3 haath wali ginti se milti hain. `right = 5` dekho: total theek 5 hai aur hum use rakhte hain, kyunki shrink condition `total > S` hai, "sookha" (`total <= S`) ka theek ulta.

Example 3 khaali window dikhata hai. `S = 4`, baarish `5 1 2 6 3`. `right = 0` par `total = 5 > 4`, din 0 hatao, `total = 0`, `left = 1`. `0 - 1 + 1 = 0` jodo. `right = 1` aur `right = 2` par window `1` aur `1 2` hai: 1 aur 2 jodo. `right = 3` par `total = 9`; 1, 2 aur khud 6 hatao; `left = 4`, 0 jodo. `right = 4` par: window `3`, 1 jodo. Kul `0 + 1 + 2 + 0 + 1 = 4`. Sahi.

**Ye sahi kyun hai?** Shrink ke baad `left` sabse chhota start hai jiske saath daur `left..right` sookha hai. Usse pehle ka har start isliye hataya gaya kyunki usse shuru hone wala koi daur, `right` par ya pehle khatam hone wala, bahut geela tha, aur din jodne se daur kabhi sookha nahi hota. `left` se `right` tak ka har start window ke andar ka daur deta hai, jiska total window ke total se zyada nahi, to wo sookha hai. To theek `right - left + 1` sookhe daur `right` par khatam hote hain, aur saare `right` par jod har sookhe daur ko ek baar ginta hai, uske aakhri din se.

**Ye O(n) kyun hai?** Shrink loop ka har chakkar `left` ko 1 badhata hai, aur `left` sirf 0 se `n` tak jaata hai. To poore program me shrink loop zyada se zyada `n` baar chalta hai. Har din ek baar judta hai aur zyada se zyada ek baar hat-ta hai: lagbhag `2n` kadam.

Ab lalchaane wale galat raaste.

Pehla hai **sirf window ko ginna**. Shrink ke baad ye natural lagta hai ki "ek sookhi window mili, 1 gino". Example 1 par ye 6 deta hai, har din ka ek. **Lekin ye galat jawab deta hai!** `right = 3` par window `1 3 0` wahan khatam hone wala akela sookha daur nahi hai: chhota `3 0`, aur akela `0`, bhi sookhe hain. Window `right` par khatam hone wala **sabse lamba** sookha daur hai; `right` par khatam hone wala har chhota daur bhi sookha hai, aur kul milake wo `right - left + 1` hain. Seekh: ginti wali window me window ki length jodo, 1 nahi.

Doosra galat raasta hai **kadmon ka kram**: shrink se pehle `right - left + 1` jodna. Example 1 me `right = 2` par window abhi bhi `2 1 3` hai total 6 ke saath, aur ye kram 2 ki jagah 3 jodta hai, geele daur `2 1 3` ko gin kar. Fix aasan hai: pehle sikodo, phir gino. Jab length padho tab window valid honi chahiye.

Teesra hai **types**. Java ya C++ me `int` count random tests par theek hai, aur tabhi fail hota hai jab jawab `2147483647` paar kare. 0 wale `10^5` dino ki line `5000050000` deti hai. `int` total bhi fail hota hai: `10^9` ke teen din `3 · 10^9` banate hain. `S`, `total` aur `count` ke liye `long long` / `long` use karo.

> **Note:** Agar shrink loop me `total > S` ko `total >= S` se badlo, to tumhe "total `S` se strictly kam" milta hai. Ye ek character badla hua wahi program hai, aur ye lesson wali at-most trick dikhata hai: **theek** `S` total wale daur ki ginti `atMost(S) - atMost(S - 1)` hai (jab `S ≥ 1`), kyunki saari values poore numbers hain.

**C++: `long long` me ginti wali window.**

```cpp
int left = 0;
long long total = 0, count = 0;
for (int right = 0; right < n; right++) {
    total += r[right];
    while (total > S) {
        total -= r[left];
        left++;
    }
    count += right - left + 1;
}
cout << count << "\n";
```

**Java: wahi `long` ke saath.**

```java
int left = 0;
long total = 0, count = 0;
for (int right = 0; right < n; right++) {
    total += r[right];
    while (total > S) {
        total -= r[left];
        left++;
    }
    count += right - left + 1;
}
System.out.println(count);
```

`S` ko bhi 64-bit number ki tarah padhna zaroori hai: Java me `in.nextLong()`, C++ me `long long S`. `10^14` ko `int` me padhna kisi window ke chalne se pehle hi galat value deta hai.

## Code likho

Agar chaal saaf hai, to code chhota hai. Pehle sanity checks:

- Kya shrink condition `total > S` hai, taaki theek `S` ka total rahe?
- Kya count shrink ke **baad** judta hai?
- Kya ye `right - left + 1` hai, 1 nahi?
- Kya `S`, `total` aur `count` sab 64-bit hain?
- Kya khaali window chalti hai (`S` se upar wala din 0 jodta hai)?

[[code-tabs]]

Saare 5 programs window ko ek din se badhaate hain, jab tak total `S` se upar hai left se din hataate hain, aur `right` par khatam hone wale sookhe daur ki ginti jodte hain. C, C++ aur Java `S`, total aur count ke liye 64-bit integers use karte hain. JavaScript me totals lagbhag `10^14` se neeche aur count `5 · 10^9` se neeche rehte hain, dono `Number` me exact (`2^53` tak exact). Java `In` reader se padhta hai, jo 10^5 numbers jaldi sambhalta hai.

## Jaancho aur seekho

Code ko Example 1 par chalao aur dekho window sikudti hai aur count badhta hai.

[[visual:dry-window-dry-run]]

Window `2 1 3` tak badhti hai, jiska total 6 hai, to 2 bahar jaata hai. Wo `1 3 0 4` tak badhti hai, jiska total 8 hai, to 1 aur 3 bahar jaate hain. Jodi gayi raashiyaan 1, 2, 2, 3, 2 aur 3 hain, aur count 13 par khatam hota hai.

**Time complexity:** O(n). Right end `n` baar chalta hai aur `left` kul milake zyada se zyada `n` baar, to kaam lagbhag `2n` kadam hai. `n = 10^5` par ye `2 · 10^5` kadam hain, jabki zeros ke sookhe daur par brute force lagbhag `5 · 10^9`.

**Space complexity:** Input ke alawa O(1).

Dilchasp observations:

- **Aakhri din se ginna quadratic jawab ko linear method me badal deta hai.** Hum daur list nahi karte; har din par kitne khatam hote hain wo jodte hain.
- **Yahan khaali window ko guard nahi chahiye,** kyunki khaali total 0 hai aur `S ≥ 0`. Product wale problem me chahiye, kyunki khaali product 1 `< K` me fail ho sakta hai.
- **Shrink me `>` ka matlab niyam me `≤`.** Shrink condition hamesha "valid" ka ulta hai.
- **Zeros stress test hain.** Wo windows ko lamba, jawab ko bada aur brute force ko dheema rakhte hain.
- **Negative values sab tod deti.** Negative din ke saath lamba daur zyada sookha ho sakta hai, aur `left` ko peeche jaana pad sakta hai.

Humne kaise test kiya:

- Brute force, har start se aage jodte hue, ne har chhota test check kiya.
- Theek `S` total wale daur check karte hain ki `<=` use hua.
- `S` se upar wale akele din khaali window check karte hain.
- 0 wale `10^5` din count ko `5000050000` banate hain aur `int` count pakadte hain; wahi test brute force se lagbhag `5 · 10^9` kadam karwata hai.
- `10^14` tak ke `S` ke saath `10^9` wale din 64-bit totals check karte hain.
- Jin samples me shrink se pehle window bahut geeli hai wo shrink se pehle ginna pakadte hain; lagbhag har test har din 1 jodna pakadta hai.

Aam galtiyan:

- `right - left + 1` ki jagah har din 1 jodna.
- Shrink se pehle jodna.
- Shrink me `total >= S`, jo theek `S` wale daur chhod deta hai.
- `int` count, `int` total, ya `S` ko `int` me padhna.
- Har start se sum phir shuru karna, lambe sookhe daur par O(n^2).
- Values negative ho sakti hon tab ye window use karna.

Is chapter ke related problems: `count-subarrays-product-below` (product aur strict limit ke saath wahi ginti ka dhaancha), `budget-longest-stretch` (wahi window, par ginti ki jagah sabse lamba daur), aur `shortest-stretch-reach-target` (sabse chhota daur jiska total target tak pahunche, jo window valid rehne tak sikodta hai).

Interview follow-ups:

- **Agar values negative ho sakti hon?** Window fail hoti hai. Prefix sums use karo: daur `l..r` sookha hai jab `pre[r] - pre[l - 1] ≤ S`, to har `r` ke liye pehle ke wo prefix sums gino jo kam se kam `pre[r] - S` hain, compressed values par Fenwick tree jaise sorted structure se, O(n log n) me.
- **Agar theek `S` total wale daur chahiye?** Non-negative poore numbers ke saath, `atMost(S) - atMost(S - 1)`. Kisi bhi integers ke saath, prefix sums ka hash map O(n) me `pre[r] - S` ginta hai.
- **Agar sabse lamba sookha daur chahiye?** Wahi window; jodne ki jagah sabse bada `right - left + 1` rakho.
- **Agar alag `S` wali kai queries hon?** Is window ke saath har query O(n) hai; bahut saari queries ke liye queries sort karo aur socho ki har `S` kaunsi windows allow karta hai.
- **Agar jawab kisi number ke modulo dena ho?** Usi modulo me jodo; window khud nahi badalti.

**Revision card:** har `right` ke liye: `total += r[right]`; `while total > S: total -= r[left], left++`; `count += right - left + 1`; 64-bit `S`, total aur count; khaali window ka total 0, to guard ki zaroorat nahi; O(n).

**Ginti wali window me window yahan khatam hone wala sabse lamba accha block hai, aur yahan khatam hone wala har chhota block bhi accha hai: uski length jodo, 1 nahi, aur tabhi jodo jab window valid ho.**
