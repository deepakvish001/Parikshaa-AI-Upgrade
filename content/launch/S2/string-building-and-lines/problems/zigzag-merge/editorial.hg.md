## Samasya

**Hume do words `a` aur `b` milte hain. `a[0] b[0] a[1] b[1] ...` banana hai jab tak dono words me letters hain, aur phir lambe word ka baaki hissa jodna hai, ek function `zigzagMerge(a, b)` ke andar. Words bahut lambe ho sakte hain, isliye jawab bina baar-baar copy kiye banana hai.**

```text
Input              Output
2                  raimyaan
riya aman          dkeavvya
dev kavya
```

`riya` aur `aman` dono me 4 letters hain, to jawab chaar jodiyan hain: `ra`, `im`, `ya`, `an`. `dev` me 3 letters hain aur `kavya` me 5. Teen jodiyon, `dk`, `ea`, `vv`, ke baad `dev` khatam ho jaata hai, aur `kavya` ke aakhri do letters, `ya`, end me jaate hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab do inputs ek saath chalaye jaate hain, to pehla sawaal hai: jab ek doosre se pehle khatam ho jaaye tab kya hota hai? Ye samasya usi sawaal me rehti hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **jode** milte hain. Har joda ek line par **do words** `a` aur `b` hai.
- Jawab `a` ke ek letter se shuru hota hai, phir `b` ka ek letter, phir `a` ka agla letter, aur aise hi. Har jodi me **`a` hamesha pehle** aata hai.
- Jodiyan **sirf tab tak** chalti hain **jab tak dono words me us index par letter ho**.
- Jab **chhota** word khatam ho jaata hai, to **lambe word ka baaki hissa**, kram se, end me judta hai.
- Words **lambe** ho sakte hain: sab milakar `8·10^5` letters tak. Jawab kaise banate hain, ye utna hi zaroori hai jitna ki kya banate hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string zigzagMerge(const string& a, const string& b) {
    string r;
    // pairs: a[i], b[i] while both words have index i
    // then: the rest of the longer word
    return r;
}
```

Loops abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do words), bahar kya aata hai (ek word, dono jitna lamba), aur ye ki kaam ke do hisse hain: jodiyan, aur baaki hissa.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi.** Har word me kam se kam 1 letter hai.
- Kya dono words ki lambai barabar ho sakti hai? **Haan.** Tab jodiyon ke baad kuch nahi bachta.
- Kya `a` lamba ho sakta hai? **Haan.** Kya `b`? **Haan.** Dono sambhaalne hain.
- Kaunse letters? **Sirf lowercase** `a` se `z`. Word ke andar spaces nahi, isliye word-dar-word padhna surakshit hai.
- Kitne lambe? **Ek word me lagbhag `8·10^5` letters ho sakte hain**, agar doosre me 1 ho.

### Output ke baare me sawaal

- Jawab kitna lamba hai? **Theek `len(a) + len(b)`**. Dono words ka har letter ek baar use hota hai, aur kuch extra nahi judta. Ye ek muft sanity check hai.
- Har jawab ek line par, jodon ke kram me.

### Speed ke baare me sawaal

- Kya jawab ek-ek letter karke banana theek hai? **Haan, agar letter jodne se string copy na ho.**
- String copy kya karta hai? Java me `String` par `r += c`. C++ me `r = r + c`. Dono har baar sab kuch lekar ek **nayi** string banate hain.

> **Note:** "Theek `len(a) + len(b)` letters" ek aisa check hai jo tum har example par aankh se kar sakte ho. Agar jawab chhota hai, to baaki hissa kho gaya. Agar lamba hai, to kuch do baar jud gaya.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
riya  aman     ->  raimyaan
```

**Kyun ye example?** Aasan case: barabar lambai. Ye jodi ke andar ka kram dikhata hai (`a` pehle) aur ye ki koi baaki hissa nahi judta.

```text
dev   kavya    ->  dkeavvya
```

**Kyun ye example?** `b` lamba hai. Jodiyon ke baad baaki hissa `b` se aata hai. Jo hal baaki hissa hamesha `a` se leta hai, wo `ya` kho deta hai.

```text
sonu  m        ->  smonu
```

**Kyun ye example?** `a` lamba hai, aur `b` me sirf ek letter hai. Bas ek jodi hai, `sm`, aur jawab ka lagbhag poora hissa baaki wala `onu` hai.

```text
abc   xyz      ->  axbycz
```

**Kyun ye example?** Dono words me alag letters har position ko dekhna aasan banate hain. Agar tum `xaybzc` print karo, to tumne har jodi me `b` pehle rakha.

Hum haath se chalane ke liye `dev kavya` lenge. Isme jodiyan bhi hain aur baaki hissa bhi, aur baaki hissa doosre word se aata hai, jahan zyada galtiyan hoti hain.

Kuch observations:

- `m` ko **chhote** word ki lambai maano. Jodiyan dono words ke index `0` se `m - 1` tak use karti hain, usse zyada nahi.
- Jodiyon ke baad kam se kam ek word khatam ho chuka hota hai. Doosre word me index `m` se uske end tak ke letters bache hote hain.
- Agar hum "`a` ka baaki `m` se" **aur** "`b` ka baaki `m` se" dono jodein, to unme se ek khaali hai (ya dono, jab lambai barabar ho). To lambe word ko chunne ke liye `if` ki bhi zaroorat nahi.
- Har letter theek ek baar judta hai, isliye kaam jawab ki lambai jitna hai. Isse kam nahi ho sakta, kyunki jawab print to karna hi hai.

### Brute force

Pehla idea: ek index `i` ko `0` se **lambe** word ki lambai tak chalao. Har `i` par, agar `a` abhi lamba hai to `a[i]` jodo, phir agar `b` abhi lamba hai to `b[i]` jodo.

```python
parts = []
for i in range(max(len(a), len(b))):
    if i < len(a):
        parts.append(a[i])
    if i < len(b):
        parts.append(b[i])
answer = "".join(parts)
```

Chalo ise `dev kavya` par chalate hain, index 0 se shuru karke. `i = 0`: `d` jodo, `k` jodo. `i = 1`: `e` jodo, `a` jodo. `i = 2`: `v` jodo, `v` jodo. `i = 3`: `dev` me index 3 nahi hai, to sirf `y`. `i = 4`: sirf `a`. Jawab hai `dkeavvya`.

Ye sahi hai, aur iski speed bhi theek hai: lambe word ke har index ke liye ek step. To aage kyun dekhein? Do wajah. Pehli, ye har index par do sawaal poochhta hai, lambe baaki hisse me bhi jahan jawab hamesha ek hi hota hai. Doosri, ye samasya ki shakal chhupa deta hai: "jodiyan, phir baaki hissa". Jab ye shakal dikhti hai, to code chhota ho jaata hai aur baaki hissa ek simple step ban jaata hai.

Par dono ideas ke liye ek bada jaal intezaar kar raha hai, aur wo logic me nahi hai. Wo hai ki **letter kaise jodte hain**.

#### Banane ka jaal

Yahan wahi brute force Java me hai, jaise bahut log pehli baar likhte hain:

```java
String r = "";
for (int i = 0; i < Math.max(a.length(), b.length()); i++) {
    if (i < a.length()) r += a.charAt(i);
    if (i < b.length()) r += b.charAt(i);
}
```

Logic sahi hai. Par Java ki `String` kabhi badal nahi sakti. To `r += c` ek **nayi** String banata hai: poora `r` copy karta hai, `c` jodta hai, aur purani ko phenk deta hai. Jab `r` me 10 letters hain, ek `+=` 10 copy karta hai. Jab 500000 letters hain, ek `+=` 500000 copy karta hai.

Ab `L` letters ke jawab ke liye copies gino: `1 + 2 + 3 + ... + L`, lagbhag `L * L / 2`. `L = 800000` ke liye ye lagbhag `3.2·10^11` copied characters hain. Tez machine ko bhi kai seconds chahiye, time limit se kahin zyada. Jawab sahi hai aur program phir bhi fail hota hai.

Iska ilaaj is chapter ki seekh hai: aise buffer me banao jo **end par** badhta hai.

- Java me: ek `StringBuilder`. `sb.append(c)` `c` ko end me jodta hai, aksar bina kisi copy ke. End me `sb.toString()` ek baar String deta hai.
- C++ me: `r += c` (ya `r.push_back(c)`) usi string ke end me jodta hai. Par `r = r + c` pehle nayi string banata hai, aur wo sab kuch copy karta hai, bilkul Java jaisa.
- Python me: local string par `r += c` CPython me aksar tez hota hai, par surakshit aadat hai tukde ek list me jama karna aur ek baar `"".join` karna.

> **Note:** Khatra khud `+` me nahi hai. Khatra us `+` me hai jo **loop ke andar** ek **badhti hui** string ki **nayi** copy banata hai. Do chhote words ek baar jodna theek hai. Ek lambe jawab me ek letter 800000 baar jodna theek nahi.

### Optimal

Chalo wo shakal likhte hain jo humne dhoondhi: jodiyan, phir baaki hissa.

1. `m = min(len(a), len(b))`.
2. `i` ko `0` se `m - 1` tak chalao: `a[i]` jodo, phir `b[i]` jodo.
3. `a` ko index `m` se end tak jodo. `b` ko index `m` se end tak jodo. Inme se kam se kam ek khaali hai.

```python
def zigzag_merge(a, b):
    m = min(len(a), len(b))
    r = ""
    for i in range(m):
        r += a[i]
        r += b[i]
    r += a[m:]
    r += b[m:]
    return r
```

C++ me baaki hissa hai `r += a.substr(m); r += b.substr(m);`, aur `r.reserve(a.size() + b.size())` poore jawab ke liye pehle se jagah bhi bana sakta hai. Java me ye hai `StringBuilder` par `r.append(a, m, a.length()); r.append(b, m, b.length());`, jo nayi string banaye bina string ka ek hissa jodta hai.

Chalo `dev kavya` par haath se chalate hain, index 0 se shuru karke:

- `m = min(3, 5) = 3`. `r` khaali hai.
- `i = 0`: `a[0] = d` jodo, phir `b[0] = k`. `r = "dk"`.
- `i = 1`: `e` jodo, phir `a`. `r = "dkea"`.
- `i = 2`: `v` jodo, phir `v`. `r = "dkeavv"`.
- Loop khatam: jodiyon ne index 0 se 2 tak use kiya.
- `a[3:]` khaali hai, to kuch nahi badalta.
- `b[3:]` hai `ya`. `r = "dkeavvya"`.

Jawab me 8 letters hain, aur `3 + 5 = 8`. Check pass hota hai.

Ab `riya aman`: `m = 4`, chaar jodiyan `raimyaan` deti hain, aur dono baaki hisse khaali hain. Aur `sonu m`: `m = 1`, ek jodi `sm` deti hai, `a[1:]` hai `onu`, aur `b[1:]` khaali hai, to `smonu`. Wahi teen steps teeno cases sambhaal lete hain, bina kisi `if` ke.

#### Teen galat mod

Chalo galtiyan jama karte hain, kyunki har ek asli aadat hai.

- **Chhote word par ruk jaana.** Jodi wala loop likhna, `riya aman` par test karna, `raimyaan` dekhna, aur ruk jaana bilkul natural hai. `dev kavya` par ye `dkeavv` print karta hai. **Seekh: jab do cheezon par ek saath chalo, to hamesha poochho ki ek ke khatam hone par kya bachta hai. Lambai ka check, `len(a) + len(b)`, ise turant pakad leta hai.**
- **Galat word ka baaki lena.** Kuch code sirf `a[m:]` jodta hai, kyunki "a pehla word hai". `sonu m` par ye sahi hai. `dev kavya` par ye khaali `a[3:]` jodta hai aur `ya` kho deta hai. Doosre log `if len(a) > len(b)` likhte hain aur phir dono branches ulat dete hain. **Seekh: dono baaki hisse jodne se chunaav hi khatam ho jaata hai, aur jo chunaav tum karte hi nahi wo galat nahi ho sakta.**
- **Java me String `+=` se banana.** Sahi jawab, bahut dheema, jaise upar gina. **Seekh: loop ke andar badhti string Java me `StringBuilder` me jaati hai aur C++ me `+=` se badhti hai.**

#### Saar

1. `m` chhoti lambai hai. Jodiyan hain `a[i] b[i]` jahan `i < m`, `a` pehle.
2. Phir `a[m:]` aur `b[m:]` jodo. Kam se kam ek khaali hai.
3. Badhte buffer me banao aur har jawab end me ek output string me print karo.

Pseudocode ki tarah:

```text
m = min(len(a), len(b))
r = empty buffer
for i = 0 .. m-1:
    append a[i]; append b[i]
append a[m .. end]; append b[m .. end]
return r
```

## Code likho

Agar examples aur pseudocode taiyaar hain, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `m` dono lambaiyon me **chhoti** wali hai? Haan.
- Kya har jodi `a[i]` ko `b[i]` se **pehle** jodti hai? Haan.
- Kya loop `m - 1` par rukta hai, taaki chhote word ke aage kabhi na padhe? Haan.
- Kya **dono** baaki hisse index `m` se jude? Haan.
- Kya jawab C++ me `+=` se aur Java me `StringBuilder` se bana, kabhi `r = r + c` ya String `+=` se nahi? Haan.
- Kya har jawab ek output buffer me jama hua aur ek baar print hua, `'\n'` ke saath, `endl` nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par step-by-step dekhte hain: `r` me judti har jodi, aur har jode ke end me baaki hissa.

[[visual:zigzag-merge-dry-run]]

### Time complexity kya hai?

`a` aur `b` ka har letter jawab me theek ek baar judta hai, aur `StringBuilder` ya C++ string ke end me ek letter jodna average me ek jaldi wala step hai. To ek joda `O(len(a) + len(b))` leta hai, aur saare jodon par Time complexity `O(total length)` hai, zyada se zyada `8·10^5` steps. Java String `+=` ke saath wahi code har letter ke liye jawab dobara copy karta, jo uski lambai ke square ki tarah badhta hai.

### Space complexity kya hai?

Ek jode ke jawab ke liye `O(len(a) + len(b))`, plus output buffer, jisme saare jawab hain: `O(total length)`.

### Dilchasp observations

- "Jodiyan, phir baaki hissa" ek pattern hai jo tumhe phir milega: S3 me do sorted lists ko jodne me bilkul yahi baaki hisse wala step hai.
- Dono baaki hisse jodna, jinme se ek khaali ho, ek chhota trick hai jo ek `if` hata deta hai. Kam branches matlab bug ke liye kam jagah.
- Jawab ki lambai shuru karne se pehle pata hai: `len(a) + len(b)`. Isse muft check milta hai, aur C++ me `reserve` ek baar me jagah bana deta hai.
- Dheema Java version **sahi** jawab deta hai. Program sahi hokar bhi fail ho sakta hai. Jab input bada ho, to speed bhi sahi hone ka hissa hai.

### Aam galtiyan

- Chhota word khatam hone par ruk jaana aur baaki hissa kho dena.
- `b` lamba ho tab bhi baaki hissa `a` se lena.
- Har jodi me `b[i]` ko `a[i]` se pehle rakhna.
- Lambe word ki lambai tak loop chalakar, bina check ke, chhote word ke end ke aage padhna.
- Java me String `+=` ya C++ me `r = r + c` se jawab banana, jo har baar poori string copy karta hai.
- `10^4` jodon ke loop me har jawab `endl` ya `System.out.println` se print karna.

### Hamare tests kaunse edge cases jaanchte hain

Ek letter wale words, barabar lambai, `a` bahut lamba, `b` bahut lamba, ek hi word do baar, ulte jode (`ab ba` aur `ba ab`), chhote words ke `10^4` jode, 1 aur 799999 letters ka ek joda, aur 400000 letters wale do words ka ek joda, jahan String `+=` ka time khatam ho jaata hai.

### Interview follow-ups

- "Teen words ko isi tarah jodo." Teen-teen ke liye `m` = sabse chhoti lambai lo, phir dono baaki hisson ko isi function se jodo.
- "Ek ki jagah `k` letters ek baar me jodo." Loop `k` ke blocks leta hai, aur baaki hisse wala step waisa hi rehta hai.
- "Agar `len(a)` pata ho to jod ko ulta karo." Jawab wapas padho: pehle `2m` letters baari-baari se hain, aur baaki lambe word ka hai.

### Related problems

`repeat-the-pattern` aur `join-with-commas` bhi loop me ek lambi string banate hain; `long-addition-strings` do digit strings par ek saath chalta hai aur use bhi ek ke chhota hone ko sambhaalna padta hai.

**Reflection naye idea ko purane se jodta hai: ek index se do words par chalna wahi do-arrays wala walk hai jo hum jaante hain, aur naya hissa ye hai ki jawab har baar copy karne ki jagah aise buffer me banao jo end par badhta hai.**
