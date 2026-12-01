## Samasya

**Dukaanein ek row me khadi hain; dukaan `i` `w_i` chaudi hai aur uska chhajja `h_i` uncha hai. Saath-saath ki dukaanon ke ek hisse par banner utna chauda ho sakta hai jitna hissa, aur utna uncha jitna uska sabse neecha chhajja. Saare hisson par sabse bada banner area, `min(h) × sum(w)`, dhoondho.**

```text
Input        Output
4            12
2 1 3 1
4 6 1 5
```

Dukaanein 0 aur 1 ek banner banati hain jo 3 metre chauda aur 4 centimetre uncha hai: area 12. Chaaron dukaanein lene par chaudai 7 milti hai par unchai 1, sirf 7. Dukaan 2 wo neechi dukaan hai jo use rakhne wale har hisse ko bigaad deti hai.

## Samasya samjho

Seedhe code par mat koodo. Ye revision ki samasya hai, to isme module ke do ideas mile hain. Ek recursion hai jo range ko aadha karti hai. Doosra dono aadhon ko jodne ka ek dhyaan bhara tareeka hai. Statement dono me se kisi ka naam nahi leta.

> **Note:** Jab samasya sabse achha **hissa** (ek lagaataar range) maange aur `n` `10^5` ho, to hisson ki ginti, lagbhag `n^2 / 2`, sabse pehle nikaalne wali cheez hai. `5 · 10^9` hisse ek-ek karke nahi aazmaye ja sakte, to plan ko har hisse ko dekhne se bachna hoga.

Chalo statement ko uske **key hisson** me todte hain:

- Ek row me `n` **dukaanein** hain. Dukaan `i` ki ek **chaudai** `w_i` aur ek **chhajje ki unchai** `h_i` hai.
- Ek **hissa** dukaanein `l..r` hai, saath-saath, `l ≤ r` ke saath. Ek dukaan bhi ek hissa hai.
- Hisse par banner `min(h_l..h_r)` uncha aur `w_l + ... + w_r` chauda hai.
- Hume saare hisson par **sabse bada area** chahiye.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
long long bestArea(int lo, int hi) {
    // return the largest min(h) * sum(w) over all stretches inside shops lo..hi
}
```

Abhi body nahi pata. Par input (do arrays), output (ek number) aur uska type pata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Tab jawab `h_0 × w_0` hai.
- Kya do dukaanon ki unchai barabar ho sakti hai? **Haan.** Isse kuch khaas nahi badalta.
- Kya saari chaudai 1 hai? **Nahi.** Yahi is samasya ko barabar bars ki row se alag banata hai: chaudi dukaan zyada ginti hai.
- Kya hissa kisi dukaan ko chhod sakta hai? **Nahi.** Hamesha saath-saath ki dukaanein.
- Kya dukaanein unchai ke kisi khaas kram me di gayi hain? **Nahi.** Unchai badh sakti hai, ghat sakti hai ya uchhal sakti hai; hamare tests me teeno hain.
- Kya hissa poori row ho sakta hai? **Haan**, aur saari unchai barabar ho to wahi hamesha sabse achha hai.

### Numbers ke baare me sawaal

- Ek area kitna bada ho sakta hai? Unchai `10^9` tak, chaudai `10^5 · 10^4 = 10^9` tak, to area `10^18` tak jaata hai. Ye signed 64-bit integer me aa jaata hai (lagbhag `9.2 · 10^18` tak), par 32 bits me nahi.
- Kya jawab kabhi 0 hota hai? **Nahi.** Har unchai aur chaudai kam se kam 1 hai.

### Output ke baare me sawaal

- Ek number? **Haan**, sabse bada area.
- Kya hum batate hain kaunsa hissa? **Nahi.**

> **Note:** C++ aur Java me `long long area = low * width;` tabhi surakshit hai jab `low` aur `width` pehle se 64-bit hon. Agar dono `int` hain, to gunaa pehle `int` me hota hai, ghoom jaata hai, aur tab copy hota hai. Hamara doosra sample, area `29999999970000`, ise pakadta hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle teen examples dekhte hain.

```text
n = 2, w = [1, 1], h = [10, 2]   ->  10
```

**Kyun ye example?** Lambi dukaan akeli jodi ko maat deti hai (`2 × 2 = 4`). Jo solution hamesha poori row leta hai, ya maanta hai ki chauda behtar hai, wo 4 print karta hai.

```text
n = 4, w = [3, 1, 1, 3], h = [2, 9, 9, 2]   ->  18
```

**Kyun ye example?** Sabse achha banner **beech** ki do lambi dukaanon par hai, `9 × 2 = 18`. Agar hum row ko do aadhon, `[0, 1]` aur `[2, 3]`, me kaatein, to sabse achha banner kaat ke aar-paar hai. Koi aadha use akele nahi dekh sakta. Ye dikhata hai ki har split ko uske aar-paar jaane wale hisse bhi sambhaalne honge.

```text
n = 4, w = [2, 5, 2, 3], h = [4, 7, 5, 1]   ->  36
```

**Kyun ye example?** Dukaanein 1 aur 2 `5 × 7 = 35` banati hain. Left me dukaan 0 jodne se (2 metre, chhajja 4) `4 × 9 = 36` milta hai, sabse achha. Uski jagah right me dukaan 3 jodna lalchata hai, kyunki wo zyada chaudi hai (3 metre), par uska chhajja sirf 1 hai, aur banner `1 × 10 = 10` par gir jaata hai. Hissa badhate waqt chaudi dukaan lalchati hai, par asal me uska neecha chhajja matter karta hai. Ye example "chaudi dukaan ki taraf badho" wale idea ko tod deta hai.

Kuch observations:

- **Observation 1:** ek tay hisse ka area tay hai. Mushkil ye hai ki `n(n + 1) / 2` hisse hain.
- **Observation 2:** row ko beech me kaato, dukaan `mid` aur dukaan `mid + 1` ke beech. Har hissa theek teen groups me se ek me hai: poora left aadhe me, poora right aadhe me, ya **crossing** (usme `mid` aur `mid + 1` dono hain).
- **Observation 3:** pehle do groups aadhi dukaanon par wahi samasya hain. Ye recursion ka kaam hai. Sirf crossing group naya hai.
- **Observation 4:** ek crossing hissa ek tukda hai jo `mid` par khatam hota hai (left jaate hue), ek tukde se juda jo `mid + 1` se shuru hota hai (right jaate hue). Uski unchai dono tukdon ke minimums me chhota hai.

### Brute force

Left sira `l` tay karo. Right sira `r` ko `l` se `n - 1` tak le jao, chalti minimum unchai aur chalti chaudai rakhte hue. Har hissa ek baar jaancha jaata hai, har ek `O(1)` me.

```python
best = 0
for l in range(n):
    low = h[l]
    width = 0
    for r in range(l, n):
        low = min(low, h[r])
        width += w[r]
        best = max(best, low * width)
```

Ye sahi aur bahut chhota hai. Pehle sample par ye 10 hisse jaanchta hai. Par `n = 10^5` ke liye ye lagbhag `5 · 10^9` hisse jaanchta hai. `10^9` simple steps per second par bhi ye C++ me paanch second hai, aur limit ek hai. **Seekh: jab har jodi `(l, r)` ek ummeedwar ho, to `n = 10^5` unhe ek-ek karke jaanchne ka raasta band kar deta hai.**

### Optimal

Observation 2 ek divide and conquer ki shakal deta hai, merge sort jaisi hi shakal:

```text
bestArea(lo, hi):
    if lo == hi: return h[lo] * w[lo]           # one shop
    mid = (lo + hi) / 2
    return max(bestArea(lo, mid),               # all in the left half
               bestArea(mid + 1, hi),           # all in the right half
               crossBest(lo, mid, hi))          # crossing the middle
```

Do recursive calls ke liye leap of faith use karo: bharosa karo ki `bestArea(lo, mid)` `lo..mid` ke andar ke hisson ka sabse achha area lautata hai, aur right ke liye bhi wahi. Tab hume sirf `crossBest` chahiye, un hisson me sabse achha area jinme `mid` aur `mid + 1` dono hain. Agar `crossBest` `O(hi - lo)` time leta hai, to poora algorithm `O(n log n)` hai, merge sort ki tarah.

**Sabse achha crossing hissa linear time me kaise dhoondhein?** Sabse chhote crossing hisse se shuru karo, dukaanein `mid` aur `mid + 1`. Phir use ek-ek dukaan badhao, left ya right, jab tak wo `lo..hi` ko na dhak le. Har size par uska area gino aur sabse achha rakho. Sawaal sirf ye hai ki har step par kaunsi taraf badhein. Niyam:

> Us taraf badho jiski agli dukaan **lambi** hai. Agar ek taraf koi dukaan nahi bachi, to doosri taraf badho.

```python
def cross_best(h, w, lo, mid, hi):
    i, j = mid, mid + 1
    low = min(h[i], h[j])
    width = w[i] + w[j]
    best = low * width
    while i > lo or j < hi:
        if j < hi and (i == lo or h[j + 1] >= h[i - 1]):
            j += 1
            low = min(low, h[j])
            width += w[j]
        else:
            i -= 1
            low = min(low, h[i])
            width += w[i]
        best = max(best, low * width)
    return best
```

Niyam ke peeche ka idea: banner badhne par uski unchai sirf neeche ja sakti hai, to hum chahte hain ki wo jitna ho sake **dheere** gire. Lambi agli dukaan use kam girati hai (ya bilkul nahi). Ye greedy kai crossing hisson me se sirf `hi - lo` dekhta hai, to hume prove karna hoga ki ye sabse achha kabhi nahi chookta.

#### Greedy sabse achha crossing banner kyun dhoondhta hai: ek proof

Maano `W` ek sabse achha crossing hissa hai, sabse neeche chhajje `m` ke saath. `W` ke andar har dukaan ki unchai kam se kam `m` hai. Greedy window `G` ko `{mid, mid + 1}` se badhte dekho. Shuru me `G` `W` ke andar hai (har crossing hisse me dono beech ki dukaanein hain).

**Daava:** jab tak `G` me poora `W` nahi aaya, greedy jo bhi dukaan jodta hai uski unchai kam se kam `m` hai.

Kyun? Maano `G` `W` ke andar hai par uske barabar nahi. Tab `G` ki kam se kam ek taraf `W` ki ek dukaan bagal me hai, aur wo dukaan kam se kam `m` lambi hai.

- Agar dono taraf `W` ki dukaanein bagal me hain, to greedy unme se ek jodta hai: unchai kam se kam `m`.
- Agar sirf ek taraf `W` ki dukaan bagal me hai, to doosri taraf ki agli dukaan `W` ke bahar hai (ya hai hi nahi). Agar doosri taraf koi dukaan nahi, to greedy ko `W` wali taraf leni hi padti hai. Agar hai, to greedy dono agli dukaanon me se lambi leta hai, aur `W` wali taraf ki dukaan kam se kam `m` hai, to wo jo bhi le wo kam se kam `m` lambi hai.

To `G` ko sirf `≥ m` unchai ki dukaanein milti hain jab tak pehli baar usme poora `W` na aa jaaye. Us pal `G` me `W` hai (shayad kuch extra dukaanein bhi), uska sabse neecha chhajja kam se kam `m` hai, aur uski chaudai kam se kam `W` ki chaudai hai kyunki chaudai positive hai. To us pal `G` ka area kam se kam `m × width(W)` hai, yaani `W` ka area. Greedy wo area record karta hai, to uska best kam se kam sabse achha crossing area hai. Aur wo jo bhi record karta hai wo ek asli crossing hissa hai, to wo kabhi zyada nahi. ∎

Dhyaan do proof ye use karta hai ki chaudai **positive** hai: bada window kabhi patla nahi hota. Isiliye yahi greedy alag chaudai ke saath bhi kaam karta hai, sirf barabar wali ke saath nahi.

#### Index 0 se haath se chalao

Pehla sample chalate hain: `w = [2, 1, 3, 1]`, `h = [4, 6, 1, 5]`. Recursion tree, har call ke lautaye value ke saath:

```text
                    bestArea(0, 3) = 12
                  /                    \
        bestArea(0, 1) = 12        bestArea(2, 3) = 5
         /          \               /          \
  bestArea(0,0)=8  bestArea(1,1)=6  bestArea(2,2)=3  bestArea(3,3)=5
```

Frames, us kram me jisme wo khatam hote hain:

```text
bestArea(0, 0): one shop, 4 * 2 = 8
bestArea(1, 1): one shop, 6 * 1 = 6
bestArea(0, 1): mid = 0, crossing starts at shops 0..1: min(4, 6) * (2 + 1) = 12
                nothing left to grow; returns max(8, 6, 12) = 12
bestArea(2, 2): one shop, 1 * 3 = 3
bestArea(3, 3): one shop, 5 * 1 = 5
bestArea(2, 3): mid = 2, crossing shops 2..3: min(1, 5) * (3 + 1) = 4
                returns max(3, 5, 4) = 5
bestArea(0, 3): mid = 1, crossing below; returns max(12, 5, 7) = 12
```

Top call ka crossing step, `crossBest(0, 1, 3)`:

```text
start  i=1, j=2   shops 1..2   low = min(6, 1) = 1   width = 4   area 4
next left is h[0] = 4, next right is h[3] = 5: grow right
       i=1, j=3   shops 1..3   low = 1               width = 5   area 5
right side is done: grow left
       i=0, j=3   shops 0..3   low = 1               width = 7   area 7
best crossing = 7
```

Jawab 12 hai, dukaanon 0..1 se, jise left aadhe ne khud dhoondh liya. Yahan har crossing hissa 1 wale chhajje wali dukaan 2 ko rakhta hai, to crossing best chhota hai.

#### Beech wale example par haath se chalao

`w = [3, 1, 1, 3]`, `h = [2, 9, 9, 2]`. Aadhe `bestArea(0, 1) = max(6, 9, 2 · 4) = 9` aur `bestArea(2, 3) = max(9, 6, 8) = 9` dete hain. Top crossing step:

```text
start  i=1, j=2   shops 1..2   low = 9   width = 2   area 18
next left h[0] = 2, next right h[3] = 2: equal, grow right
       i=1, j=3   shops 1..3   low = 2   width = 5   area 10
       i=0, j=3   shops 0..3   low = 2   width = 8   area 16
best crossing = 18
```

Jawab `max(9, 9, 18) = 18` hai. Ye wo case hai jahan crossing hissa hi asli baat hai: uske bina program 9 print karta hai.

#### Ek bada crossing step, step by step

Chhote samples greedy ki chaal chhupa dete hain, to aath dukaanein lete hain:

```text
shop    0  1  2  3  4  5  6  7
w       1  2  1  3  2  1  1  2
h       3  5  6  4  7  2  8  5
```

Top call me `lo = 0`, `hi = 7`, `mid = 3`. Left aadha `0..3` 24 lautata hai (dukaanein 1..3, unchai 4, chaudai 6). Right aadha `4..7` 15 lautata hai (dukaanein 6..7, unchai 5, chaudai 3). Ab crossing step:

```text
start  shops 3..4   low = 4   width = 5    area 20
left h[2] = 6, right h[5] = 2: grow left
       shops 2..4   low = 4   width = 6    area 24
left h[1] = 5, right h[5] = 2: grow left
       shops 1..4   low = 4   width = 8    area 32
left h[0] = 3, right h[5] = 2: grow left
       shops 0..4   low = 3   width = 9    area 27
left side done: grow right
       shops 0..5   low = 2   width = 10   area 20
       shops 0..6   low = 2   width = 11   area 22
       shops 0..7   low = 2   width = 13   area 26
best crossing = 32
```

Jawab `max(24, 15, 32) = 32` hai, dukaanon 1..4 se. Dekho greedy ne dukaan 5 ko kaise taala, jiska chhajja sirf 2 hai: wo left badhta raha jab tak left taraf lambi thi, aur dukaan 5 tabhi li jab kuch aur nahi bacha. Is range ke `4 · 4 = 16` crossing hisson me se greedy ne sirf 7 dekhe, aur proof batata hai ki 16 me sabse achha unhi me hai.

#### Humne greedy ko kaise test kiya

Proof wala greedy achha hai; proof **aur** jaanch wala greedy behtar. Ye samasya likhte waqt humne divide and conquer ko brute force ke khilaaf 1 se 12 dukaanon ki hazaaron random rows par chalaya, chhoti chaudai aur unchai ke saath taaki barabari aur neechi dukaanein aksar aayein. Har jawab mila. Humne "chaudi dukaan ki taraf badho" niyam ke saath bhi yahi kiya, aur jaldi hi ek antar dikh gaya: aise hi upar ka teesra example mila. Ye aadat copy karne layak hai. Jab tum ek greedy step banao, to dheema, saaf sahi version bhi likho, aur apne proof par bharosa karne se pehle ek chhote random test ko counterexample dhoondhne do.

#### Galat raaste jo dekhne layak hain

**Galat raasta 1: chaudi dukaan ki taraf badhna.** "Area unchai guna chaudai hai, to zyada chaudai lo" natural lagta hai. Teesre example me crossing window dukaanon 1..2 se shuru hota hai (area 35). Right ki agli dukaan zyada chaudi hai (3 metre, 2 ke muqable), to ye niyam use leta hai, aur unchai 1 par gir jaati hai. Uske baad har window me dukaan 3 hai, aur area 36 wala hissa 0..2 kabhi banta hi nahi. **Seekh: greedy ko us cheez ki raksha karni chahiye jo sirf bigad sakti hai (minimum unchai); chaudai to waise bhi badhti hai.**

**Galat raasta 2: crossing hisse bhoolna.** Bina crossing step ke `bestArea = max(left, right)` sabse achhi **akeli dukaan** lautata hai, kyunki har call ek akeli dukaan par khatam hoti hai. `[2, 9, 9, 2]` par ye 9 print karta hai. **Seekh: divide and conquer me combine step ko wo sab cover karna chahiye jo do aadhe nahi dekh sakte.**

**Galat raasta 3: sabse neechi dukaan par kaatna.** Ek aur natural recursion: `lo..hi` me sabse neechi dukaan `k` banner `h_k × (all widths)` deti hai; baaki har achha hissa `k` se bachta hai, to `lo..k-1` aur `k+1..hi` par recurse karo. Ye sahi hai, par agar unchai lagaataar badhti hai, to sabse neechi dukaan hamesha left sire par hoti hai. Har call ek dukaan hatati hai aur minimum dhoondhne ke liye baaki ko scan karti hai: `O(n^2)` time, aur `n` frames gehri, `10^5` frames. Badhti aur ghatti unchai wale hamare anti tests theek yahi hain. **Seekh: split tabhi madad karta hai jab wo samasya ko lagbhag barabar size ke hisson me kaate. Beech me kaatna iski guarantee deta hai.**

**Galat raasta 4: `int` areas.** `int` values ke saath `low * width` jaise hi area `2147483647` paar kare, ghoom jaata hai. Doosre sample ka area `29999999970000` hai. **Seekh: 64 bits me guna karo, sirf 64 bits me store nahi.**

#### Sabse neechi dukaan par kaatna, numbers me

Galat raasta 3 ko kareeb se dekhna chahiye, kyunki wo galat jawab nahi hai; wo sahi jawab hai jo bahut der se aata hai. Badhti unchai wali paanch dukaanein lo, `h = [1, 2, 3, 4, 5]`, sab ek metre chaudi. Calls ye hain:

```text
range 0..4: lowest shop 0, banner 1 * 5 = 5, recurse on 1..4
range 1..4: lowest shop 1, banner 2 * 4 = 8, recurse on 2..4
range 2..4: lowest shop 2, banner 3 * 3 = 9, recurse on 3..4
range 3..4: lowest shop 3, banner 4 * 2 = 8, recurse on 4..4
range 4..4: banner 5 * 1 = 5
```

Jawab, 9, sahi hai. Par har call ne sabse neechi dukaan dhoondhne ke liye apni poori range scan ki: `5 + 4 + 3 + 2 + 1` steps, aur calls paanch gehri nested thin. `10^5` badhti dukaanon ke liye ye lagbhag `5 · 10^9` steps aur stack par `10^5` frames hain, jo 8 MB stack wale C++ program aur zyadatar judges par Java program ko crash kar deta hai. Beech me kaatna wahi jawab zyada se zyada 17 frames aur lagbhag `1.7 · 10^6` steps me deta hai. Antar sirf ye hai ki hum **kahan** kaatte hain.

#### Module ke do ideas kahan milte hain

Recursion wala hissa module ke pehle chapter ka leap of faith hai: hum aadhon ko trace nahi karte, un par bharosa karte hain. Merge wala hissa merge sort chapter ki seekh hai, ki beech ke aar-paar ka kaam ek linear pass me ho sakta hai agar hum use sahi kram me chalein. Merge sort me sahi kram tha "chhota head lo". Yahan wo hai "lambi padosi dukaan ki taraf badho". Dono chhote greedy niyam hain chhote proofs ke saath, aur dono combine step ko linear banate hain, jo `n^2` ko `n log n` me badalta hai.

#### Ye `O(n log n)` kyun hai?

Maano `T(n)` `n` dukaanon ka time hai. Do aadhe `2 T(n / 2)` lete hain aur crossing step lagbhag `n` (wo range ki har dukaan zyada se zyada ek baar jodta hai). To `T(n) = 2 T(n / 2) + O(n)`. Ye merge sort ka recurrence hai. Iske recursion tree me `log2 n` levels hain, aur har level kul `O(n)` kaam karta hai, kyunki ek level ki ranges overlap nahi karti. `n = 10^5` ke liye ye lagbhag `17` levels aur crossing loop ke `1.7 · 10^6` steps hain. Brute force ko `5 · 10^9` chahiye.

```text
level 0:  one range of n shops            work n
level 1:  two ranges of n/2               work n
level 2:  four ranges of n/4              work n
...
level 17: n ranges of 1 shop              work n
```

#### Kitni gehri, kitni memory?

Recursion ki gehraai levels ki ginti hai, `10^5` dukaanon ke liye lagbhag `17` (`log2 10^5 ≈ 16.6`). Ye bahut chhoti hai, to kisi language me stack ki pareshani nahi, sabse neechi dukaan wale idea ke ulat, jo `10^5` gehra ja sakta hai. Memory do arrays hai, `O(n)`, plus `O(log n)` frames.

> **Note:** JavaScript numbers sirf `2^53 ≈ 9 · 10^15` tak exact hain, aur hamare areas `10^18` tak jaate hain. Isliye JavaScript reference areas ko `BigInt` me rakhta hai. Unchai, chaudai aur chalte jod normal numbers rehte hain, kyunki wo kahin chhote hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya base case ek dukaan hai, jo `h[lo] * w[lo]` lautata hai? Haan.
- Kya `mid = (lo + hi) / 2` hai, aur kya aadhe `lo..mid` aur `mid + 1..hi` range ko bina overlap ke dhakte hain? Haan.
- Kya crossing step `mid` aur `mid + 1` **dono** se shuru hota hai? Haan.
- Kya wo **lambi** agli dukaan ki taraf badhta hai, aur ek taraf khatam hone par bachi taraf leta hai? Haan.
- Kya area **har** badhne ke step ke baad gina jaata hai, pehle window samet? Haan.
- Kya `low`, `width` aur area 64-bit hain? Haan.

Python, C++ aur Java references `left_best`, `right_best`, `cross` aur `res` ko naam wale variables me rakhte hain, taaki dry run har combine dikha sake.

[[code-tabs]]

C aur JavaScript references wahi plan follow karte hain. JavaScript areas ko `BigInt` me rakhta hai, jaisa upar ka note batata hai, aur pehle ek mota `Number` value jaanchta hai taaki har step par `BigInt` na banaye.

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: hisson ke teen groups aur greedy ka proof.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain. Chaar akeli dukaanein apne area lautati hain, phir har range apne do aadhon ko apne sabse achhe crossing banner ke saath jodti hai.

[[visual:banner-dry-run]]

### Time complexity kya hai?

`T(n) = 2 T(n / 2) + O(n)`, to Time complexity `O(n log n)` hai: `n = 10^5` ke liye lagbhag `1.7 · 10^6` crossing steps. Brute force `O(n^2)` hai, lagbhag `5 · 10^9` steps.

### Space complexity kya hai?

Arrays ke liye `O(n)` aur recursion ke liye `O(log n)`, lagbhag 17 frames.

### Dilchasp observations

- Divide and conquer ka dhaancha merge sort aur inversions ginne jaisa hi hai: dono aadhe hal karo, phir beech ke aar-paar wala sambhaalo. Samasya se samasya sirf crossing step badalta hai.
- Crossing step ek **proof wala greedy** hai. Kai greedy ideas sahi lagte hain aur galat hote hain; yahan proof ek baat par tika hai, ki greedy window tab tak kam se kam `m` ki unchai rakhta hai jab tak wo sabse achhe window ko dhak na le.
- Bada window kabhi patla nahi hota, kyunki chaudai positive hai. Zero ya negative chaudai ke saath proof toot jaata.
- Poori row ka jawab hamesha teen tarah ke hisson me se ek hai, aur har hissa theek ek call me gina jaata hai: wo call jiske beech ko wo cross karta hai (ya neeche ek akeli dukaan). Isiliye koi hissa do baar nahi jaancha jaata aur koi nahi chhootta, jabki unme se zyadatar ko kabhi ek-ek karke dekha hi nahi jaata.
- Saari chaudai 1 ho to ye classic "bars ke neeche sabse bada rectangle" samasya hai. Alag chaudai tareeke ko bilkul nahi badalti.
- Stack ke saath ek `O(n)` tareeka bhi hai, jo har dukaan ke liye dhoondhta hai ki wo sabse neechi rehte hue left aur right kitna faile. Tum use stacks stage me mil sakte ho. Yahan ka divide and conquer prove karne me aasaan aur kaafi tez hai.

### Aam galtiyan

- Crossing hisse bhoolna.
- Chaudi dukaan ki taraf badhna, ya hamesha pehle right badhna.
- Crossing window sirf `mid` se shuru karna, jo non-crossing hisse ginta hai (nuksaan nahi par bekaar) aur, agar loop do dukaanon ke liye likha ho, range ke bahar padh sakta hai.
- `int` areas, ya `int` gunaa ko `long` me store karna.
- Sabse neechi dukaan par kaatna aur sorted unchai par `O(n^2)` time aur `10^5`-gehri recursion me phansna.

### Hamare tests kaunse edge cases jaanchte hain

Ek dukaan (sabse chhota aur sabse bada akela area), do dukaanein jahan ek ya dono jeetti hain, badhti unchai, ghatti unchai, ek ghaati (uncha sira, neecha beech), saari unchai barabar (poori row jeetti hai), patli lambi dukaanon ke beech chaudi neechi dukaanein, ek aadhe ke poore andar sabse achha hissa, theek beech ke aar-paar sabse achha hissa, `8 · 10^13` aur `29999999970000` ke areas, aur sorted unchai wali `10^5` dukaanein.

### Interview follow-ups

- "Sabse achha hissa bhi print karo." Har call se area ke saath uska `l` aur `r` lautao; crossing step apna best record karte waqt `i` aur `j` jaanta hai.
- "Ise `O(n)` me karo." Ek monotonic stack use karo: har dukaan ke liye har taraf sabse paas ki neechi dukaan dhoondho; us dukaan ko sabse neecha rakhne wala banner unke beech ki dukaanon par failta hai. Chaudai ke prefix sums `O(1)` me chaudai dete hain.
- "Agar banner zyada se zyada `H` uncha ho sake to?" Unchai ke roop me `min(H, lowest awning)` lo. Proof phir bhi chalta hai, kyunki `min(H, ·)` unchai ka kram banaye rakhta hai.
- "Dukaanein ek gol chakkar ke chaaron taraf hain, to dukaan `n - 1` dukaan `0` ke bagal me hai." Tab hissa ghoom kar aa sakta hai. Row ko double karo (dukaanein `0..n-1` aur phir wahi dukaanein dobara) aur sirf zyada se zyada `n` dukaanon ke hisse allow karo. Crossing step ko ek aur jaanch chahiye, ki window kabhi `n` dukaanon se aage na badhe.
- "Har dukaan wala per metre `w_i` rupees deta hai aur hume per rupee sabse achhe area wala banner chahiye." Isse score badalta hai, aur greedy ka proof shuru se dobara jaanchna padega. Proof apne score se bandha hai; kabhi greedy step ko bina ye dobara padhe reuse mat karo ki wo kyun chala tha.
- "Kai sawaal, har ek dukaanon `a..b` ki ek range par." Tab pehle se taiyaari madad karti hai; divide and conquer ek segment tree ban jaata hai jo har node par ranges jodne layak jaankari rakhta hai. Ye baad ke stage ka topic hai.

**Reflection: is samasya ne module ke do tools jode. Divide and conquer ne row ko merge sort ki tarah baanta, to sirf beech ke aar-paar wale hisse naye the, aur chhote proof wale ek greedy ne unme sabse achha linear time me dhoondha, kul milakar `O(n log n)` me.**
