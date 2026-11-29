## Samasya

**`k` recharge plans hain, har ek ki ek keemat aur dinon ki ek ginti. Budget aur zaroorat wala customer ek plan chunta hai aur use baar-baar kharidta hai jab tak kam se kam `need` din na ho jaayein. Sabse sasti kul keemat print karo jo budget se zyada na ho, ya `NONE`.**

```text
Input          Output
3 2            298
149 28         95
399 84
19 1
400 30
100 5
```

Pehle customer ke liye 28 din ka plan do baar liya jaata hai (56 din, ₹298), 84 din ka plan ek baar (₹399), aur 1 din ka plan 30 baar (₹570, budget se zyada). Fit hone wala sabse sasta 298 hai. Doosre customer ke liye sirf 1 din ka plan fit hota hai: 5 baar ₹19 matlab ₹95.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi. Ye chapter har problem par Polya ke chaar kadam maangta hai: samjho, plan, code, jaancho. Hum pehle kadam se shuru karte hain.

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Kahani se pehle numbers padho: `k ≤ 50` plans bahut chhota hai, par keemat, din aur zaroorat `10^9` tak jaate hain. Chhoti gintiyan aur bahut badi values ka aksar matlab hai ki loops aasan hain aur bugs **hisaab** me chhupe hain.

Chalo statement ko uske **key hisson** me todte hain:

- Customer **sirf ek plan** use karta hai, baar-baar. Plans kabhi mile-jule nahi.
- Kharide gaye din zaroorat se **kam se kam** utne hone chahiye. Zaroorat se zyada lena theek hai; kam nahi.
- Recharges ki ginti `need / days` hai, **upar** round karke.
- Kul keemat = **keemat × recharges ki ginti**.
- Plan tab fit hai jab uska total budget se **zyada nahi**: budget ke barabar theek hai.
- Hum **sabse sasta fit total** print karte hain, ya `NONE`.

Poora program hum khud likhte hain, isliye pehle uska dhaancha likh lete hain:

```cpp
int main() {
    // read k and t, read the k plans
    // for each customer: read budget and need
    //     for each plan: recharges = need / days rounded up, cost = price * recharges
    //     keep the cheapest cost that is <= budget
    //     print it, or NONE
    return 0;
}
```

Dhaancha pehle se hi hal ka zyaadatar hissa hai. Sawaal details tay karte hain.

### Plans ke baare me sawaal

- Kitne? **1 se 50.**
- Keemat ki range? **1 se `10^9` rupees.**
- Dinon ki range? **1 se `10^9`.** 1 din ka plan allowed hai.
- Kya do plans same ho sakte hain? **Haan**, isse farak nahi padta.

### Customers ke baare me sawaal

- Kitne? **`2·10^4` tak.**
- Budget aur zaroorat ki range? **Har ek 1 se `10^9`.**
- Kya koi plan fit na ho, aisa ho sakta hai? **Haan**, tab hum `NONE` print karte hain.

### Hisaab ke baare me sawaal

- Zyada se zyada kitne recharges? 1 din ke plan ke saath `10^9` ki zaroorat ko `10^9` recharges chahiye.
- Ek keemat kitni badi ho sakti hai? `10^9` recharges guna `10^9` ki keemat **`10^18`** hai. Ye `int` (lagbhag `2.1·10^9`) se kahin upar hai, par `long long` ki limit lagbhag `9.2·10^18` se neeche. To har keemat `long long` (Java `long`) hai.
- Kya `need + days - 1` bhi `int` me surakshit hai? **Nahi**: ye `2·10^9 - 1` ho sakta hai, `int` limit se thoda upar.

> **Note:** "Mera code sabse bada kaunsa number nikaalta hai, sirf padhta nahi?" overflow ka sawaal hai. Yahan hum `10^9` se upar kuch nahi padhte, par `10^18` nikaalte hain. Type chunne se pehle wo number likh lo.

### Output ke baare me sawaal

- Har customer ki ek line: ek number ya `NONE`.
- Plans ke beech tie par hum keemat print karte hain, jo same hai, isliye ties se farak nahi padta.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Ye Polya ka doosra kadam hai: plan. Pehle kuch examples dekhte hain.

```text
plans 149/28, 399/84, 19/1;  budget 400, need 30   ->  298
```

**Kyun ye example?** 28 din ka plan ek baar me 30 din nahi dhakta, isliye do baar liya jaata hai. Har din ke hisaab se sabse sasta plan (₹399 me 84 din) yahan sabse sasta nahi hai. Aur ek plan, 30 × ₹19, budget se zyada hai.

```text
same plans;  budget 100, need 5   ->  95
```

**Kyun ye example?** Chhoti zaroorat. Lambe plans bekaar jaate hain: 28 din ka ek recharge hi ₹149 ka hai, budget se zyada. Sirf chhota plan fit hota hai.

```text
plans 1000000000/1, 5/7;  budget 1000000000, need 1000000000   ->  714285715
```

**Kyun ye example?** Pehle plan ki keemat `10^9 · 10^9 = 10^18` hai, budget se bahut zyada, aur sirf 64-bit number use rakh sakta hai. Doosre plan ko `142857143` recharges chahiye (`10^9 / 7` upar round karke), jo `714285715` rupees hain.

Haath se chalane ke liye hum pehle do examples, yaani pehla sample, lenge.

Kuch observations:

- Ek plan ki keemat ek **akela formula** hai: keemat × (need / days upar round karke). Iske liye loop nahi chahiye.
- Sirf 50 plans hain, isliye har customer ke liye hum seedhe **sab aazma** sakte hain: kul `50 · 2·10^4 = 10^6` formulas.
- Har rupee me sabse zyada din wala plan **hamesha** jawab nahi hota. Upar round karne se din bekaar jaate hain, aur chhoti zaroorat ke liye chhota plan kam din bekaar karta hai.
- "Budget se zyada nahi" ek filter hai, aur "sabse sasta" us filter se guzarne wale plans par minimum hai.

### Brute force

Kahani khud ek plan hai: har plan ke liye ek-ek recharge kharido jab tak din dhak na jaayein, har baar keemat jodte hue.

```python
for price, days in plans:
    covered, cost = 0, 0
    while covered < need:
        covered += days
        cost += price
    if cost <= budget and (best is None or cost < best):
        best = cost
```

Ye sahi aur bharose laayak hai, isliye achha checker hai. Par 1 din ke plan ke saath `10^9` ki zaroorat `while` loop ko `10^9` baar chalati hai, ek customer ke ek plan ke liye.

### Optimal

Loop sirf ye ginta hai ki `need` me `days` kitni baar aata hai, upar round karke. Ye ek bhaag hai:

- Poore numbers ke saath `need / days` **neeche** round karta hai: `30 / 28 = 1`.
- **Upar** round karne ke liye pehle `days - 1` jodo: `(need + days - 1) / days`. `30` aur `28` ke liye: `(30 + 27) / 28 = 57 / 28 = 2`. `56` aur `28` ke liye: `(56 + 27) / 28 = 83 / 28 = 2`, phir bhi 2, kyunki 56 theek do plans hain.

Ye kaam kyun karta hai? Agar `need` `days` ka theek multiple hai, to `days - 1` jodna agle multiple tak pahunchne ke liye kaafi nahi, isliye jawab nahi badalta. Agar nahi hai, to remainder plus `days - 1` kam se kam `days` hai, isliye result theek ek badh jaata hai.

```python
def times_needed(need, days):
    return (need + days - 1) // days


def cheapest(prices, days, budget, need):
    best = -1
    for p in range(len(prices)):
        times = times_needed(need, days[p])
        cost = times * prices[p]
        if cost <= budget and (best == -1 or cost < best):
            best = cost
    return best
```

Hum `best` ko `-1` se shuru karte hain, ek aisi value jo koi asli keemat nahi ho sakti, aur use "abhi kuch fit nahi" padhte hain. Aakhir me `-1` `NONE` ban jaata hai.

Chalo pehle customer, budget 400 aur zaroorat 30, par ise haath se chalate hain, plan 0 se shuru karke:

- Plan 0, 28 din ke ₹149: `times = (30 + 27) / 28 = 2`, `cost = 298`. `298 ≤ 400` aur abhi kuch fit nahi, isliye `best = 298`.
- Plan 1, 84 din ke ₹399: `times = (30 + 83) / 84 = 1`, `cost = 399`. Fit hai, par `399` `298` se kam nahi. `best` 298 hi rehta hai.
- Plan 2, 1 din ke ₹19: `times = 30`, `cost = 570`. Budget se zyada.

Jawab 298 hai. Aur doosra customer, budget 100 aur zaroorat 5:

- Plan 0: `times = (5 + 27) / 28 = 1`, `cost = 149`. Budget se zyada.
- Plan 1: `times = 1`, `cost = 399`. Budget se zyada.
- Plan 2: `times = 5`, `cost = 95`. Fit hai, isliye `best = 95`.

Jawab 95 hai. Dono expected output se milte hain.

> **Note:** "+ kuch" wali chaal wale formula ko do baar haath se jaanchna chahiye: ek baar jahan bhaag theek ho aur ek baar jahan na ho. Theek bhaag wale cases me hi `need / days + 1` jaisa galat ceiling formula pakda jaata hai.

Chalo jo mila uska recap karte hain:

1. Recharges ki ginti `(need + days - 1) / days` hai, poore numbers se upar round karke.
2. Plan ki keemat wo guna uski keemat hai, 64-bit me.
3. 50 plans ke saath har customer har plan aazma sakta hai.
4. Budget se zyada na hone wali sabse sasti keemat rakho, "abhi koi nahi" ke liye `-1` ke saath.

Ab galat raaste, kyunki har ek asli galti hai.

**Galat raasta 1: neeche round karna.** `need / days` likhne se 30 din ke liye 28 din ke plan ka 1 recharge milta hai, jo 2 din bina dhake chhod deta hai, aur keemat 298 ki jagah 149. Isse bhi bura, 5 din ki zaroorat ke liye ye 0 recharges aur 0 keemat deta hai, jo har budget me "fit" hai. **Seekh: poore numbers ka bhaag neeche round karta hai. Jab kahani "kam se kam" kahe, to upar round karna padta hai.**

**Galat raasta 2: `int` hisaab.** Java me `int cost = ((need + days - 1) / days) * price;` do baar toot-ta hai. Pehle, `need + days - 1` `2^31 - 1` ke paar ja sakta hai. Doosre, `10^9` ke `10^9` recharges `10^18` hain, jo ghoom kar `-1486618624` ban jaata hai. Negative keemat har budget se kam aur har asli keemat se kam hai, isliye wo jeet jaati hai. **Seekh: pehle guna se pehle variables 64-bit banao, baad me nahi: `long cost = times * price` jahan `times` aur `price` pehle se `long` hon.**

**Galat raasta 3: "best value" plan chunna.** Ek shopper aksar har rupee me sabse zyada din wala plan chunta hai aur wahin ruk jaata hai. Pehle sample par wo 84 din ka plan hai (84 / 399 lagbhag 0.21 din per rupee, 28 din ka plan lagbhag 0.19), isliye pehla customer 298 ki jagah 399 deta. Doosre customer ke liye wo budget se hi zyada hai. **Seekh: andaaze ka niyam definition nahi hai. Statement sabse sasta total maangta hai, isliye har plan ka total nikaalo.**

**Galat raasta 4: `≤` ki jagah `<`.** "Budget se zyada nahi" me budget khud shaamil hai. ₹298 aur 30 din ki zaroorat wala customer 28 din ka plan do baar le sakta hai. Hamare tests me aise budgets hain jo theek kisi plan ki keemat ke barabar hain.

**Galat raasta 5: floating-point ceiling.** `ceil(need / (double) days)` zyaadatar values ke liye chalta hai, par ye ek aise problem me rounding errors laata hai jisme koi nahi hain. Poore numbers wala formula har input ke liye theek hai, aur yahi aadat rakhni hai.

## Code likho

Ye teesra kadam hai: code. Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `price`, `days`, `need`, `budget`, `times` aur `cost` sab 64-bit hain? Haan: C++ me `long long`, Java me `long`. Python integers ki koi limit nahi, aur JavaScript reference `BigInt` use karta hai, kyunki JavaScript ka number sirf lagbhag `9·10^15` tak theek hai.
- Kya ceiling `(need + days - 1) / days` hai? Haan, ek chhote function me.
- Kya filter `cost <= budget` hai, `<=` ke saath? Haan.
- Kya `best` `-1` se shuru hota hai, aur kya `-1` `NONE` print hota hai? Haan.
- Kya har customer naye `best` se shuru hota hai? Haan, `best` `cheapest` ke andar banta hai, har customer ke liye ek baar.
- Kya output ek baar banta hai? Haan, `2·10^4` lines.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Ye chautha kadam hai: jaancho. Chalo pehle sample par code ko dekhte hain: har customer har plan aazmata hai, aur sabse achhi fit keemat rakhi jaati hai.

[[visual:mobile-recharge-plans-dry-run]]

### Time complexity kya hai?

Har customer `k` plans aazmata hai, har ek par ek formula, isliye Time complexity `O(k · t)` hai, zyada se zyada `50 · 2·10^4 = 10^6` kadam, plus plans padhne ke liye `O(k)`.

### Space complexity kya hai?

Plans ke liye `O(k)`. Customers ka jawab ek-ek karke diya jaata hai aur unhe store nahi kiya jaata.

### Dilchasp observations

- **Sizes** ne plan tay kiya: 50 plans itne kam hain ki har customer ke liye sab aazmaaye ja sakein. Agar `10^5` plans aur `10^5` customers hote, to saare jode aazmaana bahut dheema hota, aur hume aage ke stage ka koi smart idea chahiye hota.
- Ceiling ki chaal `(a + b - 1) / b` competitive programming ki sabse zyada use hone wali lines me se ek hai. Ye kisi bhi positive `a` aur `b` ke liye kaam karti hai.
- `-1` jaisi **sentinel** value "abhi kuch nahi mila" kehne ka saaf tareeka hai, bas koi asli jawab kabhi uske barabar na ho. Yahan keematein hamesha kam se kam 1 hain.
- Greedy "best value" niyam **upar round karne** ki wajah se fail hota hai: jo plan har din ke hisaab se sabse sasta hai wo bahut saare din bekaar kar sakta hai.

> **Note:** Mila-jula abhyaas yaad ko madad karta hai. Ye problem teen purane auzaar milata hai: saaf kaam wala ek function (`timesNeeded`), S1 ka 64-bit niyam, aur traversal chapter ka filter ke saath chalta minimum. Hal karne ke baad teeno auzaaron ke naam zor se bolo.

### Aam galtiyan

- `need / days` se neeche round karna.
- Keemat ke liye, ya `need + days - 1` ke liye, `int`.
- Sabse sasta total ki jagah "har rupee ka best value" plan.
- `cost <= budget` ki jagah `cost < budget`.
- `best` ko 0 se shuru karna, jisse kuch fit na hone par 0 print hota hai.
- Ceiling ke liye `need / days + 1` use karna, jo bhaag theek hone par ek zyada hai.

### Hum khud kaise test karein?

Recharge-dar-recharge loop perfect checker hai jab zarooratein chhoti hon, maan lo 100 tak. Random chhote plans aur customers banao, aur outputs milao. Aise budgets jodo jo theek kisi plan ki keemat ke barabar hon aur aise jo ek rupee kam hon, jahan `<` aur `≤` alag hote hain. Phir har jagah `10^9` wala ek case haath se jaancho, aur dekho ki keemat `10^18` hai, koi negative number nahi.

### Hamare tests kin edge cases ko jaanchte hain

Ek akela plan, poore recharges se theek dhaki zaroorat, ek din zyada wali zaroorat, har plan ke dinon se chhoti zarooratein, `10^9` ki zaroorat ke saath 1 din ke plans, `10^18` ki keematein, kisi keemat ke theek barabar aur usse ek kam budgets, aise customers jinke liye kuch fit nahi hota, aur aise plans jahan har rupee ka best value sabse sasta total nahi hai.

### Interview follow-ups

- "Ye bhi print karo ki kaunsa plan kharidna hai." Us plan ka index rakho jisne `best` set kiya; tie par pehla rakho.
- "Customer do alag plans mila sakta hai." Ab ye combinations par asli optimisation hai; chhoti zarooraton ke saath ye aage ke stage ka ek classic problem ban jaata hai.
- "Plans mahinon me diye gaye hain, zarooratein dinon me." Pehle dono ko ek unit me badlo, phir wahi formula kaam karta hai.
- "`10^5` plans hain." Tab jo plan kisi doosre se mehenga bhi ho aur chhota bhi, uski kabhi zaroorat nahi, aur bache hue plans sorting ke baad tezi se dhoondhe ja sakte hain.

**Reflection naye idea ko purane se jodta hai: S1 ke overflow niyam ne `long long` chuna, ek chhote function ne upar round wala bhaag saaf kiya, aur array traversal ke chalte minimum ne, budget filter ke saath, har customer ke liye sabse sasta plan chuna.**
