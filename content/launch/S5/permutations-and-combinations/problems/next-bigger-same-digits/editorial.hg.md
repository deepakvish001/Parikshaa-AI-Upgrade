## Samasya

**Har token number `n` (`10^18` tak) ke liye, `n` se bada sabse chhota number print karo jo bilkul same digits use kare, ya `-1` agar aisa koi nahi. Ise apne `nextPerm(d)` se likho: pivot dhoondho, use uske right ke sabse chhote bade digit se swap karo, aur tail ulti karo.**

```text
Input        Output
4            2134
1432         -1
4321         151
115          13245
12543
```

1432 ke digits 24 numbers bana sakte hain; 1432 ke upar sabse chhota 2134 hai. 4321 ke digits pehle se sabse bade kram me hain, to kuch bada nahi: `-1`. 115 ke liye agla 151 hai, aur 12543 ke liye 13245.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me pehla sawaal hai "agar koi bada number na ho to?" (yahan: `-1` print karo), aur doosra "`n` kitna bada ho sakta hai?" (yahan: `10^18`, to 64-bit). Teesra, jo aksar bhool jaate hain: "kya digits repeat ho sakte hain?" Haan, aur ye code ke do comparisons badal deta hai.

Statement ko uske **key parts** me todte hain:

- Hum `n` ke **digits** ka kram badalte hain, har digit kitni baar aata hai ye rakhte hue.
- Hume `n` se **strictly bada** number chahiye, aur unme se **sabse chhota**.
- Agar koi arrangement badi nahi, to jawab `-1` hai.
- Jawab me **utne hi digits** hain, to numbers compare karna digit strings ko dictionary order me compare karne jaisa hi hai.
- `10^4` tak numbers, har ek 19 tak digits ka.

Koi bhi logic se pehle, un functions ka dhaancha likhte hain jinhe hum bharenge:

```cpp
bool nextPerm(string& d) {
    // 1. pivot p: first digit from the right with d[p] < d[p + 1]; none -> return false
    // 2. partner q: the rightmost digit bigger than d[p]
    // 3. swap d[p] and d[q], then reverse d[p + 1 ..]
}

long long nextBigger(long long n) {
    // digits of n -> nextPerm -> back to a number, or -1
}
```

`nextPerm` ka vaada: "**`d` ko dictionary order ki agli arrangement me badlo, ya batao ki aisi koi nahi.**" Kyunki jawab me `n` jitne digits hain, "digit string ki agli arrangement" aur "same digits waala sabse chhota bada number" ek hi cheez hain.

### Input ke baare me sawaal

- Kya `n` ka ek digit ho sakta hai? **Haan.** Tab jawab `-1` hai.
- Kya digits repeat ho sakte hain? **Haan**, jaise `115` ya `1000000000000000000`.
- Kya `n` me zeros ho sakte hain? **Haan.** Par wo kabhi 0 se shuru nahi hota.
- `n` kitna bada hai? **`10^18` tak**: ise 64-bit integer chahiye.
- Kitne numbers? **`10^4` tak.**

### Output ke baare me sawaal

- Kya jawab `10^18` se bada ho sakta hai? **Nahi.** Khud `10^18` ka jawab `-1` hai, aur har doosre `n` me zyada se zyada 18 digits hain, to uske jawab me bhi.
- Kya jawab me leading zero ho sakta hai? **Nahi.** Same lambai ka bada number `n` ke pehle digit jitne ya usse bade digit se shuru hota hai.
- Kya ye `int` me fit hota hai? **Nahi.** `2147483647` ka hi jawab `2147483674` hai.
- Har number ke liye ek line? **Haan.**

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ka jawab haath se nikaalo, phir poochho ki humne kaunsa niyam maana.

```text
1432  ->  2134
```

**Kyun ye example?** Ye pehla sample hai, aur ye teeno kadam dikhata hai. Tail `432` pehle se jitni badi ho sakti hai utni hai (wo neeche jaati hai), to sirf tail badal kar number bada nahi kar sakte. Hume `1` badalna hoga. Kisme? Tail ke us sabse chhote digit me jo 1 se bada hai, yaani 2. Phir baaki, `1 3 4`, jitna chhota ho sake hona chahiye: `134`. Jawab `2134`.

```text
4321  ->  -1
```

**Kyun ye example?** Iske digits left se right poore raaste **neeche** jaate hain. Ye in digits ki sabse badi arrangement hai, to kuch bada nahi. Program ko ye pakadna chahiye aur `-1` print karna chahiye, koi aur number nahi.

```text
115  ->  151,   1221  ->  2112
```

**Kyun ye example?** Repeat digits. `115` me dono 1s barabar hain: unhe swap karne se number nahi badlega, to wo "bada" nahi hoga. `1221` me pivot pehla 1 hai aur tail `2 2 1` hai; do 2s saathi ban sakte hain aur ek 1 jo **nahi** banna chahiye. Barabar digits hi wo jagah hain jahan comparisons `>=` aur `<=` maayne rakhte hain.

Kuch observations:

- Digits ko **right** se padho. Jab tak har digit apne right waale se kam se kam barabar hai, jo hissa humne padha wo **non-increasing** kram me hai: ye un digits ki **sabse badi** sambhav arrangement hai.
- To aakhri digits khud se kuch bada nahi ban sakte. Right se pehli jagah jahan number **badh sakta** hai, wo pehla digit hai jo apne theek baad waale digit se **chhota** hai. Ise **pivot** kaho.
- Pivot se aur left ka digit badalne se bhi number bada hota, par kaafi zyada. Jitna ho sake **right** ka digit badalna sabse chhoti badhat deta hai.
- Agar **koi** pivot nahi, to poora number non-increasing hai: sabse badi arrangement. Jawab `-1`.

### Brute force

Sabse seedha idea: `n + 1` se upar gino, aur har number ke liye check karo ki uske sorted digits `n` ke sorted digits ke barabar hain ya nahi. Pehle match par ruko, ya agli das ki ghaat par (tab koi nahi).

```python
key = sorted(str(n))
m = n + 1
while m < 10 ** len(str(n)) and sorted(str(m)) != key:
    m += 1
answer = m if m < 10 ** len(str(n)) else -1
```

Ye sahi hai, aur chhote `n` ke liye theek hai. Par jawab kitna door ho sakta hai? `n = 199999999999999999` (ek 1 aur satrah 9s) ke liye jawab `919999999999999999` hai, lagbhag `7.2 · 10^17` kadam door. Aur har `-1` jawab ke liye hume agli das ki ghaat tak poora chalna padta hai. Ek second me ek arab checks par bhi ye saalon ka kaam hai. Hume jawab **banana** hai, dhoondhna nahi.

### Optimal

Observations teen kadam dete hain. Maan lo `d` `n` ke digits hain, `d[0]` sabse left.

**Kadam 1, pivot.** `p` ko aakhri se pehle waale digit se left ki taraf chalao jab tak `d[p] >= d[p + 1]`. Jahan ye rukta hai, wahan `d[p] < d[p + 1]`: wahi pivot hai. Agar `p` left sire se gir jaaye, to koi pivot nahi.

```python
p = len(d) - 2
while p >= 0 and d[p] >= d[p + 1]:
    p -= 1
if p < 0:
    return False
```

**Kadam 2, saathi.** `p` par digit ko badhna hai, par jitna kam ho sake: use **tail ka wo sabse chhota digit banna hai jo `d[p]` se bada ho**. Tail `d[p + 1 ..]` non-increasing hai, to right jaate hue uske digits chhote hote jaate hain. To `d[p]` se bada sabse chhota digit `d[p]` se bada **sabse right** digit hai. `q` ko right sire se left ki taraf chalao jab tak `d[q] <= d[p]`.

```python
q = len(d) - 1
while d[q] <= d[p]:
    q -= 1
```

Ye loop hamesha tail ke andar rukta hai, kyunki wahan `d[p + 1] > d[p]` hai.

**Kadam 3, swap aur ulta.** `d[p]` aur `d[q]` swap karo. Ab position `p` par sahi naya digit hai, aur number pehle se bada hai. `p` ke baad sab kuch ab jitna **chhota** ho sake hona chahiye: uske digits badhte kram me. Aur yahan mazedaar baat: swap ke baad tail **ab bhi non-increasing** hai (neeche dekhenge kyun), to use badhta banana bas ek **reverse** hai.

```python
d[p], d[q] = d[q], d[p]
d[p + 1:] = reversed(d[p + 1:])
```

Swap ke baad tail ab bhi non-increasing kyun hai? Swap se pehle `q` ke right ka har digit `<= d[p]` hai (isi wajah se `q` wahan ruka), aur tail me `q` ke left ka har digit `>= d[q]` hai. Hum purana `d[p]` position `q` par rakhte hain. Ye `d[q]` se chhota hai, to tail me apne left ke sab se `<=` hai, aur apne right ke sab se `>=`. To kram bana rehta hai.

Nateeja `n` se bada **sabse chhota** number kyun hai? In digits waala koi bhi bada number `n` se pehli baar kisi position par alag hoga. Wo `p` ke right nahi ho sakti: tail pehle se apne digits ki sabse badi arrangement hai. Agar wo `p` par hai, to `p` ka naya digit `d[p]` se bada aur tail se aaya hona chahiye; sabse chhota choice hamara saathi hai, aur phir sabse chhoti tail sorted waali hai, jo humne banayi. Agar wo `p` ke left hai, to wo number hamare se bada hai, kyunki hamara `p` ke left sab kuch waisa hi rakhta hai. To hamara sabse chhota hai.

Ye rahe poore functions:

```python
def next_perm(d):
    p = len(d) - 2
    while p >= 0 and d[p] >= d[p + 1]:
        p -= 1
    if p < 0:
        return False
    q = len(d) - 1
    while d[q] <= d[p]:
        q -= 1
    d[p], d[q] = d[q], d[p]
    d[p + 1:] = reversed(d[p + 1:])
    return True


def next_bigger(n):
    d = list(str(n))
    if not next_perm(d):
        return -1
    return int("".join(d))
```

Chalo pehle sample par haath se chalate hain.

```text
n = 1432    d = 1 4 3 2
  pivot:   p=2: 3 >= 2, go left;  p=1: 4 >= 3, go left;  p=0: 1 < 4, stop.  p = 0 (digit 1)
  partner: q=3: 2 > 1, stop.  q = 3 (digit 2)
  swap:    2 4 3 1
  reverse d[1..] = 4 3 1  ->  1 3 4
  result   2 1 3 4  = 2134

n = 4321    d = 4 3 2 1
  pivot:   3 >= 2... 4 >= 3: p becomes -1.  no pivot  ->  -1

n = 115     d = 1 1 5
  pivot:   p=1: 1 < 5, stop.  p = 1
  partner: q=2: 5 > 1, stop.  q = 2
  swap:    1 5 1,  reverse d[2..] = 1  ->  151

n = 12543   d = 1 2 5 4 3
  pivot:   p=3: 4 >= 3;  p=2: 5 >= 4;  p=1: 2 < 5, stop.  p = 1 (digit 2)
  partner: q=4: 3 > 2, stop.  q = 4 (digit 3)
  swap:    1 3 5 4 2,  reverse d[2..] = 5 4 2  ->  2 4 5
  result   1 3 2 4 5 = 13245
```

Ab `1432` ke kadam ek baar aur, dheere se:

1. `p = 2` se shuru: kya `3 >= 2`? Haan, tail `3 2` neeche jaati hai, chalte raho.
2. `p = 1`: kya `4 >= 3`? Haan, tail `4 3 2` neeche jaati hai.
3. `p = 0`: kya `1 >= 4`? Nahi. Pivot `1` hai. Tail `4 3 2` `2 3 4` ki sabse badi arrangement hai, to sirf `1` badal sakta hai.
4. Right se: `2 <= 1`? Nahi, to `q = 3`. Digit 2 1 ke upar tail ka sabse chhota digit hai.
5. Swap: `2 4 3 1`. Tail `4 3 1` ab bhi neeche jaati hai.
6. Tail ulti karo: `1 3 4`. Number `2134` 2 se shuru hone waala pehla number hai.

> **Note:** Tail ulti karna wo kadam hai jo log bhoolte hain. Uske bina `1432` `2431` ban jaata hai: bada, aur sahi digits ke saath, par **sabse chhota** bada nahi. Swap ke baad number pehle hi sahi tarah shuru hota hai; reverse baaki ko jitna ho sake chhota banata hai.

Barabar digits waala example `1221` check karte hain, jisme dono comparisons sahi hone chahiye:

```text
d = 1 2 2 1
  pivot:   p=2: 2 >= 1;  p=1: 2 >= 2 (equal, keep going);  p=0: 1 < 2, stop.  p = 0
  partner: q=3: 1 <= 1 (equal, keep going);  q=2: 2 > 1, stop.  q = 2
  swap:    2 2 1 1,  reverse d[1..] = 2 1 1  ->  1 1 2
  result   2 1 1 2 = 2112
```

Dono barabariyon ke upar se kadam badhana pada. Pivot scan me jodi `2 2` aisi jagah nahi jahan number badh sake, to `>=` chalta rehta hai. Partner scan me aakhri `1` pivot `1` se bada nahi, to `<=` chalta rehta hai. Strict comparisons ke saath code theek inhi cases par tootta hai, jaise hum dekhenge.

Zeros ko kisi khaas dhyaan ki zaroorat nahi, aur ye dekhna kaam ka hai kyun. `120` lo: pivot scan `2 >= 0` dekhta hai, phir `1 < 2`, to pivot `1` hai. Right se saathi: `0 <= 1`, chhodo; `2 > 1`, ruko. Swap: `2 1 0`; tail `1 0` ulti karke `0 1`: `201`. Ab `210`: `1 >= 0` aur `2 >= 1`, koi pivot nahi, `-1`. Aur `100`: `0 >= 0`, `1 >= 0`, koi pivot nahi, `-1`. Zero tail me ja sakta hai, par kabhi aage nahi pahunch sakta, kyunki aage ka digit sirf badhta hai.

Door waala case `199999999999999999` teen kadamon ke liye aasaan hai, jabki upar ginne ke liye bekaar. Satrah 9s ki tail non-increasing hai, to pivot aage ka `1` hai. Saathi aakhri 9 hai. Swap: `9` phir solah 9s aur ek `1`. Tail ulti karo, jo `1` ko pehle rakhti hai: `919999999999999999`. Teen chhote loops lagbhag `7.2 · 10^17` kadam ki ginti ki jagah le lete hain.

Isi baat ko kehne ka ek **recursive** tareeka bhi hai, jo is chapter me achha baithta hai. `next(d, i)` ko aise socho: "suffix `d[i..]` ko uski agli arrangement me badlo, agar hai". Suffix `d[i..]` ki agli arrangement hai agar uski apni tail `d[i + 1..]` ki hai: tab sirf tail badlo aur `d[i]` rakho. Agar tail ki koi nahi (wo non-increasing hai), to khud `d[i]` ko badhna hoga:

```python
def next_rec(d, i):
    if i == len(d) - 1:
        return False
    if next_rec(d, i + 1):
        return True
    if d[i] >= d[i + 1]:
        return False
    q = len(d) - 1
    while d[q] <= d[i]:
        q -= 1
    d[i], d[q] = d[q], d[i]
    d[i + 1:] = reversed(d[i + 1:])
    return True
```

Base case ek digit ka suffix hai, jiski kabhi agli arrangement nahi hoti. Bharose ki chhalaang `i + 1` par call hai. Jab wo fail hoti hai, tail non-increasing hai, aur `d[i]` theek tab pivot hai jab wo `d[i + 1]` se chhota ho. Ye wahi algorithm hai: sabse gehra frame jo safal hota hai wahi pivot hai. Loop version bas us frame ko seedha dhoondhta hai, right se scan karke, neeche jaakar wapas aane ki jagah.

Ye chapter ke baaki hisse se kaise judta hai? Ye theek lesson ka **next permutation** kadam hai, letters ki jagah digits par. Aur ye wahi list chalta hai jo arrangements problem dictionary order me print karti hai: sorted digits se shuru karke baar-baar `nextPerm` call karna har alag arrangement ek baar dekhta hai, repeats ko wahi `>=` aur `<=` sambhalte hain.

Digits `1 2 2 3` par, sorted kram se shuru karke, baar-baar calls aise dikhti hain. Har arrow `nextPerm` ki ek call hai; har kadam ka pivot wo digit hai jo left se pehle badalta hai:

```text
1223 -> 1232 -> 1322 -> 2123 -> 2132 -> 2213 -> 2231 -> 2312 -> 2321 -> 3122 -> 3212 -> 3221 -> (false)
```

Ye 12 numbers hain, theek `4! / 2! = 12`, har ek ek baar, badhte kram me, aur aakhri call kehti hai "aur nahi". To `n = 2231` ka jawab is list ka agla, `2312`, hai, aur `3221` ka jawab `-1`. Kadam `1322 -> 2123` dekho: pivot aage ka `1` hai, swap ke baad tail `3 2 2` ulti hokar `2 2 3` banti hai, ek badi chhalaang jise upar ginne me 801 kadam lagte.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: `-1` ki jagah ghooma hua number print karna.** C++ ka `next_permutation` sabse badi arrangement par `false` lautata hai, par range ko sabse chhoti arrangement me **badal** bhi deta hai (sab ulta kar deta hai). Jo code return value ko nazarandaaz kare, ya haath se likha version jo pivot na milne par poora number ulta kare, wo `4321` ke liye `1234` print karta hai, aur `210` ke liye `12` (digits `012`). **Sabak: "koi agli arrangement nahi" apne aap me ek jawab hai. Number banane se pehle iska check karo.**

**Galat mod 2: `int`.** Java me `n` ko `nextInt()` se padhna `2147483647` se upar ke har `n` par exception phenkta hai, aur khud `n = 2147483647` ka jawab `2147483674` hai, jo fit nahi hota. **Sabak: `10^18` ko `long` / `long long` chahiye. JavaScript me `number` `2^53` ke upar exact nahi, to seedha digit string par kaam karo.**

**Galat mod 3: left se pehle bade digit se swap.** Tail ko left se scan karna **sabse badi** chhalaang dhoondhta hai, sabse chhoti nahi:

```cpp
int q = p + 1;
while (d[q] <= d[p]) q++;
```

`1432` ke liye 1 se bada pehla tail digit 4 hai, jo `4` + ulta `132` = `4231` deta hai. Ye `n` se bada hai, par agla nahi. **Sabak: tail non-increasing hai, to sabse chhota bada digit aakhri hai, right se mila hua.**

**Galat mod 4: strict comparisons.** Pivot scan me `d[p] > d[p + 1]` ke saath `1221` barabar jodi `2 2` par ruk jaata hai aur doosre 2 ko pivot maanta hai; phir koi tail digit usse bada nahi, aur partner scan aakhir se bahar bhaag jaata hai. Partner scan me `d[q] < d[p]` ke saath `1221` ka saathi aakhri `1` ban jaata hai, pivot ke barabar; barabar digits swap karne se kuch nahi badalta, aur tail ulti karne se `1122` aata hai, jo `n` se **chhota** hai. **Sabak: pivot apne right padosi se strictly chhota hai, aur saathi pivot se strictly bada; to jo loops digits ke upar se kadam badhate hain unhe `>=` aur `<=` use karna chahiye.**

**Galat mod 5: upar ginna.** Brute force: sahi, aur `199999999999999999` ke liye bekaar. **Sabak: jab farak `10^17` ho sakta hai, jawab seedha banao.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `n` 64-bit number ki tarah padha jaata hai? Haan.
- Kya hum `n` ke digits library se (`to_string`, `Long.toString`, `str`) nikaalte hain, 10 se bhaag dekar ulte digits paane ki jagah? Haan: scans ko `d[0]` sabse left digit chahiye.
- Kya pivot scan `>=` use karta hai aur `p < 0` par rukta hai? Haan.
- Kya pivot na milne par hum `-1` lautate hain (aur number nahi banate)? Haan.
- Kya partner scan **right** se chalta hai aur `<=` use karta hai? Haan.
- Kya hum sirf `d[p + 1 ..]` ulta karte hain, poora number nahi? Haan.
- Kya har number ke liye ek line, sab aakhir me, print karte hain? Haan.

Kuch language notes. C++ me `next_permutation` kadam 1 se 3 ek call me kar deta, par yahan hum `nextPerm` khud likhte hain (aur apne function ko kabhi `next` naam nahi dete, kyunki `std::next` maujood hai); `to_string` aur `stoll` number aur uske digits ke beech badalte hain. Java me koi library next permutation nahi, to hum teen kadam ek `char[]` par likhte hain, reverse ke liye do indices ke chhote loop ke saath, aur `Long.toString` aur `Long.parseLong` use karte hain. C me `%lld` ke saath `sprintf` digits deta hai aur hum number digit dar digit dobara banate hain. JavaScript me hum input ko kabhi `Number` me nahi badalte: string ko digit characters me todte hain, unhe characters ki tarah compare karte hain (`'0' < '9'` kaam karta hai), aur wapas jodte hain. Python me integers ki koi seema nahi, to sirf logic galat ho sakta hai.

Agar tum contest me C++ likhte ho, to aam taur par apne function ki jagah library use karoge, aur ye jaanna kaam ka hai ki wo theek kaise bartaav karti hai:

```cpp
string d = to_string(n);
if (next_permutation(d.begin(), d.end())) answer = stoll(d);
else answer = -1;
```

`next_permutation` `true` lautata hai aur `d` ko agli arrangement me badalta hai, ya `false` lautata hai aur `d` ko **sabse chhoti** arrangement me badalta hai. Uske charon taraf ka `if` hi galat mod 1 ko rokta hai. Ye repeat digits ko bhi sahi sambhalta hai, kyunki andar wahi `>=` aur `<=` logic use karta hai. Ise ek baar haath se likhna, jaise yahan, phir bhi ye yaad rakhne ka sabse achha tareeka hai ki ye kyun kaam karta hai, aur Java me tumhare paas koi chaara nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam dar kadam dekhte hain: har number ka pivot aur uska saathi, tail ka ulta hona, aur bina pivot waala case.

[[visual:next-bigger-dry-run]]

### Time complexity kya hai?

Har scan aur reverse zyada se zyada `d` digits chalte hain, jahan `d ≤ 19`. To har number ki keemat `O(d)` hai, kuch darjan kadam, aur saare `10^4` numbers milkar ek million se kaafi kam kadam lete hain. Time complexity `O(t · d)` hai. Upar ginna ek akele number ke liye `10^17` ya zyada kadam le sakta hai.

### Space complexity kya hai?

Sirf ek number ke digits: `O(d)`.

### Dilchasp observations

- Jawab `-1` **theek** tab hai jab digits left se right non-increasing hon; iska jaldi check ek achha pehla test hai.
- Sorted digits se baar-baar `nextPerm` call karna har alag arrangement dictionary order me list karta hai, digits repeat hone par bhi bina repeats ke. Ye is chapter ki arrangements problem ka ek aur hal hai, bina recursion ke.
- Saari arrangements par pivot aam taur par right sire ke paas hota hai: average me kaam kuch hi kadam hai, chahe ek call `O(d)` le sake.
- Ulti samasya, `n` se **chhota sabse bada number**, wahi kadam har comparison palat kar use karti hai (C++ me ye `prev_permutation` hai). Wahan leading zero **aa sakta** hai, to pehla digit check karna padta hai.
- Wahi teen kadam kisi bhi list par kaam karte hain jise compare kar sako: letters, numbers, words bhi.
- Pivot wahi jagah bhi hai jahan jawab aur `n` pehli baar alag hote hain. Uske left sab kuch waisa hi copy hota hai, isliye pivot right sire ke paas ho to jawab `n` ke kareeb rehta hai, aur pivot aage ke paas ho to door koodta hai.
- Humne ise test kaise kiya? Teen tarah se. Pehla, 5 digits tak ke har number par brute force, jo har pivot position, har repeat pattern aur har `-1` check karta hai. Doosra, round trip: 6-digit number ke sorted digits se shuru karke `nextPerm` ko tab tak call karna jab tak wo false na lautaye, theek utne numbers dekhe jitne multinomial formula kehta hai, sab alag aur badhte hue. Teesra, bade cases haath se: `10^18`, atharah 9s, aur `199999999999999999`.

### Aam galtiyan

- `-1` ki jagah ghooma hua sabse chhota number print karna.
- `n` padhna ya jawab banana `int` me.
- JavaScript me `Number` me badalna aur `2^53` ke upar digits kho dena.
- Saathi left se dhoondhna, jo sabse bada bada digit deta hai.
- Scans me strict `>` ya `<`, jo barabar digits par toot jaate hain.
- Reverse bhool jaana, ya poora number ulta karna.
- C++ me apne function ko `next` naam dena.
- Loop me `n % 10` se digits nikaalna aur bhool jaana ki wo right se left aate hain, to pivot scan ulte number par chalta hai.

### Hamare tests kaunse edge cases check karte hain

Ek digit; do digits dono tarah; do barabar digits; zero ke saath `120`, `210`, `102`, `201`; chhoti aur lambi tails; bahut barabar digits jaise `122333` aur `333221`; aisa saathi jo pehla bada digit nahi (`59876`); saare barabar digits waale numbers; 1 ke baad zeros (`10`, `100`, `1000`, `10^18`); `int` seema ke aas-paas `2147483647` aur `2147483648`; atharah 9s; `199999999999999999`, jiska jawab door hai; aur 19 tak digits ke `10^4` numbers waali files, kai lambi non-increasing tails ya bina jawab ke.

### Interview follow-ups

- "Same digits waala **pichhla** (sabse bada chhota) number dhoondho." Comparisons palto; leading zero ka dhyaan rakho.
- "`k`-va agla number dhoondho." Chhote `k` ke liye `nextPerm` ko `k` baar call karo. Bade `k` ke liye digits ka rank nikaalo, `k` jodo, aur unrank karo, multinomials ke size ke blocks ke saath kyunki digits repeat hote hain.
- "Jawab **even** bhi hona chahiye." Agli arrangements tab tak banao jab tak aakhri digit even na ho, ya socho ki kaunsa digit number khatam kar sakta hai.
- "Input `10^5` numbers ki ek list hai, aur tumhe list ki agli arrangement chahiye." Wahi teen kadam `O(n)` me.
- "In digits waale kitne numbers `n` se bade hain?" Ye kul arrangements minus `n` ka rank hai, is chapter ki rank problem se.
- "`10^5` sawaalon ka jawab do, har ek `10^5` digits tak ka number." Idea me kuch nahi badalta: do scans aur ek reverse, lambai me linear. Numbers strings ki tarah padho, kyunki wo kisi integer type me fit nahi hote.
- "Kya agla bada number zyada se zyada `2 · n` hai?" Pehle use banao, phir compare karo; 18-digit numbers ke liye barabar lambai ki strings ki tarah compare karo, ya 64-bit numbers ki tarah, kyunki `2 · 10^18` ab bhi signed 64-bit integer me fit hota hai.

**Reflection ek naye idea ko purane se jodta hai: odometer pehle sabse right pahiya ghumata hai aur left me tabhi carry karta hai jab wo pahiya apni seema par ho; next permutation bhi yahi karta hai, sabse right wo jagah dhoondhta hai jo abhi seema par nahi, use sabse kam badhata hai, aur uske right sab kuch sabse kam par reset kar deta hai.**
