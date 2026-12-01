## Samasya

**Letters aur `+ - * /` ki har line ko postfix ki tarah padho. Agar wo valid hai, to ek pal me stack par sabse zyada values ki ginti print karo; warna `INVALID` print karo. Ise ek function `slotsNeeded(s)` se likho.**

```text
Input     Output
3         2
ab+c*     3
abc+*     INVALID
a+b
```

`ab+c*` zyada se zyada 2 values rakhta hai: `a b`, phir `(a+b) c`. `abc+*` `+` aane se pehle 3 values rakhta hai, `a b c`. `a+b` me `+` ko sirf ek value milti hai, to line tooti hui hai.

## Samasya samjho

Turant code par mat koodo. Ye samasya "postfix evaluate karo" jaisi lagti hai, par isme koi number nikaalna hi nahi hai. Sawaal stack ke **shape** ke baare me hai, aur tooti lines pakadne ke baare me. Code sochne se pehle dono ko theek se samajh lete hain.

> **Note:** Interview me jab samasya "valid" kahe, to hamesha exact niyam poochho. Yahan iske do hisse hain: "koi operator kam na pade" aur "end me theek ek value". Kai solutions inme se sirf ek check karte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Har line ek **postfix program** hai. Lines ek doosre se alag hain.
- Ek **letter** ek value push karta hai. Letters khud maayne nahi rakhte, bas itna ki wo values hain.
- Ek **operator** do values pop karke ek push karta hai. To height theek 1 kam hoti hai.
- **Valid** ka matlab: har operator ko **kam se kam 2** values milti hain, aur end me **theek 1** value bachti hai.
- Valid line ke liye jawab run ke dauraan stack ki **sabse badi height** hai.
- Tooti line ke liye jawab shabd **`INVALID`** hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int slotsNeeded(const string& s) {
    // walk s once, left to right
    // know how many values are on the stack
    // return the largest height, or -1 for a broken line
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek string padhta hai aur ek number lautata hai, `-1` ko khaas "toota hua" value maan kar.

### Input ke baare me sawaal

- Kya line ek akela letter ho sakti hai? **Haan.** Wo valid hai, aur use **1** slot chahiye.
- Kya line operator se shuru ho sakti hai? **Haan**, aur tab wo turant tooti hui hai.
- Kya spaces ya digits hain? **Nahi.** Sirf `a` se `z` aur `+ - * /`.
- Line kitni lambi hai? **`10^5` characters tak**, aur saari lines milakar `2 · 10^5` tak.

### Niyamon ke baare me sawaal

- Kya hum pehli dikkat par ruk jaayein? **Ruk sakte hain**: ek baar koi operator kam pad gaya, to line tooti hai, aage chahe kuch bhi aaye.
- Agar line tooti hai, to kya phir bhi height print karein? **Nahi**, sirf `INVALID`.
- Height operator ke kaam se pehle gini jaaye ya baad me? Hume sabse badi height chahiye. Operator use kabhi nahi badhata, to peaks hamesha letter push hone ke theek baad aati hain.

### Output ke baare me sawaal

- Kya `INVALID` capital letters me likha jaata hai? **Haan**, bilkul aise hi, har tooti line ke liye ek shabd.
- Kya jawab line ki lambai se bada ho sakta hai? **Nahi.** Height har character par zyada se zyada 1 badhti hai, to wo zyada se zyada letters ki ginti hai.
- Kya valid line ka jawab 0 ho sakta hai? **Nahi.** Valid line me kam se kam ek letter hai, to peak kam se kam 1 hai.

> **Note:** Do tooti lines jaldi wale check ko theek lag sakti hain. `+ab` me 2 letters aur 1 operator hain, valid line jaisi sahi ginti, par `+` pehle aata hai aur use kuch nahi milta. `ab` kabhi kam nahi padta, par 2 values chhod deta hai. Sahi solution ko dono pakadne chahiye.

### Height ko pahaad ki tarah draw karna

Is samasya ke liye ek achhi tasveer pahaad ka raasta hai. Line par left se right chalo. Letter ek step **upar** hai, operator ek step **neeche**. Har step ke baad height likho:

```text
line      a  b  c  +  d  *  -
height    1  2  3  2  3  2  1
```

Ise draw karo to ye chhoti pahaadiyon ki kataar jaisa dikhta hai. Jawab **sabse oonchi choti** hai. Valid line ke do niyam raaste ke niyam ban jaate hain:

- raasta kabhi 2 se kam height se neeche nahi ja sakta (operator ko do values chahiye), to shuru hone ke baad wo kabhi 0 tak nahi girta;
- raasta **height 1 par khatam** hona chahiye.

`a+b` ke liye raasta 1 tak jaata hai aur phir 1 se neeche jaane ki koshish karta hai, jo mana hai. `ab` ke liye raasta height 2 par khatam hota hai, 1 par nahi. Line ko raasta maanne se dono niyam aasaani se dikhte hain, aur ye ishaara milta hai ki hume sirf **height** chahiye, values kabhi nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
ab+c*     heights after each character: 1 2 1 2 1    ->  2
```

**Kyun ye example?** Ek valid line jisme values kabhi jamaa nahi hotin: har operator do values milte hi aa jaata hai. Peak 2 hai.

```text
abc+*     heights after each character: 1 2 3 2 1    ->  3
```

**Kyun ye example?** Pichhle jaise hi letters aur operators, alag order me, ek slot zyada maangte hain. Ye dikhata hai ki jawab **order** par nirbhar hai, sirf ginti par nahi.

```text
a+b       heights: 1, then + finds only 1 value          ->  INVALID
```

**Kyun ye example?** Isme ginti sahi hai (2 letters, 1 operator) par ye "kam se kam 2" wala niyam todta hai. Jo check sirf ginti milata hai, wo ise valid kahega.

Kuch observations:

- Values ki kabhi zaroorat nahi. Har step height ko `+1` (letter) ya `-1` (operator) se badalta hai.
- To stack ki jagah **ek counter**, `height`, kaafi hai.
- Niyam "kam se kam 2 values" ka matlab hai "har operator se theek pehle `height ≥ 2`".
- Niyam "end me theek 1" ka matlab hai "aakhri character ke baad `height == 1`".
- Jawab wo sabse badi value hai jo `height` leta hai.

### Brute force

Sabse seedha idea calculator ko sach me chalata hai. Slots ki ek list rakho. Letter list me append hota hai; operator check karta hai ki kam se kam do entries hain, do pop karta hai, aur ek judi hui entry append karta hai. Har step ke baad list ki lambai ko ab tak ke best se milao. End me check karo ki theek ek entry bachi.

```python
slots = []
best = 0
for c in s:
    if c in "+-*/":
        if len(slots) < 2:
            return -1
        b = slots.pop()
        a = slots.pop()
        slots.append("(" + a + c + b + ")")
    else:
        slots.append(c)
    best = max(best, len(slots))
if len(slots) != 1:
    return -1
return best
```

Ye sahi hai. Bonus me ye poore brackets wala expression bhi bana deta hai. Par judi strings badhti jaati hain: `ab+c+d+e+...` jaisi line me aakhri entry me lagbhag poori line hoti hai, aur har join use phir copy karta hai. `10^5` characters ki line ke liye ye lagbhag `10^5 · 10^5 / 2` character copies hain, arabon. Hume strings ki zaroorat hi nahi.

### Optimal

List ki jagah counter rakho. Sirf uski lambai hi kabhi maayne rakhti thi.

- **Letter:** `height += 1`, phir `best = max(best, height)`.
- **Operator:** agar `height < 2`, line tooti hai: `-1` lautao. Warna `height -= 1`.
- **End:** agar `height != 1`, `-1` lautao. Warna `best` lautao.

```python
def slots_needed(s):
    height = 0
    best = 0
    for c in s:
        if c in "+-*/":
            if height < 2:
                return -1
            height -= 1
        else:
            height += 1
            best = max(best, height)
    if height != 1:
        return -1
    return best
```

Operator ke liye `height -= 1` kyun? Wo do values pop karta hai (`-2`) aur ek result push karta hai (`+1`). Kul badlaav `-1` hai.

`best` sirf letter ke baad hi update kyun hota hai? Operator height ko sirf ghata sakta hai. To operator ke theek baad height kabhi us height se zyada nahi hoti jo theek pehle thi, aur theek pehle aakhri step ya to letter tha ya koi aur operator. Isse peeche chalte jao to har peak ek letter par khatam hoti hai.

Counter asli stack jitna achha kyun hai? Kyunki asli stack ka bartaav sirf uski lambai par nirbhar hai. Letter hamesha push karta hai, stack par kuch bhi ho. Operator tabhi aur sirf tabhi safal hota hai jab lambai kam se kam 2 ho, values chahe jo hon, aur wo hamesha lambai ek kam chhodta hai. To agar do runs ek jaisi lambai ke stack se shuru hon aur ek jaise characters padhein, to unki lambaiyan har step par barabar rehti hain. Asli stack aur counter barabar shuru hote hain (dono 0), to end tak barabar rehte hain. Hum jo bhi sawaal poochhte hain (kya yahan lambai kam se kam 2 hai? kya end me 1 hai? uski sabse badi value kya hai?) wo sirf lambai ka sawaal hai.

Har valid line me operators se theek ek letter zyada kyun hota hai? Har letter height me 1 jodta hai aur har operator 1 ghatata hai. Valid line height 0 se shuru hokar height 1 par khatam hoti hai, to `letters - operators = 1`. Ye **end** wala niyam ginti ki shakal me hai. Ye sach hai, aur ek jaldi wala extra check bhi hai, par akele ye kaafi nahi, jaisa agla galat mod dikhata hai.

Chalo ise `abc+*` par haath se chalaate hain, index 0 se:

```text
index  char  action                 height  best
0      a     push                   1       1
1      b     push                   2       2
2      c     push                   3       3
3      +     2 values? yes, pop     2       3
4      *     2 values? yes, pop     1       3
end          height == 1? yes                return 3
```

Aur `a+b` par:

```text
index  char  action                 height  best
0      a     push                   1       1
1      +     2 values? no                   return -1
```

Line index 1 par ruk jaati hai. Hum `b` ko kabhi nahi dekhte.

Aur `ab` par:

```text
index  char  action                 height  best
0      a     push                   1       1
1      b     push                   2       2
end          height == 1? no                 return -1
```

> **Note:** Ye counter wahi idea hai jo brackets ko stack ki jagah counter se check karne me hai. Jab stack ki har entry "ek hi tarah ki cheez" ho aur tumhe kabhi jaanna na pade ki top par **kaunsi** entry hai, to stack sikud kar apni height ban jaata hai.

Ek galat mod jo dekhne layak hai: "valid postfix line me operators se theek ek letter zyada hota hai, to bas ginti milao".

```python
ops = sum(1 for c in s if c in "+-*/")
if len(s) - ops != ops + 1:
    return -1
```

Ye sach hai ki har valid line me `letters = operators + 1` hota hai. Par ulta sach nahi hai. `+ab`, `a+b` aur `ab*+c` ki ginti sahi hai aur phir bhi beech me kam pad jaati hain. Ginti **end** check karti hai; **beech** ke baare me kuch nahi kehti. **Seekh: poori line par lagi shart har step par lagi shart jaisi nahi hai; har operator par height check karo.**

Chalo sirf-ginti wala check aur asli niyam `x*zv+` par saath-saath chalaate hain. Isme 3 letters aur 2 operators hain, to ginti kehti hai "valid".

```text
index  char  height before  rule check              count-only check
0      x     0              push, height 1          (no check)
1      *     1              1 < 2: broken, stop     keeps going: height 0
2      z     -                                      height 1
3      v     -                                      height 2
4      +     -                                      height 1, says 2 slots
```

Sirf-ginti wala version height ko 0 tak girne aur wapas chadhne bhi deta hai, aur phir ek aise program ke liye 2 ka peak print karta hai jise calculator chala hi nahi sakta.

Doosra galat mod hai end check bhool jaana. Jo loop har operator se pehle `height < 2` test karta hai wo `a+b` pakad leta hai, par `ab` me koi operator hai hi nahi, to wo height 2 ke saath loop paar kar leta hai. Aakhri `height != 1` test ke bina ye `2` print karega.

Teesra galat mod hai `best` ko galat branch me update karna, operator ke kaam karne ke baad. Us pal stack abhi-abhi chhota hua hai, to peak chhoot jaati hai: `ab+` 2 ki jagah 1 dega.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya operator check `height < 2` `height -= 1` se **pehle** hota hai? Haan.
- Kya `best` **letter ke baad** update hota hai? Haan, `height += 1` ke theek baad.
- Kya end check `height != 1` maujood hai? Haan.
- Kya akela letter 1 deta hai? Haan: height 1, best 1, end check paas.
- Kya hum `-1` ke liye `INVALID` print karte hain? Haan, `main` `-1` ko shabd me badalta hai.

[[code-tabs]]

Paancho versions wahi aath lines hain. Fark sirf input padhne me hai: Java `In` class use karta hai, C har line ko `scanf("%200004s", ...)` se ek static buffer me padhta hai, aur JavaScript poore input ko lines me split karta hai.

Function ek `int` lautata hai, aur `-1` "toota hua" signal ke liye surakshit hai kyunki asli jawab hamesha kam se kam 1 hota hai. Height kabhi `10^5` paar nahi karti, to 32-bit integer kaafi hai; is samasya me overflow ka jaal nahi hai, aas-paas ki evaluation samasyaon se alag.

Dekho ye hissa kitna chhota hai. Asli kaam ye dekhne me tha ki stack bas ek number hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalta dekhte hain. Har letter height badhata hai; har line ke liye hum dekhte hain ki peak kahan hai, aur tooti line apne pehle galat operator par ruk jaati hai.

[[visual:tray-stack-dry-run]]

### Ise test kaise karein?

Kuch haath wale checks har branch cover karte hain:

- `a` deta hai `1`: sabse chhoti valid line.
- `ab` deta hai `INVALID`: end check.
- `+ab` deta hai `INVALID`: operator check, sahi ginti ke saath.
- `abcd---` deta hai `4`: pehle saare letters, apni lambai ke liye sabse ooncha stack.
- `ab-c-d-` deta hai `2`: operators jitni jaldi ho sake, sabse chhota stack.

### Pahaad par tooti lines kaisi dikhti hain?

`a+b`, `ab` aur `x*zv+` ko raaston ki tarah draw karo. `a+b` height 1 se neeche jaane ki koshish karta hai, to program chalte-chalte raasta 0 ko chhoo leta: calculator ke paas `+` ko dene ke liye kuch nahi. `ab` 2 tak chadhta hai aur wahin ruk jaata hai: raasta bahut oonchai par khatam hota hai. `x*zv+` turant 1 se neeche jaane ki koshish karta hai. To "toota hua" hamesha do me se ek tasveer hai: raasta 1 ya 0 se neeche jaane ki koshish karta hai, ya 1 ke alawa kisi height par khatam hota hai. Agar ye do tasveerein yaad rakho, to do checks me se koi kabhi nahi bhoologe.

### Time complexity kya hai?

Har character par ek nazar aur uske liye constant kaam. Time complexity har line ke liye `O(L)` hai aur poore input ke liye `O(total length)`, zyada se zyada `2 · 10^5` steps.

### Space complexity kya hai?

Input ke alawa `O(1)`: do integers. Brute force ko apni list ke liye `O(L)` chahiye tha, aur apni strings ke liye bahut zyada.

### Dilchasp observations

- `k` letters wali valid line ke liye jawab 2 aur `k` ke beech hai (ya theek 1 jab `k = 1`). Sabse chhota har operator ko jitni jaldi ho sake rakhne se aata hai; sabse bada saare letters pehle rakhne se.
- Yahi counter batata hai ki ek saadi machine ko is order me expression evaluate karne ke liye kitne **registers** chahiye. Compilers ko is number ki parwaah hoti hai.
- Har valid line ko "letters aur operators" me aise baanta ja sakta hai ki pehle letter ke baad height kabhi 1 se neeche na gire aur 1 par khatam ho. Ye balanced bracket sequence ka postfix wala cousin hai.
- Letters ki jagah koi bhi values ho sakti hain, kai digits wale numbers bhi, aur kuch nahi badlega: stack ka shape sirf is par nirbhar hai ki kaunse characters operators hain aur kaunse nahi.

### Aam galtiyan

- Sirf letters aur operators ki ginti check karna.
- Aakhri `height == 1` check bhool jaana.
- Peak ko letter ke baad ki jagah operator ke baad update karna.
- Tooti line ke liye height print karna.
- Strings ka asli stack banana, jo lambi lines par bahut dheema hai.
- Har line ko line reader se padhna aur end me bacha carriage return bhool jaana, jo na letter hai na operator.
- Tooti line ke liye 0 lautana aur phir `INVALID` ki jagah 0 print karna.

### Hamare tests kaunse edge cases check karte hain

Ek akela letter, 1 se 4 lambai ki lines jo zyaadatar tooti hain (`+`, `-a`, `ab`, `a+`), sahi ginti wali lines jinka ek operator aage khiska diya gaya, ek operator gayab wali lines, `5 · 10^4` letters ke baad unke saare operators wali line (sabse ooncha mumkin stack), random shape ki lambi valid lines, aur ek saath 10000 lines.

### Interview follow-ups

- "Pehli dikkat ka index batao." Kam pade operator ka index lautao, ya agar values bach gayi to line ki lambai.
- "Kam slots ke liye operations ka order badlo." Tree ke liye gehra subtree pehle evaluate karna ek classic idea hai (ye sabse kam registers deta hai); ise `abc+*` par try karo aur dekho ki `bc+a*` ko sirf 2 chahiye.
- "`~` ke roop me likha unary minus allow karo." Tab `~` ko kam se kam 1 value chahiye aur wo height nahi badalta.
- "`k` letters ke liye sabse chhota aur sabse bada mumkin jawab kya hai?" Sabse bada: `k`, saare letters pehle. Sabse chhota: `k ≥ 2` ke liye 2, har operator theek us doosri value ke baad jo use chahiye (`ab+c+d+...`). Beech ka har number bhi mumkin hai.
- "Teen operands wala operator `?` (if-then-else) allow karo." Use kam se kam 3 values chahiye aur wo height 2 se ghatata hai.

**Reflection ek naye idea ko purane se jodta hai: jis stack ki cheezein hum kabhi nahi dekhte wo bas ek counter hai, bilkul brackets ko number se check karne jaisa. Validity har step ka niyam bhi hai aur end ka niyam bhi, aur hume dono chahiye.**
