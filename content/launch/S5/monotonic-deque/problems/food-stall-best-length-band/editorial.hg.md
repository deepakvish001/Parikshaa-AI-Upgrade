## Samasya

**Din `i` `p[i]` kamaata hai, jo negative ho sakta hai. Lagaataar din chuno, kam se kam `L` aur zyada se zyada `R`, taaki unka total jitna ho sake bada ho. Wo total print karo.**

```text
Input                 Output
7 2 3                 8
5 -8 6 2 -1 4 -3
```

Din 3 aur 4 `6 + 2 = 8` kamaate hain. Din 3 se 6 `6 + 2 - 1 + 4 = 11` kamaate, par wo booking 4 din lambi hai, aur committee zyada se zyada 3 allow karti hai. 2 ya 3 din ki bookings me 8 sabse accha hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me "best subarray sum" sun kar kai log turant Kadane's algorithm ki taraf bhaagte hain. Usse pehle extra niyam jaancho. Akeli **minimum** lambai Kadane jaisi tricks se sambhal sakti hai. **Maximum** lambai ka matlab hai purane starts ko **bhoolna** padega, aur wo sliding window hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Booking** lagaataar din `s..e` hai.
- Uski lambai `e - s + 1` **`L` aur `R` ke beech** honi chahiye, dono shaamil.
- Uski value **jod** `p[s] + ... + p[e]` hai. Din nuksaan kar sakte hain.
- Hume **sabse badi** value chahiye. Ye **negative** ho sakti hai.
- `100000` tak din, profit `-100000` aur `100000` ke beech. Total `±10^10` tak ja sakta hai.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
long long bestStretch(const vector<long long>& p, int L, int R);  // largest total
```

### Input ke baare me sawaal

- Kya `L = R` ho sakta hai? **Haan.** Tab har booking ki lambai same hai, aur hume us theek size ki best window chahiye.
- Kya `L = 1` aur `R = n` ho sakta hai? **Haan.** Tab dinon ka koi bhi non-empty block allowed hai: classic best subarray.
- Kya har din nuksaan ho sakta hai? **Haan.** Tab jawab negative hai.
- Kya best booking me nuksaan wala din ho sakta hai? **Haan.** Do bade profits ke beech chhota nuksaan rakhne layak hai.

### Output ke baare me sawaal

- Kya khaali booking, total 0, allowed hai? **Nahi.** `L >= 1`. To jawab kabhi "default se 0" nahi.
- Kya jawab 32 bits me fit hota hai? **Nahi.** `100000` din `100000` ke `10^10` hain.

### Speed ke baare me sawaal

- Kitni bookings hain? **Lagbhag `n · (R - L + 1)`**, lagbhag `5 · 10^9` tak.
- Kya har ant ke liye har lambai try kar sakte hain? **Nahi.** Wahi `5 · 10^9` hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
L = 2, R = 3, p = 5 -8 6 2 -1 4 -3   ->  8  (days 3-4)
```

**Kyun ye example?** Ye pehla sample hai. Kul milakar sabse accha block, din 3 se 6 jisme 11, bahut lamba hai. To upar ki seema sach me jawab badalti hai, aur jo hal `R` ko nazarandaaz kare wo 11 print karta hai.

```text
L = 1, R = 2, p = -5 -2 -7 -3   ->  -2  (day 2)
```

**Kyun ye example?** Ye doosra sample hai. Har booking me nuksaan hai. Jawab sabse chhota nuksaan hai, `-2`. Jo hal apna best 0 se shuru kare, "abhi kuch book nahi", wo 0 print karta hai, jo koi booking hai hi nahi.

```text
L = 3, R = 5, p = -5 9 9 -5 -5   ->  13  (days 1-3 or days 2-4)
```

**Kyun ye example?** Do acche din akele, `9 + 9 = 18`, sirf 2 din lambe hain. `L = 3` ke saath unke saath ek nuksaan wala din lena padega. Jo hal `L - 1` din ki bookings aane deta hai wo 18 print karta hai.

### Pehle prefix sums

Maan lo `pre[0] = 0` aur `pre[i] = p[1] + ... + p[i]`. Tab booking `s..e` `pre[e] - pre[s - 1]` kamaati hai. Chalo `j = s - 1` likhte hain, booking se **theek pehle** ka index. Booking `j + 1 .. e` hai, uski lambai `e - j` hai, aur:

```text
value(j, e) = pre[e] - pre[j]
L <= e - j <= R   means   e - R <= j <= e - L
```

Pehle sample ke liye:

```text
day      -    1   2   3   4   5   6   7
p        -    5  -8   6   2  -1   4  -3
index    0    1   2   3   4   5   6   7
pre      0    5  -3   3   5   4   8   5
```

Din 3 aur 4 ki booking `j = 2`, `e = 4` hai: `pre[4] - pre[2] = 5 - (-3) = 8`.

To fixed ant `e` ke liye, `e` par khatam hone wali best booking `e - R .. e - L` me `j` ke saath **sabse chhota** `pre[j]` use karti hai.

Kuch observations:

- Fixed `e` ke liye hume `min(pre[e - R .. e - L])` chahiye, prefix sums ki ek **window** par minimum.
- Jab `e` ek badhta hai, window `e - R .. e - L` ek daayen khisakti hai: `j = e - L` judta hai, `j = e - R - 1` jaata hai.
- To ye lesson ka **sliding window minimum** hai, input ki jagah array `pre` par chalaaya hua.
- Kuch ant ki window abhi nahi: `e < L` ke liye `e` par koi booking khatam nahi ho sakti. Aur shuru ke paas `e - R` negative hai; hum use bas 0 par kaat dete hain.

### Brute force

Sabse seedha idea: har ant `e` ke liye har allowed lambai try karo.

```python
best = None
for e in range(1, n + 1):
    for length in range(L, R + 1):
        if length > e:
            break
        s = pre[e] - pre[e - length]
        if best is None or s > best:
            best = s
print(best)
```

Ye sahi hai, aur chhote tests ke liye hamara brute force hai. Par ye har ant ke liye `R - L + 1` steps karta hai. `L = 1` aur `R = 50000` ke saath ye lagbhag `100000 · 50000 = 5 · 10^9` steps hai. Bahut dheema.

### Ek lubhaane wala shortcut jo fail hota hai

"**Kam se kam** `L` din ka best block" ke liye ek mashhoor trick hai: `j <= e - L` ke liye `pre[j]` ka ek running minimum rakho, aur jawab `pre[e] - running minimum` do.

```python
low = min(low, pre[e - L])
cand = pre[e] - low
```

Ye tez hai, `O(n)`, aur **jab upar ki seema na ho** tab sahi hai. Yahan ye galat hai: running minimum har purana start yaad rakhta hai, `R` din se zyada peeche wale bhi. Pehle sample par ye `e = 6` ke liye `j = 2` use karta hai aur `8 - (-3) = 11` paata hai, wo 4 din ki booking jo committee allow nahi karti. **Seekh: running minimum sirf apni window badha sakta hai. Jab window ko purane items bhoolne bhi hon, to deque chahiye.**

### Optimal

Hum **start indices `j` ka deque** rakhte hain jinke `pre[j]` front se back tak **badhte** hain. `L` se `n` tak har ant `e` ke liye, isi kram me:

1. Sabse naya allowed start `j = e - L` hai. **Back se pop karo** jab tak `pre[back] >= pre[j]`, phir **`j` push karo**.
2. **Front hatao** agar wo `< e - R` hai: wo start booking ko `R` din se lamba kar deta.
3. Front ke paas window ka sabse chhota `pre` hai, to `e` par khatam hone wali best booking `cand = pre[e] - pre[front]` kamaati hai.
4. Sabse bada `cand` `best` ki tarah rakho.

```python
def best_stretch(p, L, R):
    n = len(p)
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + p[i]
    dq = deque()
    best = None
    for e in range(L, n + 1):
        j = e - L
        while dq and pre[dq[-1]] >= pre[j]:
            dq.pop()
        dq.append(j)
        if dq[0] < e - R:
            dq.popleft()
        cand = pre[e] - pre[dq[0]]
        if best is None or cand > best:
            best = cand
    return best
```

Front ke liye `if` kaafi kyun hai? Window har step theek ek start khoti hai, `e - R - 1`, aur wo start sirf front par ho sakta hai, kyunki deque ke indices front se back tak badhte hain.

Padhte waqt deque kabhi khaali kyun nahi? Hum theek pehle `j = e - L` push karte hain, aur `e - L >= e - R` kyunki `L <= R`, to wo usi step me kabhi nahi hatta.

Chalo pehle sample par haath se chalaate hain, index 0 se, `L = 2` aur `R = 3` ke saath. Prefix sums `0 5 -3 3 5 4 8 5` hain:

```text
e  new j  pre[j]  pops at back      deque      drop front?    cand
2  0      0       -                 [0]        no             pre[2]-pre[0] = -3
3  1      5       -                 [0, 1]     no             pre[3]-pre[0] = 3
4  2      -3      1, 0              [2]        no             pre[4]-pre[2] = 8
5  3      3       -                 [2, 3]     no             pre[5]-pre[2] = 7
6  4      5       -                 [2, 3, 4]  2 < 3: drop    pre[6]-pre[3] = 5
7  5      4       4 (5 >= 4)        [3, 5]     3 < 4: drop    pre[7]-pre[5] = 1
```

Sabse accha candidate 8 hai, `e = 4` par `j = 2` ke saath: din 3 aur 4. Row `e = 6` dekho. Index 2 ka prefix sum sabse chhota hai, `-3`, aur ye `8 - (-3) = 11` deta. Par `2 < 6 - 3`, to booking 4 din lambi hoti, aur index 2 hatta hai. Deque use bhool jaata hai, jo running minimum nahi kar sakta.

> **Note:** Deque **prefix sums** par chalta hai, khud profits par nahi. Window **start positions** ki ek range hai. Yahi "prefix sums par window" wo kadam hai jo subarray samasya ko lesson ke sliding window minimum me badal deta hai.

Chalo doosra sample bhi chalaate hain, jahan har din nuksaan hai, `L = 1` aur `R = 2` ke saath. Prefix sums `0 -5 -7 -14 -17` hain:

```text
e  new j  pre[j]  pops at back      deque      drop front?    cand
1  0      0       -                 [0]        no             pre[1]-pre[0] = -5
2  1      -5      0                 [1]        no             pre[2]-pre[1] = -2
3  2      -7      1                 [2]        no             pre[3]-pre[2] = -7
4  3      -14     2                 [3]        no             pre[4]-pre[3] = -3
```

Prefix sums girte rehte hain, to har naya start purane ko pop karta hai, aur deque hamesha ek index rakhta hai: sabse naya start, yaani ek din ki booking. Ye sahi hai: jab har din nuksaan ho, to sabse chhoti allowed booking best hai, aur yahan wo ek din hai. Sabse accha candidate `-2` hai, akela din 2.

### Wrong turns

Pehla wrong turn upar dikhaaya gaya bina upar ki seema wala running minimum hai. Pehle sample par ye 11 print karta hai. **Seekh: statement ki har seema padho. Maximum lambai ka matlab hai "purane starts bhoolo", aur bhoolna hi deque ka kaam hai.**

Doosra wrong turn hai `best` ko 0 se shuru karna. Ye surakshit lagta hai, "kam se kam kuch nahi kamaaya", par khaali booking allowed nahi. Doosre sample par har booking me nuksaan hai aur jawab `-2` hai; 0 se shuru hone wala `best` 0 print karta hai. **Seekh: maximum ko pehle asli candidate se, ya sabse chhoti mumkin value se shuru karo, kabhi aisi value se nahi jo jawab nahi.**

Teesra wrong turn sabse naye start me off-by-one hai. `j = e - L + 1` push karne se `L - 1` din ki bookings aa jaati hain. `-5 9 9 -5 -5` par `L = 3` ke saath ye 2 din ki booking `9 9` maan leta hai aur 13 ki jagah 18 print karta hai. `L = 1` par ye total 0 wali khaali booking bhi maan leta hai. **Seekh: lambai ke niyam ko kaagaz par index range me badlo, `e - R <= j <= e - L`, aur sabse chhote case, `L = 1`, se jaancho.**

Chautha wrong turn Java ya C++ me `int` sums hai. `100000` tak roz ke `100000` dinon ka lamba accha season ant se bahut pehle `2147483647` paar kar jaata hai. **Seekh: prefix sums `n` ke saath badhte hain; unhe 64 bits do.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `pre` me `pre[0] = 0` ke saath `n + 1` entries hain? Haan.
- Kya `e` par loop `L` se shuru hota hai? Haan: din `L` se pehle koi booking khatam nahi hoti.
- Kya sabse naya start `j = e - L` front padhne se **pehle** push hota hai? Haan. Yahan naya item usi window ka hissa hai jiske liye push hua.
- Kya front tab hatta hai jab wo `< e - R` ho? Haan, to theek `R` ka gap allowed rehta hai.
- Kya `best` pehle candidate se, ya sabse chhoti 64-bit value se shuru hota hai? Haan.
- Kya `pre`, `cand` aur `best` 64-bit hain? Haan.

Languages par kuch notes:

- **C++**: `pre` ke liye `vector<long long>`, starts ke liye `deque<int>`, pehle `best` ke liye `LLONG_MIN`.
- **Java**: `pre` ke liye `long[]`, `head` aur `tail` ke saath `int[]` deque, pehle `best` ke liye `Long.MIN_VALUE`.
- **Python**: koi overflow nahi; pehle candidate tak `best = None`.
- **C**: `long long` aur `limits.h` se `LLONG_MIN`.
- **JavaScript**: sums `±10^10` ke andar rehte hain, `2^53` se bahut neeche, to saade numbers exact hain.

[[code-tabs]]

Code do chhote loops hai: ek prefix sums ke liye, ek unke upar sliding window minimum ke liye.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har ant ke liye ek naya start deque me judta hai, bahut peeche ka start jaata hai, aur front wahan khatam hone wali best booking deta hai.

[[visual:chaat-stall-dry-run]]

### Time complexity kya hai?

`pre` banana `O(n)` hai. Main loop me har start index ek baar push aur zyada se zyada ek baar pop hota hai. To time complexity **O(n)** hai.

| version | work per end | worst test |
|---|---|---|
| every end, every length | `O(R - L + 1)` | about `5 · 10^9` steps |
| running minimum (no upper limit) | `O(1)` | fast but wrong |
| deque over prefix sums | amortized `O(1)` | about `2 · 10^5` pushes and pops |

Chalo anti test ginte hain. Usme `n = 100000`, `L = 1`, `R = 50000` hai. Brute force har ant ke liye `50000` tak lambaiyaan try karta hai: aakhri `50000` ant ke liye ye `50000 · 50000 = 2.5 · 10^9` hai, aur pehle ant lagbhag aadha aur jodte hain, kul `3.75 · 10^9` ke kareeb jod aur comparisons. Deque zyada se zyada `100000` push aur `100000` pop karta hai.

### Space complexity kya hai?

`pre` me `n + 1` entries hain aur deque zyada se zyada `R - L + 1` indices rakhta hai: **O(n)**.

### Front hi best start kyun hai

Ant `e` ke liye front padhte waqt deque `e - R .. e - L` ke wo starts `j` rakhta hai jo kisi baad wale `pre <= pre[j]` start se "haare" nahi. Haara hua start kabhi sabse chhota nahi ho sakta, kyunki use haraane wala start bhi window me hai, aur zyada der rehta hai. Bache hue starts me `pre` front se back tak badhta hai, to front sabse chhota hai. Har step ise sach rakhta hai: back pops theek wahi starts hataate hain jinhe naya haraata hai, aur front drop wo ek start hataata hai jo window se gaya.

### Do windows ko alag rakho

Is samasya me do alag windows hain, aur unhe milana zyaadatar bugs ki wajah hai:

- **Booking** **dinon** ki window hai, `j + 1 .. e`, lambai `L` aur `R` ke beech.
- **Deque** **start indices** ki window hai, `e - R .. e - L`, size `R - L + 1`.

Jab `L = R`, deque ki window ka size 1 hai, aur deque theek ek index rakhta hai: jawab bas "`L` dinon ki best window" hai. Jab `L = 1` aur `R = n`, deque ki window baayen se hamesha badhti hai aur kabhi kuch nahi hataati, aur hal classic "keemat minus ab tak ki sabse kam keemat" scan ban jaata hai. Hamara general code dono ko bina special case ke cover karta hai.

### Padhne se pehle push, ya push se pehle padhna?

Is chapter ki night-watch samasya me nayi value nikalne ke **baad** push hoti hai, kyunki raat `i` ki window `i` se **pehle** ki raaton se bani hai. Yahan naya start `j = e - L` front padhne se **pehle** push hota hai, kyunki ant `e` ke liye wo pehle se allowed hai. Dono me niyam ek hai: **item ko tab push karo jab wo us window ka hissa ho jise tum padhne wale ho, usse pehle nahi.** Loop likhne se pehle bolo ki abhi ke step ki window me kaun se items hain. Phir lines ka kram apne aap nikal aata hai.

### Code ko ek baar phir padho

Main loop ko chaar sentences me padho. "Ek aur start allowed hota hai: uske peeche ke bade ya barabar prefix sum wale starts ab bekaar hain." "Sabse purana start ab shayad bahut peeche hai." "Front is ant ka best saathi hai." "Ab tak ki best booking yaad rakho." Pehle do sentences lesson ka sliding window minimum hain, shabd dar shabd. Aakhri do prefix-sum idea hain. Jab tum do hisse dekh lete ho, code me kuch hairaani wala nahi rehta.

### Dilchasp observations

- Jawab `max over e of (pre[e] - min of a window of pre)` hai. Ye "sliding window ka best ghataao" shape kai samasyaon me aati hai: `k` dinon ke andar best trade, seemit lambai ka best subarray, aur night-watch samasya jaise DP steps.
- Agar saare profits positive hain, best booking hamesha `R` din lambi hai: zyada din sirf jodte hain. Tab upar ki seema sab tay karti hai, isiliye hamare "longrun" tests me ek lamba accha season hai jiske chaaron or nuksaan hai.
- Agar saare profits negative hain, best booking hamesha `L` din lambi hai: har extra din sirf ghataata hai.
- Agar har prefix sum me same number jodo to jawab nahi badalta, kyunki har candidate unme se do ka farak hai. Isiliye `pre[0] = 0` sirf suvidha hai: koi bhi shuruaati value chalegi.
- Har candidate ek asli booking hai, to sabse bada candidate hamesha asli jawab hai. Hum kabhi aisa total print nahi karte jahan koi booking na pahunch sake, jo theek `best = 0` bug karta hai.
- Deque ke values `pre[j]` front se back tak badhte hain. Khud prefix sums kisi bhi tarah upar-neeche ja sakte hain.

### Apna code kaise test karo

Submit karne se pehle ye chhote cases haath se try karo:

- `7 2 3` ke saath `5 -8 6 2 -1 4 -3`: `8` print hona chahiye. `R` nazarandaaz karne par 11.
- `4 1 2` ke saath `-5 -2 -7 -3`: `-2` print hona chahiye. 0 se `best` 0 deta hai.
- `5 3 5` ke saath `-5 9 9 -5 -5`: `13` print hona chahiye. `L - 1` din allow karne par 18.
- `6 1 2` ke saath `4 4 4 4 4 4`: `8` print hona chahiye.
- `3 1 3` ke saath `0 -1 0`: `0` print hona chahiye. Yahan 0 asli jawab hai.

Phir `n` 15 tak, profit `-10` se `10` tak, aur `L <= R` ke saare chunaav wale kuch sau random tests par brute force se compare karo. Chhote profits maayne rakhte hain: wo kai barabar prefix sums banate hain, aur barabar values hi wo jagah hain jahan back pop me `>=` banaam `>` maayne rakh sakta tha. Yahan dono sahi hain, kyunki same prefix sum wale do starts same total dete hain, aur baad wala window me zyada der rehta hai. Phir bhi aise daavon ka pakka hone ka sabse tez tareeka stress test hai.

### Hamare anti tests kaise bane hain

Random profits zyaadatar acchi bookings ko chhota banate hain, to dheema program bhi un par theek dikh sakta hai. Hamare anti tests har galat idea ko chot pahunchaane ke liye chune gaye hain. `L = 1` aur `R = 50000` wala test brute force se zyaadatar ant ke liye pachaas hazaar lambaiyaan try karwaata hai. Jis test me har din nuksaan ho wo 0 se shuru hone wala `best` pakadta hai. Ek lamba accha season, `R` se lamba aur gehre nuksaan se ghira, bina upar ki seema wale running minimum se bahut lambi booking print karwaata hai. Lagbhag har din `100000` ke paas wale profits prefix sums ko `2^31` se aage le jaate hain.

### L = R se ek jaldi jaanch

`5 2 2` lo `1 2 3 4 5` ke saath. Har booking theek 2 din hai, to jawab padosiyon ki best jodi hai, `4 + 5 = 9`. Code me starts ki window `e - 2 .. e - 2` me ek index hai, to har step `j = e - 2` push karta hai, aur purana front `e - 3` turant hatta hai. Candidates `3, 5, 7, 9` hain. Agar tumhara code yahan kuch aur print kare, to bug window ki seemaon me hai, deque me nahi, kyunki size 1 ki window deque ke liye tay karne ko kuch nahi chhodti. Aisi chhoti jaanch bug ko "index range galat hai" ya "deque logic galat hai" me baant deti hai, aur khoj aadhi kar deti hai.

### Asli duniya me ye kahan dikhta hai

Minimum aur maximum lambai wali bookings aam hain: ek hall jo kam se kam 2 aur zyada se zyada 7 din ke liye book ho, 3 se 12 mahine ka machine lease, chhote season ke liye kiraye ka festival stall. Investors price history me ek se chhe mahine ke beech ka best daur dhoondhte hain. Engineers 10 se 60 seconds ke beech ki wo window dhoondhte hain jisme sensor ka total signal sabse zyada ho. Har baar prefix sums "dinon ke block" ko "do indices" me badalte hain, aur sliding window minimum best saathi chunta hai. Jab tum pattern jaan lete ho, to use un samasyaon me bhi pehchaanoge jo windows ka naam bhi nahi leti, sirf "kam se kam" aur "zyada se zyada".

### Aam galtiyan

Yahan lagbhag har galti seemaon me hai, deque me nahi. Index range `e - R <= j <= e - L` apne code ke upar comment ki tarah likho, aur har line ko usse milao.

- "Kam se kam `L`" trick use karna aur upar ki seema bhoolna.
- Jab har booking me nuksaan ho tab `best` 0 se shuru karna.
- `e - L` ki jagah `e - L + 1` push karna, jo `L - 1` din allow karta hai.
- Front ko `<= e - R` se hataana, jo theek `R` din mana karta hai.
- `e` ko 1 se chalana aur aisi window padhna jo abhi shuru nahi hui.
- `int` prefix sums.
- Deque ko `pre` ki jagah `p` par chalana.
- `e - R` ko haath se 0 par kaatna aur phir galti se index 0 bhi hataana: kaam front check ko karne do.

### Hamare tests ke edge cases

Profit aur nuksaan wala ek din, `L = R`, `L = R = n`, `L = 1` ke saath `R = 1` aur `R = n`, saare nuksaan, saare zero, `R` se lamba accha season, do acche din jo akele bahut chhote hain, booking ke andar rakhne layak chhota nuksaan, `±10^10` ke totals, aur anti tests jahan har lambai try karne me arabon steps lagte hain.

### Interview follow-ups

- "Committee `L` aur `R` din ke beech ki **sabse buri** booking ke baare me chetaana chahti hai." Bhoomikaayein ulat do: har ant ke liye window ka **sabse bada** prefix sum ghataao, to girte `pre[j]` wala deque rakho, aur sabse chhota candidate lo. Ya bas har profit ko negative karo aur wahi code chalao.
- "Best booking ke din bhi print karo." Best candidate ka `j` rakho: booking `j + 1 .. e` hai.
- "Total ki jagah **average** profit maximise karo." Ye mushkil samasya hai: jawab `x` par binary search karo, har din se `x` ghataao, aur poochho "kya total `>= 0` wali koi booking hai?" Har check bilkul yahi samasya hai.
- "Do bookings jo overlap na karein, har ek `L` aur `R` din ke beech." Baayen se har din par ya usse pehle khatam hone wali best booking, aur daayen se har din par ya uske baad shuru hone wali best booking nikaalo, phir milao.
- "Kai sawaalon ka jawab do: list ke har jode `(L, R)` ke liye best total print karo." Is tareeke se har sawaal `O(n)` hai, to `q` sawaal `O(q · n)` hain. `100000` dinon par kuch sau sawaalon ke liye ye theek hai. Bahut zyada sawaalon ke liye alag idea chahiye, aur ye batana ki tumhara hal kahan kaafi nahi rehta, apne aap me accha jawab hai.
- "Committee ek niyam jodti hai: booking me din `x` nahi ho sakta." Dinon ko `x` se pehle aur `x` ke baad ke hisse me baanto, aur har ek hal karo.

**Reflection: prefix sums dinon ke block ko indices ki jodi me badalte hain, lambai ki seemaayein allowed starts ki window ban jaati hain, aur best start prefix sums par sliding window minimum hai. Running minimum sirf yaad rakh sakta hai; deque bhool bhi sakta hai.**
