## Samasya

**`(` aur `)` ki ek string ko balanced banana hai. `(` ko `)` me palatna `a` seconds leta hai, aur `)` ko `(` me palatna `b` seconds. Sabse kam kul samay print karo, ya `-1` agar ye nahi ho sakta. Aisi `t` strings hain.**

```text
Input          Output
3              5
2 3            8
())(           -1
4 1
((((
1 1
(()
```

Pehle board par `()` pehle se theek hai. Ek bina saathi ka `)` aur ek bina saathi ka `(` bachte hain, aur dono ko palatna padta hai: 3 + 2 = 5 seconds. Baaki do boards ek lambi string ka sasta sudhaar aur ek namumkin string dikhate hain.

## Samasya samjho

Ye revision ki samasya hai, to ye kahin "stack" nahi kehti. Ye blackboard aur duster wali monitor ki baat karti hai. Par "balanced brackets" lesson ki table ke pehle signals me se ek hai, aur "sabse kam kul samay" uske upar ek greedy chunaav maangta hai. Code likhne se pehle dono ideas dhoondhte hain.

Chalo statement ko uske **key hisson** me todte hain:

- String me sirf `(` aur `)` hain, aur hum brackets sirf **palat** sakte hain, kabhi jod ya hata nahi sakte. Lambai wahi rehti hai.
- Palatne ke **do alag daam** hain: `(` → `)` ke liye `a`, aur `)` → `(` ke liye `b`.
- Hume palton ka **sabse sasta** set chahiye jo string ko **balanced** bana de.
- Agar namumkin ho, to `-1` print karo. Pehle se balanced ho, to jawab 0 hai.
- Ek input me bahut saari strings; unki kul lambai zyada se zyada `8 · 10^5` hai.

Koi logic likhne se pehle, us function ki shakal likhte hain jise hum bharenge:

```cpp
long long minRedrawTime(const string& s, long long a, long long b) {
    // return the cheapest total time to make s balanced, or -1
}
```

Abhi body nahi pata. Par input, output aur unke types pata hain.

### Input ke baare me sawaal

- Kya string ki lambai odd ho sakti hai? **Haan.** Aur balanced string ki lambai hamesha even hoti hai, kyunki har `(` ka apna `)` hota hai.
- Kya `a` aur `b` alag ho sakte hain? **Haan**, bahut alag: ek 1 aur doosra `10^9` ho sakta hai.
- Kya koi string pehle se balanced ho sakti hai? **Haan.** Tab kuch nahi palta.
- Kya string ek bracket lambi ho sakti hai? **Haan**, aur tab jawab `-1` hai.
- Kya boards ka kram maayne rakhta hai? **Nahi.** Har board apna sawaal hai; ek board se agle par kuch nahi jaata.
- Kya mile hue bracket ko palatna kabhi madad kar sakta hai? **Nahi**, aur neeche ka saboot ye dikhata hai: sabse sasta plan sirf bache hue brackets ko chhoota hai.

### Numbers ke baare me sawaal

- Kitne palat chahiye ho sakte hain? **Zyada se zyada lagbhag `n / 2`**, jaisa hum dekhenge: sabse lambi string ke liye `4 · 10^5`.
- Jawab kitna bada ho sakta hai? **`4 · 10^5 · 10^9 = 4 · 10^{14}`.** 32 bits se bahut aage. `10^9` ke do palat bhi `2^31 - 1` paar kar dete hain.

### Output ke baare me sawaal

- Har board ki ek line? **Haan**, samay ya `-1`.

> **Note:** Do jaldi checks yahan bahut pareshaani bachate hain. Pehla, odd lambai hamesha `-1` hai, aur ye check kisi bhi formula se **pehle** aana chahiye, warna formula ek bharose layak number print kar deta hai. Doosra, dono daam brackets ke do alag groups ke hain; `a` aur `b` ulat dene se jawab sirf tab sahi aate hain jab `a = b`, jo theek wahi case hai jo zyadatar haath ke tests use karte hain.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle poochhte hain: kaunse brackets pehle se theek hain?

**Observation 1: mile hue jodon ko kabhi palat nahi chahiye.** String par baayen se daayen stack chapter ke bracket stack ke saath chalo. `(` stack par jaata hai aur rukta hai. `)` sabse naye rukte `(` ko stack se nikaalta hai: wo ek mila hua joda hain. Agar stack khaali hai, to `)` ka koi saathi nahi: wo **akela** hai. Aakhir me stack par bache `(` bina saathi ke **ruke** hain.

**Observation 2: bache hue hamesha `)))...(((` jaise dikhte hain.** Har akela `)` tab aaya jab koi `(` ruka nahi tha. Har ruka `(` aakhri akele `)` ke baad aaya, warna wo `)` use mil jaata. To agar hum mile jodon ko kaat dein, to bachta hai kuch akele `)` aur unke baad kuch ruke `(`. Unki ginti `c` aur `o` kaho.

**Observation 3: bache hue groups ko aapas me hi theek karna hai.** `c` akele `)` ki line unme se pehle aadhe ko `(` me palat kar balanced hoti hai: `))))` → `(())`. `o` ruke `(` ki line aakhri aadhe ko `)` me palat kar theek hoti hai: `((((` → `(())`. Agar `c` aur `o` dono odd hain, to beech me ek extra `)` aur ek extra `(` bachte hain, `)(` ki tarah, aur dono ko palatna padta hai. Ye sab milkar `)` ke `⌈c / 2⌉` palat aur `(` ke `⌈o / 2⌉` palat hai:

```text
answer = b · ⌈c / 2⌉ + a · ⌈o / 2⌉        (and -1 if the length is odd)
```

Jab lambai even ho, `c` aur `o` ki parity hamesha ek jaisi hoti hai: mile jode even brackets lete hain, to `c + o` even hai.

Speed dhoondhne se pehle teen examples dekhte hain.

```text
a = 4, b = 1, s = ((((   ->  8
```

**Kyun ye example?** Ye hamare pehle sample me hai. Chaar `(` ruke hain, to unme se do ko `)` banna hai, `a = 4` seconds har ek: 8. Agar `a` aur `b` ulat jaayein, to jawab 2 aata hai. Dono daam jaan-boojh kar door rakhe gaye hain.

```text
a = 7, b = 2, s = )(   ->  9
```

**Kyun ye example?** Ye hamare doosre sample me hai. Ek akela `)` aur ek ruka `(`: dono groups odd hain. Ek ka aadha, neeche round kiya, 0 hai, to neeche round karne wala solution kuch nahi deta, par `)(` balanced nahi hai. Dono ko palatna hai: 2 + 7 = 9.

```text
a = 1, b = 1, s = (()   ->  -1
```

**Kyun ye example?** Brackets ki odd ginti. Koi palat madad nahi kar sakta, kyunki palatna lambai kabhi nahi badalta. Odd check ke bina solution `⌈0 / 2⌉ + ⌈1 / 2⌉ = 1` nikaalta hai aur 1 print karta hai.

### Brute force

Pehla idea jo pakka sahi hai: palatne ke liye brackets ka har set try karo. `n` brackets ke liye `2^n` sets hain. Har ek ke liye un brackets ko palto, balance counter se nateeja check karo, aur sabse sasta balanced rakho.

```python
for mask in range(1 << n):
    depth, cost, ok = 0, 0, True
    for i in range(n):
        ch = s[i]
        if mask >> i & 1:
            cost += a if ch == "(" else b
            ch = ")" if ch == "(" else "("
        depth += 1 if ch == "(" else -1
        if depth < 0:
            ok = False
            break
    if ok and depth == 0:
        best = cost if best == -1 else min(best, cost)
```

Ye hamara `brute.py` hai, aur ye sirf 14 tak brackets ki strings par chalta hai. Phir bhi bahut kaam ka hai: ye hamare kisi observation par bharosa nahi karta, to ye wo refree hai jo unhe check karta hai.

Doosra dheema idea wo hai jo zyadatar learners pehle likhte hain, aur ye bilkul exponential nahi: **har `()` ko tab tak baar-baar mitaao jab tak koi na bache.** Jo bachta hai wo `)))...(((` hai, aur formula kaam poora karta hai.

```python
while "()" in s:
    s = s.replace("()", "")
```

Ye sahi jawab deta hai. Par `((((...))))` socho, gehri nesting. Har round sirf sabse andar wala joda hatata hai, kyunki sirf ek `()` chhoota hai. `8 · 10^5` brackets ki string ko `4 · 10^5` rounds chahiye, aur har round poori string padhta hai: lagbhag `10^{11}` character steps. Hamare anti tests theek aisi strings hain, aur is idea ko unpar TLE milta hai.

**Seekh: jode kaatna sahi idea hai, par string par baar-baar karna kaam dohraata hai. Stack har jode ko usi pal ek baar kaatta hai jab uska `)` aata hai.**

### Optimal

Hum revision ke do ideas jodte hain: ek pass me mile jode kaatne ke liye **bracket stack**, aur bache hue ki **greedy ginti**, jise hum saabit karte hain ki sabse achhi hai.

#### Stack, counter ki tarah

Bracket chapter me stack khud brackets rakhta tha, kyunki kai tarah ke the: gol, chaukor aur ghungharaale. Yahan saare brackets ek jaise hain, to stack sirf `(` ki copies rakhta hai, aur hume kabhi bhi bas uska **size** chahiye. To stack ek number ban jaata hai, `waiting`:

```python
for ch in s:
    if ch == "(":
        waiting += 1        # push
    elif waiting > 0:
        waiting -= 1        # pop: a matched pair
    else:
        lonely += 1         # no '(' to match
```

Ye ab bhi stack hai: `waiting += 1` push hai, `waiting -= 1` pop hai, aur `waiting > 0` poochhta hai "kya stack khaali hai?". Ise counter ki tarah likhne se memory aur samay bachte hain, par soch stack ki hai.

Phir:

```python
if len(s) % 2 == 1:
    return -1
return b * ((lonely + 1) // 2) + a * ((waiting + 1) // 2)
```

Poore numbers `x ≥ 0` ke liye `(x + 1) // 2` `⌈x / 2⌉` hai.

#### Koi plan sasta kyun nahi ho sakta

Formula **ek** plan deta hai. Hume dikhana hai ki koi plan sasta nahi. String ke do hisse dekho.

- **Aakhri akele `)` tak ka hissa.** Is hisse me har `(` usi hisse ke andar ke ek `)` se mila, aur `c` aur `)` akele hain. To is hisse me `(` se `c` zyada `)` hain. Balanced string me har shuruaati hisse me kam se kam utne `(` hote hain jitne `)`. `)` ko `(` me palatna wo antar 2 badalta hai, aur `(` ko `)` me palatna use aur bigaadta hai. To **is hisse ke kam se kam `⌈c / 2⌉` brackets `)` se `(` palatne padenge**, `b` har ek.
- **Pehle ruke `(` se ant tak ka hissa.** Usi tark se, daayen se padhne par, isme `)` se `o` zyada `(` hain, aur balanced string me har aakhri hisse me kam se kam utne `)` hote hain jitne `(`. To **is hisse ke kam se kam `⌈o / 2⌉` brackets `(` se `)` palatne padenge**, `a` har ek.

Dono hisse overlap nahi karte: aakhri akela `)` pehle ruke `(` se pehle aata hai. To ye alag brackets hain, aur har plan kam se kam `b · ⌈c / 2⌉ + a · ⌈o / 2⌉` deta hai. Hamara plan theek itna deta hai. To wahi sabse achha hai.

#### Hamara plan sach me string ko balanced kyun banata hai

Pehle `⌈c / 2⌉` akele `)` ko `(` me aur aakhri `⌈o / 2⌉` ruke `(` ko `)` me palto. Mile jode mile rehte hain. Akela group `(())` ban jaata hai (ya `c` odd ho to ek extra `(` ke saath `(()`), aur ruka group `(())` ban jaata hai (ya `o` odd ho to ek extra `)` ke saath `())`). Jab dono odd hon, baayen ka extra `(` aur daayen ka extra `)` beech ki har cheez ke ird-gird ek doosre se mil jaate hain. To poori string balanced hai.

#### Monitor asal me kya karti hai

Plan ko kahani ke shabdon me kehna madad karta hai. Monitor board ko baayen se daayen padhti hai, ek ungli se khule brackets ginti hui. Har `)` jo ginti 0 paata hai use ek chhota sa tick milta hai: wo akela hai. Aakhir me ginti batati hai ki kitne `(` kabhi band nahi hue. Phir wo ticked `)` ke pehle aadhe ko `(` me, aur band na hue `(` ke aakhri aadhe ko `)` me dobara banati hai, har aadha upar round karke. Board par aur kuch nahi chhua jaata. Ye ginne ka ek pass aur dobara banane ka ek pass hai, aur jo samay wo lagati hai wo theek formula hai. Hamara program sirf ginne wala pass karta hai, kyunki sawaal samay poochhta hai, naya board nahi.

#### Index 0 se haath se chalao

Pehle sample ka pehla board chalate hain, `s = ())(`, `a = 2`, `b = 3`.

```text
i = 0, '(': push               waiting 1, lonely 0
i = 1, ')': pop, a pair        waiting 0, lonely 0
i = 2, ')': stack empty        waiting 0, lonely 1
i = 3, '(': push               waiting 1, lonely 1
length 4 is even
answer = b · ⌈1 / 2⌉ + a · ⌈1 / 2⌉ = 3 · 1 + 2 · 1 = 5
```

Doosra board, `((((` `a = 4`, `b = 1` ke saath, chaar baar push karta hai: `waiting = 4`, `lonely = 0`, aur jawab `4 · ⌈4 / 2⌉ = 8` hai. Teesra board, `(()`, ki lambai odd hai aur loop se pehle hi `-1` deta hai. Output `5, 8, -1` hai, jaisa expected tha.

#### Doosre sample par haath se

```text
board 1: ))))((((, a = b = 10^9
         four ')' with an empty stack: lonely 4; four '(': waiting 4
         answer = 10^9 · 2 + 10^9 · 2 = 4000000000
board 2: )(, a = 7, b = 2
         lonely 1, waiting 1
         answer = 2 · 1 + 7 · 1 = 9
board 3: (())(), a = b = 5
         push, push, pop, pop, push, pop: lonely 0, waiting 0
         answer = 0
```

Pehla jawab, `4 · 10^9`, 32 bits me nahi aata. C++ me `int` operands ke saath `b * ((lonely + 1) / 2)` `int` me hi nikalta hai aur kahin rakhe jaane se pehle ghoom jaata hai, to operands khud `long long` hone chahiye.

#### Haath se ek lamba case

Hamara edge test `)()()()(` `a = 9`, `b = 4` ke saath lo:

```text
')' lonely 1;  '(' waiting 1;  ')' pair, waiting 0;  '(' waiting 1;  ')' pair, waiting 0
'(' waiting 1; ')' pair, waiting 0;  '(' waiting 1
lonely 1, waiting 1  ->  answer = 4 · 1 + 9 · 1 = 13
```

Beech ke teen jode kabhi maayne nahi rakhte. Jawab sirf shuru ke ek akele `)` aur ant ke ek ruke `(` par tikta hai, jinhe dono palatna padta hai, to nateeja `)` → `(` aur `(` → `)` hai: `(()()())`, jo balanced hai. Beech ke mile jode bina chhue saath chalte hain.

#### Wahi ginti ek tasveer ki tarah

`c` aur `o` ko dekhne ka ek doosra tareeka hai, bina kisi stack ke. String par chalo aur ek **balance** rakho: `(` ke liye `+1`, `)` ke liye `-1`. Ise upar-neeche jaati line ki tarah banao. `))()(((` ke liye ye hai:

```text
step:     0   1   2   3   4   5   6   7
char:         )   )   (   )   (   (   (
balance:  0  -1  -2  -1  -2  -1   0   1
```

Line ka sabse neecha point `-2` hai, to string me `c = 2` akele `)` hain: har baar jab line pichhle har point se neeche jaati hai, ek `)` ko koi nahi mila. Line `1` par khatam hoti hai, jo apne sabse neeche point se `1 - (-2) = 3` upar hai, to `o = 3` `(` abhi bhi ruke hain. Stack ki ginti aur ye tasveer hamesha milti hain: `c = -(lowest balance)` aur `o = final balance + c`. Yahan lambai 7 hai, odd, to jawab waise bhi `-1` hai; aakhri `(` hata do to ginti `c = 2`, `o = 2` ho jaati hai, jo `b + a` deti hai.

Ye tasveer lower bound ko bhi ek line me samjhaati hai: balanced string ki line kabhi 0 se neeche nahi jaati aur 0 par khatam hoti hai. `)` ko `(` me har palat baaki line ko 2 upar uthata hai, aur doosri taraf ka har palat 2 neeche laata hai.

#### Kisi bhi kram me kaatna wahi bacha hua chhodta hai

Stack jode ek khaas kram me kaatta hai: har `)` sabse naya ruka `(` leta hai. Dheema solution unhe doosre kram me kaatta hai: saare chhoote `()` ek saath, round dar round. Kya dono hamesha wahi `c` aur `o` chhodte hain? Haan. Dono hamesha ek `(` ko baad ke ek `)` ke saath hi hatate hain, to balance line ka sabse neecha point aur aakhri point ek doosre ke hisaab se waise hi rehte hain, aur wahi do numbers `c` aur `o` tay karte hain. To jode kaatne ka koi bhi imaandaar tareeka wahi `)))...(((` tak le jaata hai, aur formula is par nahi tikta ki humne use kaise dhoondha. Isiliye dheema solution, dheema hote hue bhi, kabhi galat nahi hota.

#### Dheeme rounds ginna

`((((()))))` lo, ek ke andar ek paanch jode. Round 1 beech me ek `()` paata hai aur hatata hai, `(((())))` chhodta hai. Round 2 agla hatata hai, aur aise hi: paanch rounds, har ek bachi poori string padhta hai, `10 + 8 + 6 + 4 + 2 = 30` character steps. Aise nested `n` brackets ke liye ye lagbhag `n^2 / 4` steps hai. `n = 8 · 10^5` ke liye ye `1.6 · 10^{11}` hai. Stack har bracket ek baar padhta hai: `8 · 10^5` steps.

#### Formula ko brute force ke khilaaf check karna

Upar ka saboot chhota hai, to use test karna phir bhi layak hai. Humne brute force (palton ka har set) aur formula ko 10 tak brackets ki hazaron random strings par saath chalaya, 1 se 5 tak random daam ke saath, taaki "sasta `a`" aur "sasta `b`" dono case aayein. Wo hamesha mile. Unme se kuch, ek table me:

```text
string     a  b   c  o   answer
)(         3  4   1  1   4 + 3 = 7
))((       1  5   2  2   5 + 1 = 6
()))((     2  2   2  2   2 + 2 = 4
((((()     4  1   0  4   0 + 8 = 8
```

#### Dekhne layak galat mod

**Galat mod 1: neeche round karna.** Integer division me `c / 2` aur `o / 2` neeche round hote hain. `)(` ke liye dono 0 hain, aur solution kehta hai "pehle se balanced". **Seekh: jab odd size ka group jodon me baantna ho, ek element bachta hai; upar round karo, ya odd case haath se check karo.**

**Galat mod 2: daam ulte.** Akele `)` ko `(` banna hai, jiska daam `b` hai; ruke `(` ko `)` banna hai, jiska daam `a` hai. Tumhare tests me `a = b` ho to dono kram milte hain, to ye bug chhup jaata hai. **Seekh: alag kaam karne wali values ke liye bahut alag values se test karo.**

**Galat mod 3: odd check nahi.** Formula hamesha ek number deta hai. Odd string ka koi jawab nahi, to check pehle aana chahiye. **Seekh: formula se pehle poochho ki jawab hai bhi ya nahi.**

**Galat mod 4: kharche ke liye `int`.** `10^9` ke do palat hi `2^31 - 1` paar kar dete hain. **Seekh: type chunne se pehle sabse badi ginti ko sabse bade daam se guna karo.**

**Galat mod 5: rounds me jode mitaana.** Sahi jawab, gehri nesting par `O(n^2)`. **Seekh: stack wahi kaatna ek pass me karta hai.**

#### Ye `O(n)` kyun hai?

Loop har bracket ek baar padhta hai aur ek constant-time kaam karta hai: push, pop, ya ginti. Formula constant time hai. To har string `O(length)` padti hai, aur saari strings milkar `O(8 · 10^5)`. Asli stack wale roop me bhi, har `(` ek baar push aur zyada se zyada ek baar pop hota hai: revision lesson ka cost check.

#### Tests kaise bane

`(` aur `)` ki random strings achhi shuruaat hain, par unme kam hi wo shakalein hoti hain jo galat solutions todti hain. Isliye generator me modes hain. **lonely** seedhe `)))...(((` likhta hai, kisi bhi ginti ke saath, odd aur even, jo rounding aur daam test karta hai. **nearly** ek balanced string likhta hai aur phir kuch brackets palat deta hai, to jawab chhota hai aur mile jode bahut. **even** har lambai even rakhta hai, taaki odd check akeli test hone wali cheez na ho. **deep** `8 · 10^5` tak lambai ka `((((...))))` likhta hai kuch palte brackets ke saath: rounds me jode mitaane ka anti test. Aur daam 1 se `10^9` tak jaate hain, aise tests ke saath jahan dono `10^9` hain, 64-bit jaal ke liye.

#### Signals sunna

- "Balanced brackets", "har `(` ke baad ek `)`": **bracket stack**.
- "Saare brackets ek hi tarah ke": stack ko sirf apna **size** chahiye, ek counter.
- "Sabse kam kul samay" jahan har bracket ya to palta jaata hai ya nahi: ek **greedy** chunaav. Greedy ko saboot chahiye, aur do hisson par lower bound wahi saboot hai.
- "Dono dishaon ke alag daam": dono bache groups alag rakho; har ek ka apna daam hai.

Kya milaan ke liye queue chal sakti thi? Nahi. `)` ko **sabse naye** ruke `(` se milna chahiye, jo sabse haal me khula; sabse purane se milaane se jode ek doosre ko kaatte. Sabse naya pehle, ye stack ka kram hai.

> **Note:** Sirf ek tarah ke bracket ke saath counter kaafi hai. Kai tarah ke saath, jaise gol, chaukor aur ghungharaale brackets, palta hua bracket apni tarah bhi badal sakta hai, aur counter kaafi nahi rehta: bracket ki tarahon ka asli stack chahiye, aur "sabse sasta sudhaar" string par ek dynamic programming samasya ban jaata hai. Ye achha udaharan hai ki statement me ek chhota badlaav tool kaise badal deta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya odd lambai ka jawab sabse pehle `-1` diya jaata hai? Haan.
- Kya `(` push karta hai (ginti badhata hai), aur `)` mumkin ho to pop, warna akela gina jaata hai? Haan.
- Kya jawab `b · ⌈lonely / 2⌉ + a · ⌈waiting / 2⌉` hai, akele `)` ke liye `b` aur ruke `(` ke liye `a`? Haan.
- Kya aadhe upar round hote hain, `(x + 1) / 2`? Haan.
- Kya poori ganana 64 bits me hai, guna ke operands samet? Haan.
- Pehle se balanced string ke liye kya dono ginti 0 aur jawab 0 hai? Haan.

[[code-tabs]]

C reference har string ko `scanf("%800000s", ...)` se ek bade buffer me padhta hai, jo surakshit hai kyunki koi string `8 · 10^5` se lambi nahi. Baaki poore tokens padhte hain. Unme se koi bhi maujooda string se zyada nahi rakhta.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Har `(` stack par jaata hai, har `)` ya to sabse naye ruke `(` ko kaatta hai ya akela ho jaata hai, aur aakhir ki do ginti jawab deti hain. Teesra board odd lambai wale check par ruk jaata hai.

[[visual:bracket-dry-run]]

### Time complexity kya hai?

Har string par ek pass, to Time complexity har string ke liye `O(n)` aur kul `O(8 · 10^5)` hai. Rounds me jode mitaana `O(n^2)` hai, aur palton ka har set try karna `O(2^n · n)`.

### Space complexity kya hai?

String ke alawa `O(1)`: do counters.

### Dilchasp observations

- Mile jode kabhi kuch kharch nahi karte. Poora jawab do numbers, `c` aur `o`, par tikta hai.
- Bacha hua roop `)))...(((` kisi bhi bracket string ka "canonical form" hai: kisi bhi kram me jode kaatne se hamesha wahi `c` aur `o` bachte hain.
- Dono daam 1 hon to palton ki sabse kam ginti `⌈c / 2⌉ + ⌈o / 2⌉` hai. Alag daam ke saath bhi wahi palat sabse achhe hain, kyunki dono groups kabhi aapas me muqabla nahi karte.
- Jis stack ke saare items ek jaise hon wo counter hai. Ise pehchaanna ek chhota par aam speed-up hai.
- Jawab do swatantra hisson me batta hai, har daam ke liye ek. Isiliye wahi plan sabse achha hai `a` aur `b` kuch bhi hon, chahe ek doosre ka das lakh guna ho.

### Aam galtiyan

- `c / 2` aur `o / 2` ko neeche round karna.
- `a` aur `b` ulte use karna.
- Odd lambai ke liye `-1` bhoolna.
- Kharche ya guna ke operands ke liye `int`.
- String se `()` jode baar-baar hatana.
- `)` ko sabse naye ki jagah sabse purane ruke `(` se milaana. (Ek tarah ke bracket ke saath ginti waisi hi aati hai, par kai tarah ke saath ye galat hai, to ye aadat mat banao.)

### Hamare tests kaunse edge cases check karte hain

Ek bracket; `()` aur `)(`; sirf akele `)`; sirf ruke `(`; dono groups odd; dono dishaon me bahut alag daam; even ke saath mili odd lambai; dono groups ke beech mile jode; `2 · 10^9` aur `4 · 10^{14}` ke jawab; aur `8 · 10^5` brackets ki gehri nested strings, jahan rounds me jode mitaane ka samay khatam ho jaata hai.

### Interview follow-ups

- "Ek sabse sasti balanced string print karo." Pehle `⌈c / 2⌉` akele `)` aur aakhri `⌈o / 2⌉` ruke `(` palto; pass ke dauran unki positions record karo.
- "Palatne ki jagah tum sirf do brackets ki jagah badal sakte ho; har badlaav 1 ka padta hai." Tab `)(` ko ek badlaav chahiye, aur jab `c = o` ho to jawab `⌈c / 2⌉` badlaav hai (har badlaav ek `)` aur ek `(` theek karta hai); usi ginti ki achhi exercise.
- "Har bracket ka apna palatne ka daam hai." Tab "har doosra" sabse sasta chunaav nahi rehta, kyunki abhi kaunsa bracket palatte ho wo maayne rakhta hai. Lower-bound idea ab bhi batata hai ki har hisse ko kitne palat chahiye, par kaunse, ye chunne ke liye heap wala ek hoshiyaar greedy chahiye; ye achhi kathin exercise hai.
- "Bahut se sawaal: `l` se `r` tak ki substring ko kitne palat chahiye?" Balance ke prefix sums aur range minimum kisi bhi substring ke `c` aur `o` `O(n log n)` taiyaari ke baad `O(1)` me dete hain.
- "Kai tarah ke brackets." Tab tarahon ka stack chahiye, aur sabse sasta sudhaar ek dynamic programming samasya hai.
- "Tum brackets mita bhi sakte ho, har ek `d` ka." Tab har bacha bracket jode me milne ki jagah mitaaya ja sakta hai, aur lambai ka check bhi badalta hai; har bache group ke liye `d` ko palatne ke daam se milao, unhi do ginti par ek chhota greedy.

**Reflection: is samasya ne revision ke do ideas jode. Bracket stack, jo saare brackets ek jaise hone se counter ban gaya, ne ek pass me har mila joda kaata, aur bache `)))...(((` ki greedy ginti ne, string ke do hisson par lower bound se saabit hokar, do alag daamon ke saath sabse sasta sudhaar diya.**
