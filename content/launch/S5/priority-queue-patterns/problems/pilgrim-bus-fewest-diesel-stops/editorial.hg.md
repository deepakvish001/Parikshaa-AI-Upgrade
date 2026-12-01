## Samasya

**Ek bus km 0 se km `D` tak jaati hai, har km me 1 litre jalati hai. Shuru me usme `f` litre hain. Pumps sorted kms `x[i]` par hain, aur pump `i` `g[i]` litre deta hai agar bus wahan ruke. Kam se kam kitne stops bus ko km `D` tak pahunchate hain, ye print karo, ya `-1` agar pumps ka koi chunaav kaam nahi karta.**

```text
Input              Output
2                  3
5 100 25           -1
10 10
20 30
30 25
60 40
70 5
2 50 10
5 5
20 100
```

Trip 1 me bus km 20 (30 litre), km 30 (25 litre) aur km 60 (40 litre) par rukti hai: `25 + 30 + 25 + 40 = 120` litre, 100 km ke liye kaafi. 2 pumps ka koi chunaav kaafi nahi: jo 2 sabse bade pumps wo kabhi use kar sakti hai, wo `25 + 40 + 30 = 95` litre dete hain. Trip 2 me bus kabhi km 15 se aage nahi ja sakti.

## Samasya samjho

Turant code par mat koodo. Jo samasya "bas drive ko simulate karo" jaisi dikhti hai, usme aksar ek chunaav chhupa hota hai, aur asli kaam usi chunaav me hai. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse kaam ka sawaal hai: "kya mujhe pump par, usi pal jab main use paar karta hoon, faisla karna hai?" Asli zindagi me jawab haan hai. Stops ki **ginti** ke liye jawab nahi hai, aur yahi fark poora hal hai.

Chalo statement ko uske **key hisson** me todte hain:

- Sadak km 0 se km `D` tak hai, aur bus **har km me theek 1 litre** jalati hai. To "ab tak liye litre" aur "bus sabse door kis km tak pahunch sakti hai" ek hi number hain.
- Bus **`f` litre** se shuru karti hai.
- Pump `i` km `x[i]` par hai aur ek stop me apne **saare** `g[i]` litre deta hai. "Aadha lo" jaisa kuch nahi.
- Tank **kabhi poora nahi** bharta, to jaldi diesel lene se kuch bhi bekaar nahi jaata.
- Hume **kam se kam stops** chahiye, kam se kam diesel nahi aur sabse kam time bhi nahi.
- Jis km par tank khaali hota hai, theek wahan ka pump **pahuncha hua** hai. Khaali tank ke saath km `D` par pahunchna **theek** hai.
- Agar koi chunaav kaam nahi karta, to **`-1`** print karo. Agar `f ≥ D`, to **`0`** print karo.
- Kul `t` trips hain, har ek alag.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```python
def fewest_stops(dist, fuel, xs, gs):
    # dist: the km of the temple town (D)
    # fuel: the litres in the tank at km 0 (f)
    # xs[i], gs[i]: the km of pump i and its litres, sorted by km
    # return: the fewest stops to reach km dist, or -1
    ...
```

Andar ka hissa abhi nahi pata. Par ye pata hai ki ye ek trip leta hai aur ek number lautata hai.

### Input ke baare me sawaal

- Kya ek bhi pump na ho, aisa ho sakta hai? **Haan**, `n` 0 ho sakta hai.
- Kitne pumps? Ek trip me **`10^5` tak**, aur saari trips me milakar `10^5`.
- Kya pumps sorted hain? **Haan**, km ke hisaab se, aur do pumps ek km par nahi.
- Kya koi pump km 0 ya km `D` par ho sakta hai? **Nahi**: `0 < x[i] < D`.
- Numbers kitne bade hain? Har ek **`10^9` tak**.

### Drive ke baare me sawaal

- Kya bus kabhi peeche jaati hai? **Nahi.** Wo sirf aage badhti hai.
- Kya tank ki koi seema hai? **Nahi.** Ye zaroori hai: iska matlab jaldi liya diesel kabhi bekaar nahi jaata.
- Kya stops ka kram tay hai? **Haan**, sadak se: km 60 ka stop km 20 ke stop ke baad hota hai. Par stops ki **ginti** ko kram se fark nahi padta.
- Kya ek extra stop kabhi reach ko nuksaan karta hai? **Nahi.** Zyada diesel kisi aage ke pump ko kabhi pahunch se bahar nahi karta. Bas ek stop aur lagta hai, aur hum stops hi ginte hain.

### Output ke baare me sawaal

- Har trip ka ek number: 0 se `n` tak ki ginti, ya `-1`.
- Kya diesel ka jod overflow ho sakta hai? Saare litre milkar `10^9 + 10^5 · 10^9` tak ja sakte hain, `2147483647` se bahut upar. Hamara tareeka sirf utna jodta hai jitna chahiye, to uski `reach` `2 · 10^9` se neeche rehti hai, jo abhi bhi 32-bit `int` me aa jaati hai, par bas mushkil se. **64-bit integer lo** aur iske baare me sochna band karo.

> **Note:** Sawaal chhote hain par zaroori; ek jawab badla to hal badal jaata hai. Agar tank ki seema hoti, to ye poora editorial galat hota: jaldi liya diesel chhalak sakta tha.

Ab input aur output samajh aa gaye. Chalo hal ki taraf chalte hain.

## Hal tak pahuncho

Pehle kuch chhote examples dekhte hain, aur har ek ke liye poochhte hain ki ek samajhdaar driver kya karega.

```text
D = 30, f = 30, no pumps          ->  0
```

**Kyun ye example?** Ye sabse aasan case hai: akela tank kaafi hai. Hamara loop kisi pump ko dekhne se **pehle** ruk jaana chahiye, taaki `0` nikle.

```text
D = 50, f = 10, pumps (5, 5) (20, 100)  ->  -1
```

**Kyun ye example?** Iska koi jawab nahi. Bus km 10 tak pahunch sakti hai, km 5 ke 5 litre leti hai, aur km 15 tak pahunchti hai. km 20 ka bada pump pahunch se bahar hai. Jo pump pahunch me nahi, uski koi keemat nahi, chahe kitna bhi bada ho.

```text
D = 100, f = 50, pumps (10, 60) (50, 5)  ->  1
```

**Kyun ye example?** Ye jaal dikhata hai. Bus km 50 tak pahunch sakti hai. Jo driver jitna ho sake intezaar karta hai aur pahunch ke **aakhri** pump par bharta hai, wo km 50 par rukta hai, 5 litre leta hai aur km 55 tak pahunchta hai. Phir wo phans jaata hai: km 10 ka pump peeche reh gaya. Jo driver km 10 par ruka hota, uske paas `50 + 60 = 110` litre hote: ek stop aur kaam khatam.

```text
D = 10, f = 2, pumps (2, 3) (5, 2) (7, 3)  ->  3
```

**Kyun ye example?** Har pump par bus **khaali** tank ke saath pahunchti hai. Bus theek km 2 tak pahunchti hai, phir theek km 5, phir theek km 7, phir theek km 10. Jo program "pahuncha" sirf `x < reach` par kehta hai, wo yahan `-1` deta hai.

Haath se chalane ke liye hum pehla sample lenge: usme ek trip ka jawab 3 hai, jahan chunaav maayne rakhta hai, aur ek trip ka koi jawab nahi.

Kuch observations:

- Bus har km me 1 litre jalati hai, to **liye gaye litre = sabse door pahunchne wala km**. Hum "har km par kitna fuel bacha" bhool sakte hain aur ek number rakh sakte hain, `reach = f + (sum of g over the stops)`.
- Pumps ka ek set tabhi kaam karta hai jab, sadak par chalte hue, set ka har pump `f` aur set ke pichhle pumps se mili reach ke andar ho, aur aakhri reach kam se kam `D` ho.
- Kyunki tank ki koi seema nahi, stop **kahan** hota hai isse fark nahi padta ki wo kitna jodta hai. Sirf ye maayne rakhta hai ki jab hume chahiye tha tab pump pahunch me **tha ya nahi**.
- Jawab zyada se zyada `n` hai: har jagah rukna reach ke liye sabse achha hai. Agar wo bhi kaafi nahi, to jawab `-1` hai.

### Brute force

Chalo index 0 se shuru karte hain, jaise koi dhyaan se kaagaz par karega. Har pump ya to stop hai ya nahi. `n` pumps ke `2^n` sets hain. Har set ke liye hum sadak par chalte hain aur jaanchte hain ki har chuna hua pump wahan pahunchne par reach me hai:

```python
best = -1
for mask in range(1 << n):
    reach, ok = fuel, True
    for i in range(n):
        if mask >> i & 1:
            if xs[i] > reach:
                ok = False
                break
            reach += gs[i]
    if ok and reach >= dist:
        count = bin(mask).count("1")
        if best == -1 or count < best:
            best = count
```

Sample ki pehli trip par `2^5 = 32` sets: aasan. 60 pumps ke liye lagbhag `10^18` sets: koi ummeed nahi.

Ek table se hum bahut behtar kar sakte hain. Pumps ko sadak ke kram me chalo aur `dp[j]` rakho = **ab tak dekhe pumps me se theek `j` stops ke saath bus sabse door kis km tak pahunch sakti hai**. Shuru me `dp[0] = f`, aur baaki har entry `-1` (namumkin). km `x` par `g` litre wale pump `i` ke liye, `j` stops wala plan is pump ko jod sakta hai agar wo km `x` tak pahunchta hai:

```python
dp = [fuel] + [-1] * n
for i in range(n):
    for j in range(i, -1, -1):
        if dp[j] >= xs[i]:
            dp[j + 1] = max(dp[j + 1], dp[j] + gs[i])
# answer: the smallest j with dp[j] >= dist, else -1
```

Hum `j` ko **neeche ki taraf** chalate hain taaki pump `i` zyada se zyada ek baar use ho: `dp[j + 1]` purane `dp[j]` se update hota hai, is round me `dp[j]` ke badalne se pehle. "Sabse door" kaafi kyun hai? Barabar stops wale plans me jo sabse door pahunchta hai, wo baaki sab jo kar sakte hain wo kar sakta hai: jo pump baaki pahunch sakte hain, wo bhi pahunch sakta hai.

Chalo sample ki trip 1, `f = 25`, ke liye table haath se bharte hain. Har row ek aur pump ke baad `dp` dikhati hai; `-1` matlab "itne stops me mumkin nahi".

```text
pump        dp[0] dp[1] dp[2] dp[3] dp[4] dp[5]
start         25    -1    -1    -1    -1    -1
(10, 10)      25    35    -1    -1    -1    -1
(20, 30)      25    55    65    -1    -1    -1
(30, 25)      25    55    80    90    -1    -1
(60, 40)      25    55    80   120   130    -1
(70, 5)       25    55    80   120   130   135
```

Aakhri row baayein se padho: `dp[0] = 25`, `dp[1] = 55` aur `dp[2] = 80` sab 100 se neeche hain, aur `dp[3] = 120` pehla hai jo kam se kam 100 hai. To jawab 3 hai, expected output jaisa hi. `(60, 40)` ki row dekho: `dp[3]` `80 + 40 = 120` ban jaata hai, kyunki 2-stop wala plan km 80 tak pahunchta hai, km 60 se aage.

Ye table hamara `solutions/brute.py` hai, aur ye sahi hai. Par iski cost `O(n^2)` hai: `n = 10^5` ke liye lagbhag `5 · 10^9` kadam. Hamare anti tests me 80000 pumps hain, lagbhag `3.2 · 10^9` kadam, aur Java me likhi aisi table time se bahar ho jaati hai.

Chalo **complexity ke dabbe** dekhte hain ki hum kahan pahunch sakte hain:

- `O(n log n)`: sorting, ya ek heap jisme har pump ek baar push aur pop ho.
- `O(n)`: ek pass, har kadam `O(1)` kaam.
- `O(n^2)`: jo hamare paas hai.

Pumps pehle se sorted hain, to sorting auzaar nahi hai. Heap hai: sawaal "abhi kaunsa pump sabse achha hai?" baar-baar aayega, aur bus ke aage badhne ke saath candidates ka set badhta hai.

> **Note:** Abhi mat socho kaunsa observation kaam aayega; sab dekho. Yahan jo madad karta hai wo ajeeb wala hai: "stop kahan hota hai isse fark nahi padta ki wo kitna jodta hai."

### Optimal

Chalo pehle sabse natural greedy aazmate hain, kyunki zyadatar log wahi likhte hain.

**Galat raasta: "jitna ho sake intezaar karo, phir pahunch ke aakhri pump par bharo."** Samajhdaari lagti hai: jaldi kyun rukna? Ise teesre example par chalao, `D = 100, f = 50`, pumps `(10, 60)` aur `(50, 5)`. Bus km 50 tak pahunch sakti hai. Pahunch ka aakhri pump km 50 hai, 5 litre ke saath. Reach 55 ho jaati hai. km 50 aur km 55 ke beech koi pump nahi, aur km 10 ka pump peeche hai. Jawab `-1` aata, par sahi jawab 1 hai.

**Lekin ye galat jawab hai!** km 10 ke pump me 60 litre the. Auzaar ke thaile ke liye seekh: **jo greedy har kadam par faisla pakka karta hai, use sahi cheez par pakka karna chahiye; agar sahi cheez abhi pata nahi chal sakti, to faisla taal do.**

To chalo ise taalte hain. Mukhya idea teen kadam me:

1. **Pehle chalo, faisla baad me.** `reach = f` se shuru karo aur jitna `reach` le jaaye utna chalo. Jo bhi pump paar karte hain, uspar rukte nahi; bas use **yaad rakhte** hain.
2. **Jab kam pado, to samay me peeche jao.** Agar `reach < D`, to hume guzre hue pumps me se kahin rukna hi tha. Maan lo hum unme se ek par ruke the, aur uske litre `reach` me jod do. Kyunki tank ki seema nahi, wo litre tab lena ya "abhi" lena bilkul wahi `reach` deta hai.
3. **Sabse bada chuno.** Guzre hue aur abhi tak use na hue pumps me se, **sabse zyada litre** wala lo.

Har "samay me peeche jaana" ek stop hai. Jab `reach ≥ D`, kaam khatam. Agar kam pade aur koi unused guzra pump na ho, to koi plan madad nahi kar sakta, to jawab `-1` hai.

"Sabse bada guzra pump" kabhi bura chunaav kyun nahi? Ye raha **exchange argument**.

Maan lo sabse achha plan `s` stops leta hai, aur hamara greedy pehle hi `k` stops kar chuka hai jo kisi sabse achhe plan se milte hain. Ab greedy `D` se kam hai aur sabse bada guzra pump leta hai, use `B` kaho. Sabse achhe plan ko kam se kam ek aur stop karna hai, un pumps me se jo uske paas ke diesel se pahunch me hain. Har pump jo sabse achha plan **agla** use kar sakta hai, wo abhi ki reach ke andar hai, to wo guzre hue pumps me se ek hai; jo wo agla use karta hai use `P` kaho. Tab `g[B] ≥ g[P]`. Sabse achhe plan me `P` ki jagah `B` rakh do. Stops ki ginti `s` hi rehti hai. Is stop ke baad ki reach pehle jitni ya usse zyada hai, to plan ka har aage ka stop abhi bhi pahunch me hai. To ek sabse achha plan hai jo greedy se `k + 1` stops tak milta hai. Dohraao, aur greedy bhi `s` stops hi leta hai.

Ek aur jaanch: kya ho agar `B` kisi aise pump `P` ke peeche ho jise plan agla nahi, baad me use karta hai? Argument phir bhi chalta hai: badalne se har jagah `reach` sirf badhti hai, aur badi reach kabhi kisi pump ko pahunch se bahar nahi karti.

Ab tak jo mila uska **recap**:

1. `reach` `f` se shuru hoti hai aur sirf stop lene par badhti hai.
2. Saare pumps jinka `x ≤ reach` hai "guzre hue" hain, aur ek pool me intezaar karte hain.
3. Jab tak `reach < D`, pool se sabse bada pump lo; agar pool khaali hai, jawab `-1`.

Pool ko do kaam chahiye: **pump daalo** aur **sabse bada nikaalo**. Ye theek ek **max-heap** hai. Har pump ek baar andar aata hai aur zyada se zyada ek baar bahar jaata hai, to har ek ki cost `O(log n)` hai.

Ye raha pseudocode:

```text
reach = f, stops = 0, i = 0, heap = empty max-heap
while reach < D:
    while i < n and x[i] <= reach:
        push g[i] into heap
        i = i + 1
    if heap is empty:
        return -1
    reach = reach + pop the biggest from heap
    stops = stops + 1
return stops
```

Chalo ise pehle sample par haath se chalate hain, index 0 se shuru karke.

Trip 1: `D = 100, f = 25`, pumps `(10, 10) (20, 30) (30, 25) (60, 40) (70, 5)`.

```text
reach = 25 < 100
  x[0] = 10 <= 25   push 10          heap {10}
  x[1] = 20 <= 25   push 30          heap {30, 10}
  x[2] = 30 >  25   stop pushing
  pop 30            reach = 55       stops = 1
reach = 55 < 100
  x[2] = 30 <= 55   push 25          heap {25, 10}
  x[3] = 60 >  55   stop pushing
  pop 25            reach = 80       stops = 2
reach = 80 < 100
  x[3] = 60 <= 80   push 40          heap {40, 10}
  x[4] = 70 <= 80   push 5           heap {40, 10, 5}
  pop 40            reach = 120      stops = 3
reach = 120 >= 100  answer 3
```

km 10 aur km 70 ke pumps paar hue par kabhi use nahi hue. Greedy ne km 20 ko pehle "use" kiya, jabki chunaav ke waqt bus usse aage nikal chuki thi. Asli zindagi me Gurpreet shuru karne se pehle raasta plan karega; ginti wahi rehti hai.

Trip 2: `D = 50, f = 10`, pumps `(5, 5) (20, 100)`.

```text
reach = 10 < 50
  x[0] = 5  <= 10   push 5           heap {5}
  x[1] = 20 >  10   stop pushing
  pop 5             reach = 15       stops = 1
reach = 15 < 50
  x[1] = 20 >  15   stop pushing
  heap is empty     answer -1
```

Dono expected output `3` aur `-1` se milte hain.

Chalo heap ko jaal wale example par bhi chalate hain, `D = 100, f = 50`, pumps `(10, 60)` aur `(50, 5)`, jahan "pahunch ka aakhri pump" wala idea fail hua tha:

```text
reach = 50 < 100
  x[0] = 10 <= 50   push 60          heap {60}
  x[1] = 50 <= 50   push 5           heap {60, 5}
  pop 60            reach = 110      stops = 1
reach = 110 >= 100  answer 1
```

Heap ko parwaah nahi ki km 10 bus se bahut peeche hai. Use bas 60 litre aur 5 litre dikhte hain, aur wo 60 leta hai. `<=` bhi dekho: km 50 ka pump khaali tank ke saath, theek `reach` par, paar hota hai.

Do baatein code ko bana ya bigaad deti hain.

**Bacha masla #1: `≤`.** `x[i] == reach` wala pump khaali tank ke saath pahuncha jaata hai, aur statement kehta hai ki wo ginta hai. To andar ka loop `x[i] <= reach` use kare. `<` ke saath chain wala example `D = 10, f = 2` 3 ki jagah `-1` deta hai.

**Bacha masla #2: rukne ka niyam.** Bahar ka loop **`reach < D` hone tak** chalta hai. Ise sabse pehle, kisi pump se pehle, jaancho, taaki `f ≥ D` 0 stops de. Aur `reach == D` kaafi hai: bus khaali tank ke saath pahunchti hai, jo theek hai.

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `reach` **64-bit** number hai? Haan: `long long` / `long`. JavaScript numbers `2^53` tak exact hain, jo kaafi hai.
- Kya andar ka loop **`x[i] <= reach`** use karta hai? Haan.
- Kya heap **max-heap** hai? C++ me `priority_queue<long long>` pehle se hai. Java me `PriorityQueue` min-heap hai, to hum `Collections.reverseOrder()` dete hain. Python me `heapq` min-heap hai, to hum `-g` push karte hain aur pop kiye ko ulta karte hain.
- Kya har trip **naye** heap, `reach` aur pointer `i` se shuru hoti hai? Haan: ye function ke andar rehte hain.
- Kya bahar ka loop sabse pehle `reach < D` jaanchta hai? Haan, to `f ≥ D` 0 deta hai.
- C aur JavaScript me priority queue nahi hai, to unke references me ek chhota haath se likha max-heap hai.

[[code-tabs]]

Python version par ek baat. `heapq` **sabse chhoti** value upar rakhta hai, to hum `-g[i]` push karte hain aur pop ki value ko minus se wapas palat dete hain: `reach += -heapq.heappop(heap)`. Minus ek baar push par aur ek baar pop par likhna, aur kahin nahi, is trick ko jaanchna aasan rakhta hai.

> **Note:** Dekho function kitna chhota hai: ek loop ke andar doosra, ek heap. Asli kaam "pehle chalo, faisla baad me" wala idea tha, aur ye saboot ki sabse bada guzra pump surakshit hai.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain. Har baar jab bus koi pump paar karti hai, uske litre heap me jaate hain; har baar jab `reach` `D` se kam hai, sabse bada intezaar karta pump liya jaata hai.

[[visual:diesel-stops-dry-run]]

### Time complexity kya hai?

Har pump ek baar push aur zyada se zyada ek baar pop hota hai, aur heap ke har kaam ki cost `O(log n)` hai. Pointer `i` sirf aage badhta hai, to andar ka loop poori trip me kul `n` kadam karta hai, har stop par nahi. Time complexity har trip ke liye `O(n log n)` hai, aur poori file par `O(N log N)`, jahan `N ≤ 10^5` `n` ka jod hai. Ye lagbhag 2 million basic kadam hain.

### Space complexity kya hai?

Heap zyada se zyada `n` values rakhta hai, to `O(n)` extra jagah. Input khud bhi `O(n)` leta hai. Brute force ki table ko bhi sirf `O(n)` memory chahiye, stops ki har ginti ke liye ek entry. To table time par haarti hai, memory par nahi: 80000 pumps ke liye wo lagbhag `3.2 · 10^9` kadam karti hai, jabki heap lagbhag 80000 push aur zyada se zyada utne hi pop karta hai.

### Dilchasp observations

- **Faisla baad me** apne aap me ek pattern hai. Bus pump ko asal me paar kar leti hai, isse pehle ki hume pata ho ki uski zaroorat hai. Heap faisle ko khula rakhne deta hai, aur "tank ki seema nahi" wala niyam der se liye faisle ko utna hi achha banata hai jitna jaldi wala.
- Greedy ek baar pump paar hone ke baad kabhi nahi dekhta ki pump **kahan** hai. Sirf uske litre maayne rakhte hain. km sirf ye tay karta hai ki pump **kab** available hota hai.
- Ye lesson ke event loops jaisi hi shakal hai: items ek tay kram me **available** hote hain (yahan, km se), aur available me se hum **sabse achha** lete rehte hain. Available hone ka kram sadak tay karti hai; use ka kram heap chunta hai.
- **Ek sort ki jagah heap kyun?** Saare pumps ko ek baar litre se sort karke sabse bada pehle lena galat hai: poori sadak ka sabse bada pump km 900 par ho sakta hai jabki bus km 40 par phansi hai. Jin pumps me se hum chun sakte hain unka set `reach` ke saath **badhta** hai, aur badhte set ka sabse achha theek wahi sawaal hai jiska jawab heap deta hai. Ek sort tay set ke liye hai; heap us set ke liye jo sawaalon ke beech badalta hai.
- Table `dp[j]` greedy ko **jaanchne** ka sahi aur kaam ka tareeka hai. Jab pakka na ho ki greedy sahi hai, dheemi table likho, dono ko bahut saare chhote random inputs par chalao aur milao. Hamare tests aise hi jaanche gaye.
- Agar tank ki seema hoti, to greedy toot jaata: "samay me peeche" ka stop tank ko chhalka sakta tha. Jo niyam chhoti baat lagte hain, aksar wahi poore idea ko sambhaale rehte hain.

### Aam galtiyan

- **Pahunch ke aakhri pump par bharna.** Samajhdaari lagti hai, par ye bade pumps phenk deta hai jo bus ke peeche reh gaye. Hamare `trap` tests ise pakadte hain.
- **`<=` ki jagah `x[i] < reach`.** Jis bus ka tank theek pump par khaali hota hai, wo phansi nahi hai. Hamare `exact` chain tests ise pakadte hain.
- **`reach ≥ D` jaanchne se pehle pumps jaanchna.** Agar loop jaanchne se pehle ek stop le leta hai, to `f ≥ D` wala case 0 ki jagah 1 print karta hai.
- **Galti se min-heap.** Java ka `PriorityQueue` aur Python ka `heapq` min-heaps hain. Sabse chhota pump pop karne se zyada stops aate hain.
- **`-1` bhoolna.** Jab heap khaali ho aur `reach < D`, loop ko rukna chahiye. Is jaanch ke bina code khaali heap se pop karta hai aur crash hota hai.
- **Trips ke beech reset na karna.** Function ke bahar rakha heap ya pointer `i` ek trip ke pumps agli trip me le jaata hai. Hamari files me `10^4` tak trips hain, to ye turant dikh jaata hai.
- **Bade input par `O(n^2)` table.** Ye sahi hai, par 80000 pumps par time se bahar ho jaati hai.

### Edge cases jo hamare tests jaanchte hain

Ek bhi pump nahi (jawab 0 ya `-1`), pumps ke saath `f ≥ D`, aisa tank jo har pump par theek khaali hota hai, pahunch se theek bahar ek bada pump, ek stop jo `reach` ko theek `D` par laata hai, pump ke saath aur bina ek litre kam, kai trips me farthest-pump wala jaal, sabse badi values `10^9`, ek file me `10^4` tak trips, aur 80000 chhote pumps jinhe hazaaron stops chahiye.

### Interview follow-ups

- "Wo pumps print karo jahan bus ko rukna chahiye, sadak ke kram me." Heap me litre ke saath index rakho, pop kiye indices jama karo, aur aakhir me sort karo.
- "Tank zyada se zyada `C` litre rakhta hai." Greedy toot jaata hai; stops par dhyaan se bani table, ya agle pump par ek alag greedy chahiye. Kyun, ye batao: samay me peeche ka stop tank ko chhalka sakta hai.
- "Har stop ki keemat litre ke hisaab se hai, aur sabse sasti trip chahiye." Ye alag samasya hai: ab har pump par kitna lena hai ye chunaav hai, aur pahunch me sabse sasta diesel lena chahiye, keematon ke min-heap wala greedy.
- "Sadak tay hai, par sawaal bahut hain: har target km `D` ke liye kitne stops?" Greedy ko ek baar sabse bade `D` ke saath chalao aur har stop ke baad `reach` likho: `reach_0 = f`, `reach_1`, `reach_2`, aur aage. Ye badhte hain, to har sawaal ke liye binary search se pehla `k` dhoondho jiska `reach_k ≥ D`. Target kuch bhi ho, greedy usi kram me wahi pumps leta hai, jab tak target tak na pahunche.
- "Pumps bina sort ke aate hain." Pehle unhe km se sort karo; baaki wahi rehta hai, aur cost `O(n log n)` hi rehti hai.
- "Agar `n` 20 hota to?" Tab `2^n` brute force bhi theek hai, aur dabaav me likhne ke liye wahi sabse surakshit code hai.

**Reflection se seekh purane idea se judti hai: heap "abhi sabse achha kaun?" ka jawab deta hai, aur yahan "abhi" me wo sab shaamil hai jo hum paar kar chuke, kyunki tank hume faisla baad me karne deta hai.**
