## Samasya

**`m ≤ 3` wale har pair `m n` ke liye `A(m, n)` print karo, jahan `A(0, n) = n + 1`, `A(m, 0) = A(m − 1, 1)` aur `A(m, n) = A(m − 1, A(m, n − 1))`. Ise ek recursive function se likho jo teeno niyam theek waise hi follow kare.**

```text
Input    Output
2        4
1 2      5
0 4
```

`A(0, 4) = 4 + 1 = 5` seedha niyam 1 se aata hai. `A(1, 2)` me kuch calls lagti hain, aur neeche hum har ek ka peecha karenge.

Ye samasya chhoti dikhti hai: teen niyam aur do numbers. Par isme recursion ke do asli sawaal chhupe hain. **Calls ruki hi kyun**, jab doosra number upar kood sakta hai? Aur ek jawab ki **kitni mehnat aur kitne frames** lagte hain? Apne code par bharosa karne se pehle hum dono ka jawab denge.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ajeeb recursive definition me sabse zaroori sawaal input format ke nahi hote. Wo hote hain "kya ye khatam hota hai?", "ye kitna gehra jaata hai?" aur "ye kitni calls karta hai?".

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **pairs** `m n` milte hain, aur **har pair ka ek jawab** print karna hai.
- **Teen niyam** hain, aur kisi bhi pair par theek ek lagta hai:
  - `m = 0`: niyam 1, jawab `n + 1` hai. Yahi **akela base case** hai.
  - `m ≥ 1` aur `n = 0`: niyam 2, `A(m − 1, 1)` par jao.
  - `m ≥ 1` aur `n ≥ 1`: niyam 3, pehle `A(m, n − 1)` nikaalo, phir us value ko `A(m − 1, ...)` ke doosre number ki tarah use karo.
- `m` **zyada se zyada 3** hai, aur har jawab **zyada se zyada 4000** hai.
- Function **recursive** hona chahiye aur niyam theek follow kare. Hum se koi chalaak formula nahi maanga gaya; hum formulas phir bhi dhoondhenge, par sirf apna code jaanchne ke liye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int ackermann(int m, int n) {
    // rule 1: m == 0
    // rule 2: n == 0
    // rule 3: an inner call, then an outer call
}
```

Har line abhi nahi pata. Par ye pata hai ki ye do numbers leta hai, ek lautata hai, aur khud ko bulata hai, kabhi-kabhi do baar.

### Input ke baare me sawaal

- Kya `m` 0 ho sakta hai? **Haan**. Tab jawab bas `n + 1` hai.
- Kya `n` 0 ho sakta hai? **Haan**. Tab niyam 2 lagta hai (jab tak `m = 0` na ho).
- `m` kitna bada hai? **Zyada se zyada 3.** `m = 4` par jawab phat padte hain: `A(4, 1)` 65533 hai aur `A(4, 2)` me 19729 digits hain.
- `n` kitna bada hai? Ye `m` par nirbhar hai. Vaada `A(m, n) ≤ 4000` hai, to `m = 3` ke liye `n ≤ 8`, `m = 2` ke liye `n ≤ 1998`, aur `m = 1` ke liye `n ≤ 3998`.
- Kitne pairs? **1000 tak**, aur ek test ke saare jawab milakar zyada se zyada 6000.

### Output ke baare me sawaal

- Har line me ek number. Jawab hamesha kam se kam 1 hai, kyunki sabse chhoti value `A(0, 0) = 1` hai.
- Kya ye `int` me aata hai? **Haan**: zyada se zyada 4000.

### Recursion ke baare me sawaal

- Kya ye hamesha khatam hota hai? **Haan**, aur neeche hum ise saabit karenge. Ye saaf nahi dikhta.
- Stack kitna gehra jaata hai? **Lagbhag jawab jitna**: yahan zyada se zyada lagbhag 4000 frames, jo har language sambhal leti hai.
- Kitni calls? `m = 2` aur `m = 3` ke liye lagbhag `A²/2` calls, jahan `A` jawab hai. 4000 ke jawab ke liye ye lagbhag 8 million calls hain. Isiliye jawabon ka jod seemit hai.

> **Note:** Recursion wali samasya ki constraints aksar gehraai aur calls ke baare me hoti hain, input size ke baare me nahi. "`A(m, n) ≤ 4000`" output ka vaada lagta hai, par asal me ye vaada hai ki stack aur running time chhote rahenge.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
A(0, 4)  =  5
```

**Kyun ye example?** Ye base case hai. `m = 0` wali koi bhi call turant jawab deti hai. Baaki har call ko aakhir me aisi hi kisi call tak pahunchna hai.

```text
A(1, 0)  =  A(0, 1)  =  2
```

**Kyun ye example?** Ye niyam 2 ek baar lagata hai aur phir base case par aata hai. Ye dikhata hai ki `n = 0` base case nahi hai: ye bas chhote `m` par le jaata hai.

```text
A(1, 2)  =  A(0, A(1, 1))
         =  A(0, A(0, A(1, 0)))
         =  A(0, A(0, A(0, 1)))
         =  A(0, A(0, 2))
         =  A(0, 3)
         =  4
```

**Kyun ye example?** Ye teeno niyam use karta hai aur isme call ke andar call ke andar call hai. Ye itna chhota hai ki poora likh sakein, to haath se chalane aur call stack ke liye hum yahi lenge.

```text
A(2, 1)  =  A(1, A(2, 0))  =  A(1, A(1, 1))  =  A(1, 3)  =  5
```

**Kyun ye example?** Yahan doosra number **badhta** hai: hum `n = 1` se shuru karte hain aur jaldi hi `A(1, 3)` chahiye. Yahi wo example hai jo Rohan ko pareshaan karta hai.

Kuch observations:

- Kisi bhi `(m, n)` par theek ek niyam lagta hai, to function saaf define hai: kabhi chunna nahi padta.
- Niyam 3 **do** calls karta hai: andar wali `A(m, n − 1)` aur bahar wali `A(m − 1, inner)`. Bahar wali tabhi shuru ho sakti hai jab andar wali lautaa de, kyunki use uski value chahiye.
- Andar wali call me `m` wahi rehta hai aur `n` 1 ghatta hai. Bahar wali call me `m` 1 ghatta hai, par `n` bahut bada ho sakta hai.
- Sirf `m = 0` wali call kisi ko nahi bulati.

### Brute force

Sabse seedha idea wahi karna hai jo humne `A(1, 2)` ke liye kagaz par kiya: expression ko tab tak dobara likhte raho jab tak sirf ek number na bache. Kagaz par humne `A(0, A(0, A(1, 0)))` jaisi cheezein likhin. Iski shakal dekho: ye intezaar karte pehle numbers ki ek list hai, `0, 0, 1`, aur ek abhi ka doosra number `0`.

To hum intezaar karte pehle numbers ki ek list `pending` aur ek number `n` rakh sakte hain:

```python
pending = [m]
while pending:
    m = pending.pop()
    if m == 0:
        n = n + 1                      # rule 1
    elif n == 0:
        pending.append(m - 1)          # rule 2
        n = 1
    else:
        pending.append(m - 1)          # rule 3: the outer call waits
        pending.append(m)              # the inner call goes first
        n = n - 1
```

Jab list khaali ho jaaye, `n` jawab hai. Ye sahi hai, aur bilkul kagaz wala tareeka hai. Ye recursion jitna hi kaam karta hai, har call ka ek kadam. Par ise padhna aur sahi likhna mushkil hai: list haath se wo kaam kar rahi hai jo call stack muft me karta hai. Is brute force ki asli seekh yahi hai: **call stack intezaar karte kaam ki ek list hai, aur recursion computer ko ye list tumhare liye rakhne deta hai.**

### Optimal

Chalo niyam jaise hain waise likhte hain aur **leap of faith** lete hain. Maan lo `ackermann` har "chhote" pair ke liye pehle se kaam karta hai (chhota ka theek matlab hum abhi batayenge). Tab:

- **Base case (niyam 1):** `m == 0`. `n + 1` lautao.
- **Niyam 2:** `n == 0`. `ackermann(m − 1, 1)` lautao.
- **Niyam 3:** `inner = ackermann(m, n − 1)`, phir `ackermann(m − 1, inner)` lautao.

```python
def ackermann(m, n):
    if m == 0:
        return n + 1
    if n == 0:
        return ackermann(m - 1, 1)
    inner = ackermann(m, n - 1)
    return ackermann(m - 1, inner)
```

Chalo `A(1, 2)` par haath se chalate hain aur call stack banate hain. Har line ek frame hai; gehre frames andar khiske hue hain:

```text
A(1, 2)  rule 3: needs inner A(1, 1)
  A(1, 1)  rule 3: needs inner A(1, 0)
    A(1, 0)  rule 2: needs A(0, 1)
      A(0, 1)  base case, returns 2
    A(1, 0)  returns 2
  A(1, 1)  inner = 2, now needs A(0, 2)
    A(0, 2)  base case, returns 3
  A(1, 1)  returns 3
A(1, 2)  inner = 3, now needs A(0, 3)
  A(0, 3)  base case, returns 4
A(1, 2)  returns 4
```

Dekho niyam 3 me frame **do hisson** me kaam karta hai. Pehle wo andar wali call ka intezaar karta hai. Jab andar ki value wapas aati hai, wo doosri call, bahar wali, shuru karta hai aur phir intezaar karta hai. `A(1, 2)` ka frame poore samay stack par rehta hai.

> **Note:** Yahan sabse gehri jagah 4 frames hai: `A(1, 2)`, `A(1, 1)`, `A(1, 0)`, `A(0, 1)`. Aam taur par gehraai jawab ke saath badhti hai, khud `m` aur `n` ke saath nahi.

#### Ye khatam kyun hota hai?

Yahi Rohan ki chinta hai, aur iska asli jawab chahiye, "mere examples par chal gaya" nahi.

Aasan recursions me humne ek cheez jaanchi thi: **har call me koi number chhota hota hai**. Yahan koi akela number aisa nahi karta. Bahar wali call me `m` chhota hota hai par `n` badh sakta hai, aur andar wali call me `n` chhota hota hai par `m` wahi rehta hai.

Tarkeeb ye hai ki **pairs** ki tulna waise karo jaise dictionary shabdon ki karti hai: pehle `m` se, aur sirf `m` barabar ho tab `n` se. Is **dictionary order** me `(1, 999)`, `(2, 0)` se chhota hai, kyunki uska pehla number chhota hai, doosra kitna bhi bada ho. Ab har call jaancho:

- Niyam 2: `(m, 0)`, `(m − 1, 1)` ko bulata hai. Pehla number ghatta hai. **Chhota.**
- Niyam 3, andar: `(m, n)`, `(m, n − 1)` ko bulata hai. Pehla wahi, doosra ghatta hai. **Chhota.**
- Niyam 3, bahar: `(m, n)`, `(m − 1, kuch bhi)` ko bulata hai. Pehla number ghatta hai. **Chhota.**

To har call ek aise pair par hai jo dictionary order me chhota hai. Kya hum hamesha neeche ja sakte hain? `m` ko ek building ki manzilein aur `n` ko ek manzil ki seedhiyaan samjho. Ek manzil par tum sirf ginti ki seedhiyaan neeche utar sakte ho, kyunki `n` 0 se neeche nahi jaata. Jab tum neeche ki manzil par jaate ho, kisi bhi seedhi par utar sakte ho, bahut oonchi par bhi, par tumhare neeche sirf `m` manzilein hain. To ginti ke kadamon ke baad tum manzil 0 par ho, aur manzil 0 base case hai.

**Calls ki har chain ko khatam hona hi hai, to recursion khatam hota hai.** Isme bahut samay lag sakta hai (`m = 4` ke liye samay hosh udaane wala hai), par ye khatam hota hai. Sir sahi hain.

> **Note:** "Koi number chhota hota hai" rukne ki jaanch ka aasan roop hai. Aam roop hai "**input aise order me chhota hota hai jisme hamesha neeche nahi ja sakte**". Non-negative numbers ke pairs par dictionary order aisa hi order hai.

#### Closed forms, jaanch ke liye

Chalo `m = 0, 1, 2, 3` ke liye dhoondhte hain ki `A(m, n)` kya hai. Hum inhe code me use nahi karte; ye code ke jawab jaanchne dete hain.

- **`m = 0`:** `A(0, n) = n + 1`. Ye khud niyam hai.
- **`m = 1`:** `A(1, 0) = A(0, 1) = 2`, aur `A(1, n) = A(0, A(1, n − 1)) = A(1, n − 1) + 1`. 2 se shuru karo aur `n` baar 1 jodo: **`A(1, n) = n + 2`**.
- **`m = 2`:** `A(2, 0) = A(1, 1) = 3`, aur `A(2, n) = A(1, A(2, n − 1)) = A(2, n − 1) + 2`. 3 se shuru karo aur `n` baar 2 jodo: **`A(2, n) = 2n + 3`**.
- **`m = 3`:** `A(3, 0) = A(2, 1) = 5`, aur `A(3, n) = A(2, A(3, n − 1)) = 2 · A(3, n − 1) + 3`. `B(n) = A(3, n) + 3` likho: tab `B(0) = 8` aur `B(n) = 2 · B(n − 1)`, to `B(n) = 2^(n + 3)` aur **`A(3, n) = 2^(n + 3) − 3`**.

Jaanch: `A(1, 2) = 4` ✓, `A(2, 1) = 5` ✓, `A(2, 3) = 9`, `A(3, 3) = 64 − 3 = 61`. `m` ka har level pichhle level ke "jodo" ko dohraav bana deta hai: `m = 1` jodta hai, `m = 2` do guna tez jodta hai, `m = 3` dugna karta hai. Isiliye `m = 4` phat padta hai.

Ye forms limits bhi samjhaate hain. `A ≤ 4000` se `m = 0` ke liye `n ≤ 3999`, `m = 1` ke liye `n ≤ 3998`, `m = 2` ke liye `n ≤ 1998`, aur `m = 3` ke liye `n ≤ 8` (`2^11 − 3 = 2045`, jabki `2^12 − 3 = 4093` bahut bada hai).

#### Kitna gehra, aur kitni calls?

`A(m, n)` ke liye stack ki gehraai lagbhag `A(m, n) + m` frames hai: `A(1, 3998)` aur `A(2, 1998)` ke liye 4000, aur `A(3, 8)` ke liye 2047. To ye us 5000 se bahut neeche rehti hai jo Java aur JavaScript surakshit sambhaalte hain.

Calls ki ginti badi hai. `m = 1` ke liye `2n + 2`. `m = 2` ke liye `n` ka har kadam `A(1, x)` ko ek baar bulata hai, `x` jawab tak, to kul lagbhag `2n²`: `n = 1998` ke liye lagbhag 8 million calls. `m = 3, n = 8` ke liye lagbhag 2.8 million. Computer ye C++ ya Java me ek second se bahut kam me, aur Python me lagbhag aadhe second me kar leta hai. Isiliye test saare jawabon ka jod zyada se zyada 6000 rakhta hai.

#### Galat raaste jo dekhne chahiye

**1. Niyam galat copy hua.** Niyam 2 ko `A(m, 0) = A(m − 1, 0)` likh diya:

```python
if n == 0:
    return ackermann(m - 1, 0)
```

Ye phir bhi khatam hota hai, par `A(1, 0)` 2 ki jagah `A(0, 0) = 1` ban jaata hai, aur uspar bana sab kuch chhota aata hai. **Seekh: aisi definition me har niyam character-dar-character copy karo, aur sabse chhote cases haath se jaancho.**

**2. Niyam "aasan" kiya.** Niyam 3 ko `A(m, n) = A(m − 1, n − 1)` likh diya, kyunki nested call daraavni lagti hai. Ye jaldi khatam hota hai aur poori tarah galat hai: `A(1, 1)` 3 ki jagah `A(0, 0) = 1` deta hai. Andar wali call hi is function ki jaan hai.

**3. Niyam bhool gaye.** Niyam 2 ke bina call `A(1, 0)` niyam 3 lagati hai aur `A(1, −1)` bulati hai, phir `A(1, −2)`, aur aise hi. `n` sirf ghatta hai, `m` kabhi nahi badalta, aur koi base case kabhi nahi aata: stack overflow. **Seekh: input ka har case kisi na kisi niyam me aana chahiye, aur is function me `n = 0` apna alag case hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `m == 0` **pehle** jaancha gaya? Haan. `A(0, 0)` ko niyam 1 lagana chahiye, niyam 2 nahi.
- Kya niyam 2 `(m − 1, 1)` bulata hai, **1** ke saath? Haan.
- Kya niyam 3 pehle **andar** wali call karta hai aur uski value **bahar** wali call ko deta hai? Haan.
- Kya har call dictionary order me chhote pair par hai? Haan, upar jaancha.
- Kya gehraai surakshit hai? Zyada se zyada lagbhag 4000 frames.
- Kya `int` kaafi hai? Haan, har value zyada se zyada 4000 hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: saabit karna ki ye khatam hota hai aur jaanna ki iski keemat kitni hai.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: base cases, `n = 0` wala niyam, aur niyam 3 ka har frame pehle andar wali aur phir bahar wali call karta hua.

[[visual:ackermann-dry-run]]

### Time complexity kya hai?

Time calls ki ginti hai, jo yahan `m = 2` aur `m = 3` ke liye lagbhag `A²/2` hai, jahan `A` jawab hai, aur `m = 1` ke liye lagbhag `2A`. Har `A ≤ 4000` aur jawabon ka jod zyada se zyada 6000 hone se, ek test me kul zyada se zyada lagbhag 10 million calls. Time complexity har pair ke liye `O(A²)` hai; sirf `m` aur `n` me koi aasan seema ise nahi pakadti, kyunki function itna tez badhta hai.

### Space complexity kya hai?

Stack ki gehraai lagbhag `A + m` frames hai, to space `O(A)` hai, zyada se zyada lagbhag 4000 frames.

### Dilchasp observations

- Recursion tab bhi khatam ho sakta hai jab koi akela argument chhota na ho. Jo chhota hota hai wo **pair** hai, dictionary order me.
- Gehraai aur calls ki ginti alag cheezein hain. Yahan gehraai lagbhag 4000 hai par calls lagbhag 8 million. Gehra recursion crash hota hai; vyast recursion bas dheema hota hai.
- Closed forms khud recursion se aate hain: har ek apne neeche wale level ko use karta hai. Ye leap of faith hai, code ki jagah maths ke liye.
- List wala brute force dikhne wala call stack hai. Jab bhi "intezaar karte kaam ki list" dikhe, recursion socho, aur ulta bhi.

### Aam galtiyan

- `m == 0` se pehle `n == 0` jaanchna: tab `A(0, 0)` niyam 2 par jaata hai aur `A(−1, 1)` bulata hai.
- Niyam 2 me `A(m − 1, 1)` ki jagah `A(m − 1, 0)`.
- Nested call ko `A(m − 1, n − 1)` se badal dena.
- Niyam 2 poora bhool jaana: `n` hamesha ke liye negative me jaata hai.
- `m = 4` se test karna. `A(4, 1)` ko bhi billions calls chahiye.

### Edge cases jo hamare tests jaanchte hain

`m = 0` ke saath `n = 0` aur `n = 3999`, har `m` ke liye `n = 0`, har `m` ka sabse bada allowed `n` (`3999`, `3998`, `1998`, `8`), jawab 4000 aur 2045, ek saath kai chhote pairs, aur aise tests jinme teeno galat niyam galat jawab dete hain ya kabhi khatam nahi hote.

### Interview follow-ups

- "Ye recursion khatam kyun hota hai?" Har call par pair `(m, n)` dictionary order me chhota hota hai, aur us order me hamesha neeche jaane ka koi raasta nahi.
- "`n = 10^9` ke liye `A(2, n)` nikaalo." Recursion mat karo: closed form `2n + 3` use karo, jo humne niyamon se nikaala.
- "Kya ise jawab badle bina tez kar sakte ho?" Pehle mile jawab store karo, taaki dohraaya pair dobara na nikaalna pade. Ye idea tum ek baad ke chapter me seekhoge.

**Reflection naye idea ko purane se jodta hai: lesson ki rukne ki jaanch "input chhota hota hai" yahan bhi sahi hai; humne bas ye bataya ki pair ke liye "chhota" ka matlab kya hai.**
