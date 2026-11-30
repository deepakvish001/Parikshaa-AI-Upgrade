## Samasya

**Hume `n` roll numbers milte hain. Inhe `1` se `n` tak, har ek ek baar, hona chahiye tha, par ek number do baar aata hai aur ek doosra number gayab hai. Function `repeatedAndMissing(a)` ke andar pehle dohraaya hua number aur phir gayab number lautana hai.**

```text
Input          Output
6              3 4
3 1 6 3 5 2
```

Number `3` do baar aata hai. Numbers `1`, `2`, `5` aur `6` ek baar aate hain. Number `4` kabhi nahi aata. To hum `3 4` print karte hain: pehle dohraaya hua, phir gayab wala.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ye samasya lesson ke "missing ticket" jaisi dikhti hai, aur isiliye yahan dheere chalna zaroori hai: kahani me chhota sa badlaav ek purani trick ko tod sakta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume theek **`n` numbers** milte hain, aur har number `1` aur `n` ke beech hai.
- **Ek** number **do baar** aata hai. Ise hum **repeated** number kehte hain.
- **Ek** number **zero baar** aata hai. Ise hum **missing** number kehte hain.
- `1` se `n` tak baaki har number **theek ek baar** aata hai.
- Hum **do numbers, ek tay kram me** lautate hain: pehle repeated, phir missing. Ulte kram me print karna galat jawab hai, chahe dono numbers sahi hon.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
RepeatedMissing repeatedAndMissing(const vector<int>& a) {
    int n = a.size();
    // find the number that appears twice
    // find the number that appears zero times
    return {repeated, missing};
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array), bahar kya aata hai (ek chhote record me do numbers), aur ki `n` bas array ki lambai hai.

### Array ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Kam se kam 2 numbers hain, kyunki ek repeated aur ek missing chahiye.
- Kitna lamba ho sakta hai? **10^5 numbers tak.**
- Kya sorted hai? **Nahi**. Sheets kisi bhi kram me aati hain.
- Kya ek se zyada number dohra sakte hain? **Nahi**. Theek ek number dohraata hai, jitna hona chahiye usse theek ek baar zyada.

### Values ke baare me sawaal

- Sabse chhoti value kya hai? **1.** Roll numbers `1` se shuru hote hain, `0` se nahi.
- Sabse badi value kya hai? **n.** Ye hamare array ke size ke liye zaroori hai.
- Kya repeated number `n` ho sakta hai? **Haan**.
- Kya missing number `n` ho sakta hai? **Haan**. Tab `n` zero baar aata hai, aur list ki sabse badi value `n` se chhoti hoti hai.
- Kya missing number `1` ho sakta hai? **Haan**.
- Kya repeated aur missing number ek hi ho sakte hain? **Nahi**. Wo hamesha alag hote hain.

> **Note:** "Sabse badi value kya hai?" count array ka size tay karta hai. Values `n` tak jaati hain, to box `n` hona chahiye. Matlab `n + 1` boxes, `0` se `n` tak. Box `0` bas kabhi use nahi hota.

### Output ke baare me sawaal

- Ek line, do numbers, pehle repeated.
- Kya jawab hamesha hota hai? **Haan**. Kahani ek repeated aur ek missing number ki guarantee deti hai.

### Size ke baare me sawaal

- Sums kitne bade ho sakte hain? Agar saare numbers jodein, to total lagbhag `n(n + 1) / 2` hai, jo `n = 10^5` ke liye lagbhag `5·10^9` hai. Ye 32-bit `int` me **nahi** aata. Agar squares jodein, to lagbhag `3.3·10^14`. Yahan koi bhi sum C++ me `long long` aur Java me `long` maangta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 6:  3 1 6 3 5 2   ->  3 4
```

**Kyun ye example?** Ye ek normal case hai: repeated aur missing number dono beech me hain, aur list mili-juli hai. Hum ise aankh se jaanch sakte hain.

```text
n = 5:  4 1 2 4 3     ->  4 5
```

**Kyun ye example?** Missing number khud `n` hai. List ki sabse badi value sirf `4` hai, to jo code apne array ka size dekhi hui sabse badi value se banata hai, ya apna walk jaldi rok deta hai, wo `5` kabhi nahi dhoondh paayega.

```text
n = 2:  2 2           ->  2 1
```

**Kyun ye example?** Sabse chhota input. Repeated number `n` hai, aur missing number `1`. Ek chhote test me range ke dono sire.

```text
n = 4:  1 2 3 1       ->  1 4
```

**Kyun ye example?** Repeated number `1` hai aur missing number `n`. Pichhle example ke saath milkar ye jaanchta hai ki hum dono jawab kabhi ulat na dein: ek me bada number repeated hai, doosre me chhota.

Haath se chalane ke liye hum pehla example lenge. Isme chhe numbers hain: pattern dekhne ke liye kaafi, aur dimaag me rakhne ke liye kaafi chhote.

Kuch observations:

- Dono jawab is baare me hain ki number **kitni baar** aata hai: ek ke liye do baar, doosre ke liye zero baar.
- Sheets ka kram zaroori nahi. Sirf counts zaroori hain.
- Har value `1` aur `n` ke beech hai, aur `n` zyada se zyada `10^5` hai. Har value ka ek box banane ke liye ye kaafi chhota hai.
- Hume har number kam se kam ek baar dekhna hi hoga, kyunki repeated wala kahin bhi ho sakta hai. To hum `O(n)` se behtar nahi kar sakte.

### Brute force

Sabse seedha idea: `1` se `n` tak har roll number `v` ke liye poori list chalo aur gino ki `v` kitni baar aata hai. Agar count `2` hai, to `v` repeated hai. Agar count `0` hai, to `v` missing hai.

```python
for v in range(1, n + 1):
    c = a.count(v)
    if c == 2:
        repeated = v
    if c == 0:
        missing = v
```

Ye sahi hai, aur pehle jawab ke roop me achha hai kyunki is par bharosa karna aasan hai. Par `a.count(v)` saare `n` numbers chalta hai, aur hum ye `n` baar karte hain. `n = 10^5` ke liye ye `10^10` kadam hain. Bahut dheema.

Dheema hissa saaf hai: hum ek hi list ko baar-baar ginte hain, har `v` ke liye ek baar. Kya ho agar hum **sab kuch ek walk me** gin lein?

### Pehla idea: sum

Lesson me missing ticket ke liye ek badhiya trick thi: `1 + 2 + ... + n = n(n + 1) / 2`, aur missing number us total me se list ka sum ghatane par milta hai. Chalo yahan aazmaate hain.

Hamare example me `n = 6`, total `21` hai, aur `3 1 6 3 5 2` ka sum `20` hai. To `20 - 21 = -1`. `-1` ka matlab kya hai?

Socho sum ke saath kya hua. Perfect list `1 2 3 4 5 6` ke mukable, hamari list ko ek extra `3` **mila** aur `4` **kho gaya**. To:

`sum - total = repeated - missing = 3 - 4 = -1`

Ye **do** anjaan numbers ke saath ek equation hai. Jodi `(3, 4)` fit hoti hai, par `(1, 2)`, `(5, 6)` aur kai aur bhi. **Lekin ek sum dono numbers ko alag nahi kar sakta.** Ek aam fisalan ye hai ki missing number kisi aur tareeke se dhoondh lo aur phir `repeated = sum - total` likh do. Hamare example par ye `-1 4` print karta hai, kyunki sum ne missing value bhi kho di thi.

**Seekh: sum wali trick tab chalti hai jab sirf ek cheez galat ho. Jab do cheezein galat hon, to ek equation do numbers nahi dhoondh sakti. Doosri equation chahiye, ya koi aur auzaar.**

Ye yaad rakho; hum is par wapas aayenge. Pehle, seedha auzaar.

### Optimal

Hum lesson wala **count array** lete hain. Values `n` tak jaati hain, to hum `n + 1` boxes banate hain, sab `0`. List ke har number `x` ke liye `cnt[x] += 1` karte hain. Phir boxes ko `1` se `n` tak chalte hain:

- jis box me `2` hai, wo **repeated** number hai;
- jis box me `0` hai, wo **missing** number hai.

```python
cnt = [0] * (n + 1)
for x in a:
    cnt[x] += 1
for v in range(1, n + 1):
    if cnt[v] == 2:
        repeated = v
    elif cnt[v] == 0:
        missing = v
```

Chalo `3 1 6 3 5 2` par haath se chalate hain, index `0` se shuru karke. Hamare paas 7 boxes hain, `0` se `6`.

- `i = 0`, `x = 3`: `cnt[3] = 1`.
- `i = 1`, `x = 1`: `cnt[1] = 1`.
- `i = 2`, `x = 6`: `cnt[6] = 1`. Box `6` sirf isliye hai kyunki humne `n + 1` boxes banaye.
- `i = 3`, `x = 3`: `cnt[3] = 2`.
- `i = 4`, `x = 5`: `cnt[5] = 1`.
- `i = 5`, `x = 2`: `cnt[2] = 1`.

Ab boxes `1` se `6` me `1 1 2 0 1 1` hai. Walk:

- `v = 1`, `v = 2`: count `1`. Kuch nahi.
- `v = 3`: count `2`. To `repeated = 3`.
- `v = 4`: count `0`. To `missing = 4`.
- `v = 5`, `v = 6`: count `1`. Kuch nahi.

Hum `3` aur `4` lautate hain, aur harness `3 4` print karta hai. Yahi expected output hai.

> **Note:** Doosra example dekho, `4 1 2 4 3` jahan `n = 5`. Walk ko `v = 5` tak poora jaana padta hai, ye dekhne ke liye ki box `5` me `0` hai. Walk `n` tak jaata hai, us sabse badi value tak nahi jo humein dikh gayi.

Chalo ab tak ka recap karte hain:

1. Brute force har `v` ke liye poori list dobara ginta hai. Sahi, par `O(n^2)`.
2. Ek sum sirf `repeated - missing` deta hai. Kisi bhi number ko dhoondhne ke liye kaafi nahi.
3. Ek count array, ek walk me bhara aur ek walk me padha, dono numbers `O(n)` me de deta hai.

Ek galat raasta jo dekhna chahiye: Java me `new int[n]` likhna aasan hai, kyunki "`n` numbers hain". Par tab boxes `0` se `n - 1` hain, aur box `n` hai hi nahi. Jis pal list me `n` aata hai, ya walk `v = n` tak pahunchta hai, Java `ArrayIndexOutOfBoundsException` deta hai. C++ me yahi galti chupchaap aisi memory padhti aur likhti hai jo hamari nahi. **Seekh: count array ka size sabse badi value + 1 hai, values ki ginti nahi.**

### Doosra tareeka: do sums

Count array `O(n)` extra memory leta hai. Kya `O(1)` me ho sakta hai? Chalo sum wale idea par wapas chalte hain aur **ek doosri equation jodte hain**.

Repeated number ko `r` aur missing number ko `m` kaho. Perfect list `1, 2, ..., n` ke mukable:

1. **Sum.** Maan lo `S` list ka sum hai aur `T = n(n + 1) / 2`. List ko `r` mila aur `m` kho gaya, to `S - T = r - m`. Ise `d` kaho.
2. **Squares ka sum.** Maan lo `Q` list par `x * x` ka sum hai, aur `TQ = 1*1 + 2*2 + ... + n*n = n(n + 1)(2n + 1) / 6`. Wahi soch `Q - TQ = r*r - m*m` deti hai.

Ab school ki thodi si algebra: `r*r - m*m = (r - m)(r + m)`. Hume pehle se pata hai `r - m = d`. Aur `d` kabhi `0` nahi hota, kyunki `r` aur `m` alag hain. To hum bhaag de sakte hain:

`r + m = (Q - TQ) / d`

Ab hume `r - m` aur `r + m` dono pata hain. Inhe jodne se `2r` milta hai, to:

- `r = (d + (Q - TQ) / d) / 2`
- `m = r - d`

Chalo `3 1 6 3 5 2`, `n = 6` par jaanchte hain:

- `S = 20`, `T = 21`, to `d = -1`.
- `Q = 9 + 1 + 36 + 9 + 25 + 4 = 84`, `TQ = 91`, to `Q - TQ = -7`.
- `r + m = -7 / -1 = 7`.
- `r = (-1 + 7) / 2 = 3`, aur `m = 3 - (-1) = 4`.

Phir se `3 4`. Is tareeke me bas kuch variables lagte hain, par har sum 64-bit hona chahiye: `n = 10^5` ke liye `TQ` lagbhag `3.3·10^14` hai. Isme galti karna bhi aasan hai: sign ki fisalan, `int` overflow, ya galat kram me bhaag. Interview me ye ek shaandaar follow-up hai; pehle hal ke liye count array zyada saaf aur surakshit hai, aur neeche hum wahi likhte hain.

> **Note:** Dekho do sums wala tareeka galat raaste se hi nikla. Pehla idea isliye fail hua kyunki ek equation do numbers nahi dhoondh sakti thi. Hal idea ko phenkna nahi tha, balki poochhna tha: "kaunsi doosri equation mil sakti hai?" Kai achhe hal ek fail idea plus ek aur tukda hote hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya count array me `n + 1` boxes hain, taaki box `n` ho? Haan.
- Kya walk `1` se `n` tak jaata hai, dono sire shaamil? Haan, `v <= n`.
- Kya hum `2` aur `0` ke liye test karte hain, "`0` se zyada" ke liye nahi? Haan.
- Kya hum repeated number **pehle** lautate hain? Haan; harness record ko usi kram me print karta hai.
- Agar sums lagaate, to kya wo 64-bit hote? Yahan hum sirf counts lete hain, jo zyada se zyada `2` hain, to `int` kaafi hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har number apne box me girta hai, phir walk `2` wala box aur `0` wala box dhoondhta hai.

[[visual:missing-and-repeated-dry-run]]

### Time complexity kya hai?

Ginne ke liye `n` numbers par ek walk, aur dono jawab dhoondhne ke liye `n` boxes par ek walk. To time complexity `O(n)` hai. Do sums wala tareeka bhi `O(n)` hai.

### Space complexity kya hai?

`n + 1` boxes ke count array ke liye `O(n)` extra. Do sums wale tareeke ko sirf `O(1)` extra chahiye, aur yahi uska ek asli fayda hai.

### Dilchasp observations

- Ek hi count array ek saath do sawaalon ka jawab deta hai: `2` wala box aur `0` wala box. Hume do alag auzaar nahi chahiye the.
- Lesson ki sum wali trick chupchaap kaam karna band kar gayi jab kahani "ek missing" se "ek missing aur ek repeated" ho gayi. Har trick ki shartein hoti hain; har baar jaancho.
- Ek doosri equation, squares ka sum, jodne se sum wala idea bach gaya. Do anjaan numbers ko do equations chahiye.
- Boxes par walk jawab values ke badhte kram me dhoondhta hai, to sheets ka kram kabhi zaroori nahi, aur sorted list mili-juli list se na aasan hai na mushkil.
- Count array ka size **values ki range** (`1` se `n`) se aaya, values ki ginti se nahi. Yahan dono `n` hi hain, aur isiliye galti karna aasan hai.

### Aam galtiyan

- `n + 1` ki jagah `n` boxes banana, to value `n` ka box hi nahi.
- Boxes ko sirf `n - 1` tak, ya sirf dekhi hui sabse badi value tak chalna, aur `n` chhoot jaana jab wahi missing ho.
- Missing number pehle print karna. Dono numbers sahi hain aur jawab phir bhi galat.
- Ek sum wali trick lagana: `sum - n(n + 1)/2` `repeated - missing` hai, akela koi bhi number nahi.
- Do sums wale tareeke me sums ke liye 32-bit `int` lena, jo `n = 10^5` se bahut pehle overflow ho jaata hai.

### Edge cases jo hamare tests jaanchte hain

Sabse chhoti list `n = 2` (`2 2` aur `1 1` dono), missing number `n` ke barabar, missing number `1` ke barabar, repeated number `n` ke barabar, paas-paas ke repeated aur missing numbers, sorted lists, aur `100000` numbers ki lambi lists.

### Interview follow-ups

- "Kya `O(1)` extra memory me kar sakte ho?" Haan, sum aur squares ke sum se, 64-bit me. Samjhao ki ek sum kaafi kyun nahi.
- "Agar array badal sakte ho to?" Value `x` ko dekha hua mark karne ke liye `a[x - 1]` ko negative kar do; jo box dobara aane par pehle se negative ho, wo repeated hai, aur jo box positive hi rahe, wo missing hai.
- "Agar do numbers missing hon aur koi repeat na ho?" Count array phir bhi chalta hai: walk karo aur `0` wale har box ko jama karo. Sums ke saath phir do equations chahiye.

**Reflection naye idea ko purane se jodta hai: missing-ticket samasya me seen array ya sum tha, aur ye samasya dikhati hai ki dono me se kaun kab tak chalta hai. Kahani badalne par bhi count array chalta rehta hai; sum ko har anjaan number ke liye ek equation chahiye.**
