## Samasya

**`m` batteries hain jinke charge `c[i]` ghante hain, aur `q` raatein hain jinme har ek me `g` guards hain. Har raat ke liye ghanton ki sabse badi poori sankhya `T` nikaalo jitni der `g` torches saath jal sakti hain. Swaps free hain aur kisi bhi pal ho sakte hain, par ek battery ek waqt me zyada se zyada 1 torch me hoti hai.**

```
Input:
4 2
2 3 4 15
3
2

Output:
4
9
```

Raat 1 me 3 guards hain. 4 ghanton ke liye 3 torches ko `3 · 4 = 12` torch-ghante chahiye. 15 ghante wali battery inme se sirf 4 de sakti hai, kyunki 4 ghanton me wo sirf 1 torch me baith sakti hai; baaki 3 batteries `2 + 3 + 4 = 9` deti hain. Kul 13, kaafi. 5 ghanton ke liye batteries `2 + 3 + 4 + 5 = 14` deti hain, par torches ko 15 chahiye. To jawab 4 hai. Raat 2 me 2 guards hain: 9 ghanton ke liye 1 torch 15 ghante wali battery jalati hai aur doosri pehle 2, phir 3, phir 4 ghante. 10 ghanton ke liye torches ko 20 chahiye, aur batteries sirf `2 + 3 + 4 + 10 = 19` deti hain.

## Samasya samjho

Seedhe code par mat koodo. Ye ek ⭐ stretch problem hai. Aakhir ka code chhota hai, par wo batteries ke baare me 1 daave par tika hai jise hume saabit karna hai, aur is par ki kya-kya overflow ho sakta hai. Statement ko ek baar me 1 tukda padhte hain.

- **Saari `g` torches `T` ghante saath jalti hain.** Guards saath shuru karte hain aur saath rukte hain. Jo torch pehle bujh jaaye, wo sabki pehredari khatam kar deti hai.
- **Ek torch me ek waqt me 1 battery.** Har pal har torch ke andar theek 1 battery hai.
- **Swaps free hain aur kisi bhi pal ho sakte hain.** Battery torch se nikal sakti hai, ruk sakti hai, aur baad me apne bache charge ke saath kisi aur torch me ja sakti hai. Swaps ki ginti ki koi had nahi.
- **Ek battery ek saath 2 torches me nahi ho sakti.** Yahi niyam problem ko dilchasp banata hai. Iske bina 1 lambi battery har torch jala deti.
- **Har raat naye sire se.** Saari `m` batteries phir se bhari hain; raatein charge share nahi karti.
- **Hum ghante print karte hain, plan nahi.** Ye zaroori hai: hume kabhi nahi batana ki kaunsi battery kahan jaati hai. Bas itna jaanna hai ki koi plan maujood hai.

> **Note:** Interview me aisa statement apne asli niyam chhote shabdon me chhupata hai: "kisi bhi pal", "ek saath", "poori sankhya". Code sochne se pehle har ek ke baare me poochho: "Kya aadhi use hui battery baad me phir lag sakti hai?" (haan), "Kya 2 torches ek battery share kar sakti hain?" (nahi), "Kya swaps sirf poore ghante par hote hain?" (nahi, kisi bhi pal), "Kya `T` poori sankhya hai?" (haan). Har jawab model badalta hai. Agar aadhi use hui battery wapas na aa sakti, to ye ek alag, kahin mushkil problem hoti.

Program ka dhaancha:

```
read the m charges
for each night (g guards):
    find the largest whole T such that g torches can burn T hours
    print T
```

### Swap asal me kya deta hai

Pehle akeli 1 torch socho. Use farak nahi padta ki andar kaunsi battery hai, bas koi battery ho. To 1 torch battery ke baad battery jala sakti hai: charges 5, 1 aur 7 ke saath 1 guard `5 + 1 + 7 = 13` ghante chal sakta hai. Ye sabse lambi battery, 7 ghante, se kahin zyada hai.

Ab akeli 1 battery socho. Pehredari ke `T` ghanton me wo zyada se zyada `T` ghante kisi torch ke andar ho sakti hai, kyunki wo kabhi ek hi pal me 2 torches me nahi ho sakti. Aur zaahir hai, wo apne charge se zyada nahi de sakti. To ek battery pehredari ko **zyada se zyada `min(c[i], T)` ghante** deti hai, kabhi zyada nahi. 4 ghante ki pehredari par 15 ghante wali battery sirf 4 ghante ki keemat rakhti hai. Ye 2 baatein, "torch batteries ko jod sakti hai" aur "battery `T` par cap hoti hai", poori problem hain.

### Input ke baare me sawaal

- Kitni batteries? **1 se `10^5` tak.**
- Ek charge kitna bada? **1 se `10^9` ghante tak.** Har battery thodi to kaam ki hai.
- Kya 2 batteries ka charge same ho sakta hai? **Haan.** Kuch nahi badalta; barabar charge bas barabar numbers hain.
- Kitni raatein? **1 se `2 · 10^4` tak.** Har raat jo karenge wo `2 · 10^4` baar tak hoga.
- Kitne guards? **1 se `10^5` tak, aur `g` `m` se bada ho sakta hai.** Tab kisi torch ke paas koi battery hi nahi, aur jawab 0 hai.

### Output ke baare me sawaal

- Kya print hota hai? **Har raat 1 integer: sabse bada poora `T`, ya 0.**
- Wo kitna bada ho sakta hai? **Bahut bada.** 1 guard ke saath jawab kul charge hai, `10^5 · 10^9 = 10^14` ghante tak. Ye 32-bit `int` me nahi aata; C++ me `long long` aur Java me `long` chahiye.
- Kya hamesha jawab hai? **Haan.** 0 ghante hamesha chalte hain, to jawab kam se kam 0 hai.

Ab problem ki basic samajh hai. Hal ki taraf chalte hain.

## Hal tak pahuncho

Kuch examples lete hain aur haath se unse khelte hain. Har ek ke liye poochhenge ki wo kya sikhata hai.

**Example 1:** charges `2 3 4 15`, 3 guards. Jawab 4 hai.

**Kyun ye example?** Isme 1 battery baaki sabse kahin lambi hai. Lambi battery cap hoti hai: 4 ghante ki pehredari par wo sirf 4 ghante ki hai, 15 ki nahi. Jawab, 4, us se bhi bada hai jo 3 sabse lambi batteries akele deti hain (teesri sabse lambi sirf 3 ghante chalti hai), to swaps sach me madad karte hain.

**Example 2:** charges `5 1 7`; raatein 1, 3 aur 4 guards ke saath. Jawab 13, 1 aur 0 hain.

**Kyun ye example?** Ye 3 tarah ki raatein dikhata hai. 1 guard ke saath jawab poora charge hai, 13, sabse lambi battery 7 se kahin upar. 3 guards ke saath har battery ko har waqt torch me rehna hai, to sabse kamzor battery, 1 ghanta, faisla karti hai. 4 guards ke saath batteries se zyada torches hain, to jawab 0 hai.

**Example 3:** charges `4 4 4 4 4`; raatein 2 aur 3 guards ke saath. Jawab 10 aur 6 hain.

**Kyun ye example?** Saari batteries barabar hain, isse hisaab aasan hai, aur dono jawab 4 se upar hain. 3 guards aur 6 ghanton ke saath koi plan tab tak nahi chalta jab tak aadhi use hui battery ek torch se doosri me na jaaye. Is example par hum wo plan dekhenge jo proof banata hai.

**Example 4:** charges `1 1 1 100`, 2 guards. Jawab 3 hai.

**Kyun ye example?** Kul charge 103 hai, to laaparwah andaaza "kul bhaag guards" 51 bolta hai. Par 100 ghante wali battery cap hoti hai: wo ek waqt me sirf 1 torch jala sakti hai. Doosri torch ke paas sirf 3 ghante ki batteries hain. Cap hi sab tay karta hai.

In examples se kuch observations:

- **Torches kul `g · T` torch-ghante jalati hain.** Har ghante `g` torches me se har ek kisi battery ka 1 ghanta jalati hai.
- **`T` ghante ki raat par battery `min(c[i], T)` ki hai.** Isse zyada nahi, kyunki wo ek waqt me zyada se zyada 1 torch me hai.
- **Jawab har akeli battery se bada ho sakta hai.** Examples 2 aur 3 dikhate hain.
- **Jawab theek tab 0 hai jab `m < g`.** `m ≥ g` ho to har torch ko apni battery milti hai, aur har battery kam se kam 1 ghanta chalti hai, to `T = 1` chalta hai. `m < g` ho to koi torch shuru se andheri hai.
- **Jawab zyada se zyada `total / g` hai, jahan `total` saare charges ka jod hai.** Torches har ghante kul `g` ghante ka charge jalati hain, aur jalane ko bas kul charge hai.

### Index 0 se shuru karo: har T haath se jaancho

Example 1 haath se karte hain, seedhe tareeke se: `T = 1` aazmao, phir 2, phir 3, aur aage, aur har `T` ke liye poochho, "kya 3 torches `T` ghante jal sakti hain?" Abhi observations wali ginti use karte hain: batteries zyada se zyada `min(2, T) + min(3, T) + min(4, T) + min(15, T)` de sakti hain, aur torches ko `3 · T` chahiye.

- `T = 1`: `1 + 1 + 1 + 1 = 4`; chahiye `3`. Haan.
- `T = 2`: `2 + 2 + 2 + 2 = 8`; chahiye `6`. Haan.
- `T = 3`: `2 + 3 + 3 + 3 = 11`; chahiye `9`. Haan.
- `T = 4`: `2 + 3 + 4 + 4 = 13`; chahiye `12`. Haan.
- `T = 5`: `2 + 3 + 4 + 5 = 14`; chahiye `15`. Nahi.
- `T = 6`: `2 + 3 + 4 + 6 = 15`; chahiye `18`. Nahi.

Pehle haan aate hain aur phir sirf nahi. Ye pattern, "haan, haan, ..., haan, nahi, nahi, ...", is chapter ka signal hai: hum aakhri haan ko binary search kar sakte hain. Par pehle 2 baaton par pakka hona hai: ki ginti **sahi test** hai (zaroori bhi aur kaafi bhi), aur ki pattern **kabhi wapas** haan par nahi palatta.

### "Sabse bada T" se "kya T ke saath ho sakta hai?" tak

Sawaal sabse bada `T` maangta hai. Ye optimisation hai. Chapter ki trick ise ek faisle se badalna hai:

**Faisle ka sawaal: kya in batteries se `g` torches `T` poore ghante saath jal sakti hain?**

Agar hum kisi bhi `T` ke liye iska jawab de sakein, aur jawab haan ka ek block aur phir nahi ka ek block banate hon, to sabse bada `T` aakhri haan hai, aur binary search use lagbhag `log2(range)` faislon me dhoondh leta hai.

### Test: torch-ghante gino (ye zaroori kyun hai)

Maan lo koi plan `g` torches ko `T` ghante jalata hai. Wo kul time dekho jo batteries torches ke andar bitaati hain. Ek taraf, ye theek `g · T` hai: `T` ghanton ke har pal `g` torches me se har ek ke andar ek battery hai. Doosri taraf, ise battery-dar-battery jodo. Battery `i` zyada se zyada `T` ghante torches ke andar bitaati hai, kyunki har pal wo zyada se zyada 1 torch me hai, aur pehredari `T` ghante ki hai. Wo zyada se zyada `c[i]` ghante bhi andar bitaati hai, kyunki phir wo khaali hai. To battery `i` zyada se zyada `min(c[i], T)` deti hai, aur:

```
g · T  =  (time batteries spend in torches)  <=  min(c[1], T) + min(c[2], T) + ... + min(c[m], T)
```

To **agar plan hai, to `min(c[1], T) + ... + min(c[m], T) ≥ g · T`.** Agar jod chhota hai, to koi plan ho hi nahi sakta. Ye "zaroori" wala aadha hai.

### Test kaafi kyun hai: wrap-around plan

Doosra aadha hairaan karta hai: **agar jod kam se kam `g · T` hai, to plan hamesha hai.** Hum ek plan bana kar saabit karte hain.

Raat ko ek table ki tarah banao: `g` rows, har torch ki 1, aur har row ghante 0 se ghante `T` tak ki time line. Har battery ko uski kaam ki lambai `min(c[i], T)` tak kaato; inhe **pieces** kaho. Ab pieces ko table me ek ke baad ek bichhao, jaise notebook ki lines par shabd likhte hain: row 1 ko ghante 0 se bharo, aur jab koi piece ghante `T` par row 1 ke ant tak pahunche, to use row 2 ke ghante 0 se aage badhao. Tab tak chalo jab tak saari `g` rows bhar na jaayein. Kyunki pieces ka jod kam se kam `g · T` hai, wo har row bhar dete hain (aakhir me kuch charge bach sakta hai, wo theek hai).

Ab har torch me har pal ek battery hai. Sirf 1 cheez galat ho sakti thi: ek piece jo wrap hota hai, yaani 2 rows me baithta hai. Kya wo **ek hi pal** me 2 torches me ho sakta hai? Maan lo ek piece row `r` me ghante `s` par shuru hota hai aur ghante `T` par kat jaata hai. Wo row `r` me `[s, T)` gherta hai, aur baaki, `e = len − (T − s)` ghante, row `r + 1` me `[0, e)` gherta hai. Kyunki `len ≤ T` (humne cap kiya), `e = len − T + s ≤ s`. To row `r + 1` me wo ghante 0 se ghante `e` tak use hota hai, aur row `r` me ghante `s` se `T` tak, aur `e ≤ s`: **2 hisse time me kabhi overlap nahi karte.** Asli raat me battery pehle torch `r + 1` me jalti hai, ghante `e` par nikalti hai, rukti hai, aur ghante `s` par torch `r` me jaati hai. Jab `e = s` ho, wo usi pal 1 torch se doosri me jaati hai, jo allowed hai: swap me koi time nahi lagta.

Ek piece 3 rows nahi gher sakta, kyunki wo zyada se zyada `T` lamba hai aur har row `T` lambi hai. To plan sahi hai. Isiliye cap `min(c[i], T)` bilkul sahi hai: cap hi wrap-around ko surakshit banata hai.

Ise Example 3 par 3 guards aur `T = 6` ke saath dekhte hain. Saare 5 pieces 4 ghante ke hain (`min(4, 6) = 4`), kul 20, aur hume `3 · 6 = 18` chahiye.

```
torch 1:  battery 1 [0, 4)   battery 2 [4, 6)
torch 2:  battery 2 [0, 2)   battery 3 [2, 6)
torch 3:  battery 4 [0, 4)   battery 5 [4, 6)
```

Battery 2 wrap hoti hai. Wo torch 2 me ghante 0 se ghante 2 tak jalti hai, phir rukti hai, phir torch 1 me ghante 4 se ghante 6 tak jalti hai: kul 4 ghante, kabhi ek saath 2 torches me nahi. Battery 5 sirf 2 ghante use hoti hai aur 2 ghante ka charge rakhti hai. 3 torches, 6 ghante, ek sahi plan.

Is plan ki ek aur baat dekho: agar saare charges aur `T` poori sankhyaayein hain, to har cut poore ghante par hota hai. To jo guards sirf "ghante par" swap karte, wo bhi ise follow kar sakte the. Statement kisi bhi pal ki chhoot deta hai, par agar na deta to bhi jawab nahi badalta.

To hamare paas ek test hai jo zaroori bhi hai aur kaafi bhi:

```
can(T)  is true  exactly when  min(c[1], T) + ... + min(c[m], T)  >=  g · T
```

### Monotonicity saade shabdon me

Pattern "haan, ..., haan, nahi, ..., nahi" kabhi wapas kyun nahi palatta? **Agar torches `T` ghante jal sakti hain, to `T − 1` ghante bhi jal sakti hain: wahi plan use karo aur 1 ghanta pehle ruk jao.** Raat chhoti hone par plan me kuch bura nahi hota. To jaise hi koi `T` haan hai, har chhota `T` bhi haan hai, aur jaise hi koi `T` nahi hai, har bada `T` bhi nahi hai.

Hum ise formula me bhi dekh sakte hain, jo ek achchhi jaanch hai ki hamara test kahani se mel khaata hai. `T` se `T − 1` jaane par right side `g · T` theek `g` ghat'ta hai. Left side har us battery ke liye 1 ghat'ta hai jiska `c[i] ≥ T` (uska cap 1 neeche jaata hai) aur baaki ke liye 0. Agar `c[i] ≥ T` wali batteries `g` se kam hain, to left side `g` se kam ghat'ta hai, to haan haan hi rehta hai. Agar kam se kam `g` batteries ka `c[i] ≥ T` hai, to unka `c[i] ≥ T − 1` bhi hai, to unme se `g` batteries me se har ek akele 1 torch ko `T − 1` ghante jala sakti hai: phir haan.

### lo aur hi chunna

- **Search se pehle `ans = 0`, aur `lo = 1`.** `T = 0` hamesha mumkin hai, to 0 default jawab hai. Hum sirf wo ghante dhoondhte hain jo fail ho sakte hain, 1 se shuru.
- **`hi = (c[1] + ... + c[m]) / g`, neeche round.** Har ghante torches kul `g` ghante ka charge jalati hain, aur batteries me bas kul charge hai. To `g · T ≤ total`, aur `T ≤ total / g`. Isse bada koi bhi `T` pakka nahi hai, to use chhodna surakshit hai.
- **Range khaali ho sakti hai.** Agar `total < g`, to `hi = 0 < lo = 1`, loop nahi chalta, aur jawab 0 rehta hai. Ye sahi hai: guards se kam kul charge ho to 1 ghanta bhi nahi chalta.

Tight `hi` ek aur wajah se zaroori hai: overflow. Check ke andar hum `g · T` nikaalte hain. `T ≤ total / g` ke saath `g · T ≤ total ≤ 10^14`, 64 bits me surakshit. Aalsi `hi = 10^18` pehle kadam me `T = 5 · 10^17` rakhega, aur `g = 10^5` ke saath `g · T` `5 · 10^22` hai, us `9.2 · 10^18` se kahin aage jo `long long` rakh sakta hai.

### Ek galat mod: hi = sabse lambi battery

Ek bahut swabhavik andaaza hai "koi torch sabse lambi battery se zyada nahi jal sakti", to `hi = max(c)`. Ise Example 2, raat 1 par chalao: `max(c) = 7`, aur search 7 par khatam hoti hai. Program **7 print karta hai. Lekin ye galat jawab hai!** Jawab 13 hai: 1 guard saari 3 batteries ek ke baad ek jalata hai.

**Seekh: `hi` ko kahani se saabit karo, ehsaas se nahi.** Yahan asli had hai "torches har ghante `g` ghante ka charge jalati hain", jo `total / g` deti hai. Jab `hi` bahut chhota ho, binary search jawab nahi dhoondh sakti, kyunki jawab range me hi nahi hai.

### Doosra galat mod: swaps bhool jao

Ek aur lalchaane wala check hai "kya `T` ghante chalte hain? Haan, agar kam se kam `g` batteries akele `T` ghante chalti hain." Ye free swaps ke bina sahi check jaisa lagta hai. Ise Example 1 par 3 guards ke saath chalao: 3 batteries 3 ghante chalti hain (3, 4 aur 15), par sirf 2 hi 4 ghante chalti hain. Program **3 print karta hai. Lekin ye galat jawab hai!** Jawab 4 hai: 2 ghante aur 3 ghante wali batteries 1 torch share kar sakti hain.

**Seekh: statement ke har niyam ka model banao.** Swaps is kahani ka dil hain, aur jo check unhe chhodta hai wo ek aasan sawaal ka jawab deta hai. Phir bhi ye galat check bekaar nahi: ye ek sahi **shortcut** hai. Agar kam se kam `g` batteries akele `T` ghante chalti hain, to `T` ka jawab pakka haan hai; hamara code ise pehle tez test ki tarah use karta hai.

### Teesra galat mod: total int me

Java ya C++ me learner charges ke prefix sums `int` me rakh sakta hai. Har charge `int` me aata hai, to surakshit lagta hai. Par `10^9` ghante ki 3 batteries hi `3 · 10^9` bana deti hain, jo `2^31 − 1 = 2147483647` se zyada hai. Java me jod negative number par wrap ho jaata hai, `hi` negative ho jaata hai, aur program **0 print karta hai. Lekin ye galat jawab hai!** 1 guard ka jawab 3000000000 hai.

**Seekh: type chunne se pehle sabse badi value ka andaaza lagao.** Yahan wo `10^5 · 10^9 = 10^14` hai. Lagbhag `2 · 10^9` se upar kuch bhi ho to 64 bits chahiye.

### Chautha galat mod: total bhaag guards, bina cap

Ulti chook hai sirf total par bharosa karna: "torches har ghante `g` ghante ka charge jalati hain, to `T = total / g`". Ye hamara `hi` hai, aur ye sirf upari had hai. Ise Example 4 par chalao: total 103 hai aur 2 guards hain, to ye **51 print karta hai. Lekin ye galat jawab hai!** Jawab 3 hai. 100 ghante wali battery ek waqt me sirf 1 torch jala sakti hai, to 51 ghante ki raat par wo sirf 51 ghante ki hai, aur doosri torch ke paas bas `1 + 1 + 1 = 3` ghante ki batteries hain.

**Seekh: upari had jawab nahi hai.** `total / g` wo jagah hai jahan search dekhna band kar sakti hai, wo nahi jo use milta hai. Cap `min(c[i], T)` hi total ko sachcha test banata hai.

### Ek aur sahi idea: raat ghante-dar-ghante khelo

Kadam ginne se pehle, ek alag sahi tareeka, chhote cases par hamara formula jaanchne ke kaam ka. Raat ko 1 ghanta ek baar khelo. Har ghante wo `g` batteries torches me lagao jinme **sabse zyada charge bacha hai**, aur har ek ka 1 ghanta jalao. Pehle us ghante par ruko jisme `g` se kam batteries me kuch charge bacha ho.

"Sabse zyada charge bacha" kyun? Jis battery me bahut charge hai, wahi cap se barbaad hone ke sabse zyada khatre me hai: agar hum use baar-baar chhodein, to raat khatam hone par bhi uska charge wahin pada rahega. Sabse bhari batteries pehle jalana charges ko jitna ho sake barabar rakhta hai, to jitni ho sakein utni batteries zinda rehti hain. Example 1 par 3 guards ke saath charges `2 3 4 15 → 2 2 3 14 → 2 1 2 13 → 1 1 1 12 → 0 0 1 11` chalte hain: 4 ghante, aur ghante 5 me sirf 2 batteries me charge bacha hai. Jawab 4 mel khaata hai.

Ye tareeka sahi hai, par upar ginne se bhi dheema hai: har ghanta `m` charges ka ek sort leta hai. Ye wo program hai jise hum chhote tests par ek alag jaanch ki tarah use karte hain, kyunki ye formula bilkul use nahi karta.

### Brute force

Sabse seedha sahi program haath wali chaal follow karta hai: `T = 1, 2, 3, ...` aazmao, aur pehle fail hone wale `T` par ruko.

```
for each night (g):
    T = 0
    while can(T + 1):
        T = T + 1
    print T
```

Ye sahi hai, kyunki jawab "haan, ..., haan, nahi, ..." hain: pehla nahi sabse bade haan ke theek baad aata hai.

Ye kitna dheema hai? Ye check ko `answer + 1` baar bulata hai. 1 guard aur `10^9` ghante tak ki `6 · 10^4` batteries ke saath jawab lagbhag `3 · 10^13` hai. Agar har check 1 nanosecond le, to bhi ye `3 · 10^4` seconds hai, 8 ghante se zyada, 1 raat ke liye. **Jawab khud masla hai: wo itna bada hai ki usse tak gina nahi ja sakta.** Binary search ko iske bajaay lagbhag `log2(10^14) ≈ 47` checks chahiye.

Ek doosra, chupchaap dheema hissa bhi hai. Seedha check saari `m` batteries par `min(c[i], T)` jodta hai: `10^5` kadam. Binary search ke saath ye har raat `47 · 10^5 ≈ 4.7 · 10^6` kadam hai, 1 raat ke liye theek. Par raatein `2 · 10^4` tak hain: `2 · 10^4 · 4.7 · 10^6 ≈ 9.4 · 10^10` kadam. Ye bhi bahut dheema hai. To hume 2 sudhaar chahiye: `T` par binary search, aur ek tez check.

### Optimal

**Kadam 1: aakhri haan ko binary search karo.** Chapter ke template se, "last true":

```
lo = 1, hi = total / g, ans = 0
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if can(mid):
        ans = mid          # mid works; try more hours
        lo = mid + 1
    else:
        hi = mid - 1       # mid fails; so does every larger T
print ans
```

**Kadam 2: sorting aur prefix sums se `can(T)` tez banao.** Charges ek baar sort karo: `c[0] ≤ c[1] ≤ ... ≤ c[m − 1]`. Diye gaye `T` ke liye batteries 2 groups me bant'ti hain:

- **chhoti** wali, `c[i] < T`: har ek apna poora charge, `c[i]`, deti hai;
- **lambi** wali, `c[i] ≥ T`: har ek theek `T` deti hai.

Sorted order me chhoti wali ek prefix `c[0..k − 1]` hain, jahan `k` pehla index hai jiska `c[k] ≥ T` (ek lower bound). `pre[k]` ko pehle `k` charges ka jod maano. Tab:

```
min(c[0], T) + ... + min(c[m - 1], T)  =  pre[k] + T · (m - k)
```

To 1 check 1 lower bound, `O(log m)`, aur 2 guna hai. Prefix sums ek baar, `O(m)` me, bante hain aur har raat kaam aate hain.

Formula ko Example 1 par `T = 4` ke saath jaancho: sorted charges `2 3 4 15`, prefix sums `0 2 5 9 24`. Pehla charge `≥ 4` index 2 par hai, to `k = 2`: `pre[2] + 4 · (4 − 2) = 5 + 8 = 13`. Ye haath ki ginti `2 + 3 + 4 + 4 = 13` se mel khaata hai.

Ye raha check C++ aur Java me, doosre galat mod wala shortcut aage rakh kar:

```cpp
// c is sorted, pre[k] = c[0] + ... + c[k - 1]
long long k = lower_bound(c.begin(), c.end(), mid) - c.begin();   // c[0..k-1] < mid
long long full = m - k;   // batteries that last mid hours on their own
bool ok = full >= g || pre[k] + mid * full >= g * mid;
```

```java
// c is sorted, pre[k] = c[0] + ... + c[k - 1]
int k = firstAtLeast(c, mid);   // c[0..k-1] < mid
long full = m - k;   // batteries that last mid hours on their own
boolean ok = full >= g || pre[k] + mid * full >= g * mid;
```

Java me is kaam ke liye `lower_bound` nahi hai (`Arrays.binarySearch` koi bhi matching index lautata hai, pehla nahi), to hum `firstAtLeast` module ke template se likhte hain, "first true":

```java
static int firstAtLeast(long[] c, long x) {
    int lo = 0, hi = c.length - 1, res = c.length;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (c[mid] >= x) {
            res = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return res;
}
```

To is problem me **2 binary searches hain, ek doosre ke andar**: bahar wali jawab `T` par ("last true"), andar wali sorted charges par ("first true"). Dono same closed `lo..hi` template use karti hain, aur isiliye template ko zubaani yaad rakhna faayde ka hai.

**Kya check me kuch 64 bits ke liye bahut bada hai?** `T ≤ hi = total / g` ke saath har value ki had lagao:

- `pre[k] ≤ total ≤ 10^14`.
- `mid · full`: har lambi battery ka `c[i] ≥ mid` hai, to `mid · full` zyada se zyada lambi batteries ka charge hai, phir se `≤ total`.
- `g · mid ≤ g · (total / g) ≤ total`.

To har value lagbhag `2 · 10^14` se neeche rehti hai. Java me chapter ka C++ note ye ban jaata hai: `long lo, hi, mid`, aur `g` ke liye `long`, taaki `g * mid` `long` guna ho, `int` wala nahi.

**Time complexity.** Sorting ek baar `O(m log m)` hai, aur prefix sums `O(m)`. Har raat zyada se zyada `log2(10^14) + 1 ≈ 47` checks chalaati hai, aur har check lagbhag `log2(10^5) ≈ 17` kadam ka lower bound hai. To kul `O(m log m + q · log(total) · log m)` hai, chapter ke shabdon me har raat **log(range) × check**, jahan check `O(log m)` hai. Limits par: `2 · 10^4 · 47 · 17 ≈ 1.6 · 10^7` simple kadam. Space sorted charges aur prefix sums ke liye `O(m)` hai.

### Optimal search ko haath se chalao

Example 1, raat 2, 2 guards. Sorted `c = 2 3 4 15`, `pre = 0 2 5 9 24`, `total = 24`, to `lo = 1`, `hi = 24 / 2 = 12`, `ans = 0`.

- `mid = 1 + (12 − 1) / 2 = 6`. `k = 3` (sirf 15 `≥ 6` hai), `full = 1`. `9 + 6 · 1 = 15 ≥ 2 · 6 = 12`: haan. `ans = 6`, `lo = 7`.
- `mid = 7 + (12 − 7) / 2 = 9`. `k = 3`, `full = 1`. `9 + 9 = 18 ≥ 18`: haan. `ans = 9`, `lo = 10`.
- `mid = 10 + (12 − 10) / 2 = 11`. `9 + 11 = 20 < 22`: nahi. `hi = 10`.
- `mid = 10`. `9 + 10 = 19 < 20`: nahi. `hi = 9`.
- `lo = 10 > hi = 9`: ruko. `ans = 9` print karo.

10 ke bajaay 4 checks, aur farak tezi se badhta hai: 1 guard aur `10^14` ke total ke liye `10^14` ke bajaay 47 checks.

> **Note:** Yahan ka proof pattern yaad rakhne laayak hai. "Har hissa jitna de sakta hai, har hissa cap karke, uska jod kul maang se kam nahi" jaisa test aksar sirf **zaroori** hota hai. Wo **kaafi** tab banta hai jab tum wrap-around jaisa construction dikha sako jo hisson ko kram se use kare. Jab binary search on answer ke liye check banao, to hamesha dono sawaal poochho: "agar plan hai, to kya mera test haan bolta hai?" aur "agar mera test haan bolta hai, to kya main plan bana sakta hoon?"

## Code likho

Program ke 3 hisse hain:

1. Charges padho, sort karo, aur 64 bits me `pre` banao, `pre[0] = 0` aur `pre[i + 1] = pre[i] + c[i]` ke saath.
2. Har raat `T` par `1..total / g` me "last true" search chalao, default `ans = 0` ke saath.
3. Andar check: `k` = pehla index jiska `c[k] ≥ mid`, `full = m − k`, aur `ok = full ≥ g or pre[k] + mid · full ≥ g · mid`.

Kuch language notes:

- **Python** me bade integers hain, to overflow nahi ho sakta, par code phir bhi tight `hi` use karta hai. Andar ki search ke liye wo `bisect_left` use karta hai, library ka lower bound: Python me haath se likha andar ka loop kai guna dheema hoga, aur `2 · 10^4` raaton ke saath ye farak maayne rakhta hai.
- **C++** sorted `vector<long long>` par `lower_bound` use karta hai, aur check ki har value ke liye `long long`.
- **Java** charges `int` ki tarah padhta hai aur `long[]` me rakhta hai, `Arrays.sort` se sort karta hai, aur `firstAtLeast` template se haath se likhta hai.
- **C** `qsort` se sort karta hai aur wahi `first_at_least` likhta hai; comparator `(x > y) - (x < y)` lautata hai, jo `x - y` ki tarah overflow nahi ho sakta.
- **JavaScript** numbers `2^53 ≈ 9 · 10^15` tak exact hain, aur yahan har value `10^14` se neeche rehti hai, to saade numbers kaafi hain; bas har bhaag ke liye `Math.floor` ka dhyaan rakhte hain.

[[code-tabs]]

Saare 5 versions ek baar sort karte hain, ek baar prefix sums banate hain, aur phir har raat ka jawab unhi 2 nested binary searches se dete hain.

## Jaancho aur seekho

Code ko Example 1 par chalte dekho: raat 1 me 3 guards, phir raat 2 me 2 guards.

[[visual:patrol-torches-dry-run]]

**Sanity checks** jo tum kisi bhi jawab par dimaag me kar sakte ho:

- `g = 1` ke saath jawab kul charge hai.
- `g = m` ke saath jawab sabse chhota charge hai (har battery ko har waqt jalna hai, aur sabse chhoti pehle khatam hoti hai).
- `g > m` ke saath jawab 0 hai.
- Jawab kabhi `total / g` se zyada nahi, aur `m ≥ g` ho to kam se kam `g`-th sabse bada charge hai (wo `g` batteries akele torches jala sakti hain).

Example 2 pehle 3 niyam theek pakadta hai: 13, 1 aur 0.

**Time complexity:** sort aur prefix sums ke liye `O(m log m)`, aur har raat `O(log(total) · log m)`: zyada se zyada lagbhag 47 bahar ke kadam, har ek me lagbhag 17 kadam ki andar ki search. **Space:** `O(m)`.

**Yaad rakhne laayak observations:**

- "Sabse bada `T` jisme kaam ho sake" is chapter ka "maximise" pattern hai: faisla monotone hai (`T` ka plan `T − 1` ke liye chalta hai), to hum aakhri haan dhoondhte hain.
- Check ek **capped sum** hai: har battery `min(c[i], T)` ki hai. Capped sums binary search on answer me baar-baar aate hain, jaise "raise the lowest wall" me aur machine-time problems me.
- Sorted array aur prefix sums capped sum ko 1 lower bound bana dete hain: cap se neeche sab poora ginta hai, cap par ya upar sab cap ki tarah ginta hai.
- Kahani se nikla tight `hi` sirf tez nahi; wo check ke guna ko overflow se bhi bachata hai.

**Aam galtiyaan:**

- `hi = max(c)`: bhool jaata hai ki 1 torch batteries jod sakti hai (Example 2, raat 1).
- "Kam se kam `g` batteries akele `T` chalti hain" check karna: swaps bhool jaata hai (Example 1, raat 1).
- Total ya jawab ke liye `int`: `3 · 10^9` hi use tod deta hai.
- Aalsi `hi = 10^18`: tab pehle kadam me `g · mid` overflow hota hai.
- Lower bound ke liye `Arrays.binarySearch`: barabar charges me wo koi bhi lauta sakta hai, aur `k` galat hota hai.
- `g > m` wali raat bhool kar positive number print karna: search `ans = 0` se shuru honi chahiye.

**Tests har galti kaise pakadte hain:** sample 2 me 1 guard wali raat hai, to `hi = max(c)` turant fail hota hai; sample 1 ko shared torch chahiye, to bina swaps wala check fail hota hai; `10^9` ghante ki 3 batteries aur 1 guard wala ek boundary test `int` total tod deta hai; aur 1 guard wale bade tests ke jawab `3 · 10^13` ke paas hain, to `T` ko ek baar me 1 ghanta badha kar gin'na kabhi khatam nahi hota.

**Tests jo edge cases dhakte hain:** 1 battery; guards se kam batteries; barabar charges aur 1 kamzor battery ke saath `g = m`; total jo `g` ka multiple nahi; 1 bahut lambi battery jo cap hoti hai; saare charges 1; same raat do baar poochhi gayi; `2^31 − 1` se upar ke jawab; aur `6 · 10^4` se `10^5` batteries aur `2 · 10^4` raaton wale bade tests, 1 guard wali raaton ke saath bhi, jinke jawab lagbhag `3 · 10^13` hain.

**Interview follow-ups:**

- *Agar `T` koi bhi real number ho sakta ho?* Wahi check chalta hai, aur sabse bada real `T` tay ginti ke halvings se dhoondha ja sakta hai, ya exactly: charges sort karo, aur lambi batteries ki har mumkin ginti ke liye `pre[k] + T · (m − k) = g · T` ko `T` ke liye hal karo.
- *Kya tum plan print kar sakte ho?* Haan: wrap-around proof ek algorithm hai. Capped pieces ko kisi bhi kram me `T` lambai ki `g` rows me bichhao aur swap ke time padh lo, `O(m + g)` me.
- *Agar torch har ghante 2 ghante ka charge khaaye?* Tab har battery `min(c[i], 2T)` ghante ke charge ki hai, maang `2gT` hai, aur proof `2T` lambai ki rows ke saath waise hi chalta hai.
- *Agar kuch batteries sirf kuch torches me fit hon?* Tab capped ginti kaafi nahi: 2 torches unhi kuch batteries ke liye lad sakti hain. Check ek flow problem ban jaata hai (ek taraf batteries, doosri taraf torches), aur binary search on answer uske charon taraf phir bhi chalta hai, bas bahut dheeme check ke saath.

**Seekh: jab sawaal ho "ye kitni der chal sakta hai?", to use "kya ye `T` chal sakta hai?" me badlo, ek test dhoondho jo zaroori bhi ho aur kaafi bhi, saabit karo ki wo wapas nahi palatta, aur tabhi jawab ko binary search karo.**
