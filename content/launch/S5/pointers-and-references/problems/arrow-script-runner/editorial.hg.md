## Samasya

**Boxes (`val`, `next`) aur boxes ki taraf arrows rakhne wale variables par commands ki ek script chalao: `X = new V`, `X = Y`, `X = Y.next`, `X.next = Y`, `X.val = V` aur `print X`. Har `print` ke liye `X` se chain ki values dikhao, ya `null`.**

```text
Input                 Output
10                    9 5
p = new 5             9 5 4
q = new 8
q.next = p
r = q
r.val = 9
print q
q = new 4
s = r.next
s.next = q
print r
```

`r = q` 8 wale box ko ek doosra arrow deta hai, to `r.val = 9` `q` se bhi dikhta hai. Baad me `q` naye box par chala jaata hai, par `r` 9 wale box par rehta hai, aur naya box 4 5 wale box ke peeche latak jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Trace questions me sabse kaam ka sawaal hai "kya `X = Y` object copy karta hai ya arrow?" Java, Python aur C++ pointers ke saath ye arrow copy karta hai. Poori samasya isi ek jawab par bani hai.

Chalo statement ko uske **key hisson** me todte hain:

- Do tarah ki cheezein hain: **boxes** (`val` aur `next` ke saath) aur **variables** (naam jo ek arrow ya `null` rakhte hain).
- Teen commands **variable ka arrow hilate hain**: `X = new V`, `X = Y`, `X = Y.next`. Koi maujooda box nahi badalta.
- Do commands **box badalte hain**: `X.next = Y` aur `X.val = V`. Us box ki taraf point karne wala har variable badlaav dekhta hai.
- `print X` `X` ke box se chain par **chalta** hai aur values print karta hai. Agar `X` `null` hai, to wo shabd `null` print karta hai. Ye zaroori hai.
- Script imaandaar hai: bina assign naam padhna nahi, `null` par `.next` ya `.val` nahi, aur koi cycle nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<string> runScript(const vector<vector<string>>& cmds) {
    // boxes: val[], nxt[]   (box 0 = null)
    // variables: name -> box number
    // for each command: change a box, or move one arrow, or print a chain
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (commands, pehle se shabdon me tootey hue) aur bahar kya aata hai (har `print` ki ek line). Baaki kaam ye chunna hai ki boxes aur arrows kaise store karein.

### Input ke baare me sawaal

- Kya variable `null` ho sakta hai? **Haan.** `X = null`, ya chain ke end par `X = Y.next`.
- Kya do variables ek hi box ki taraf point kar sakte hain? **Haan.** Ye aliasing hai, aur samasya ka dil yahi hai.
- Kya kisi box ki taraf koi variable point na kare, aisa ho sakta hai? **Haan.** Wo phir bhi kisi doosre box ke `next` se pahuncha ja sakta hai, ya hamesha ke liye kho sakta hai.
- Kya `X.next = Y` loop bana sakta hai? **Nahi.** Script kabhi aisa nahi karti.
- Kitne commands? **`3 · 10^4` tak.** Kul milakar zyada se zyada `10^5` values print hoti hain.
- Values kitni badi? **`−1000` se `1000`.** Kahin overflow nahi.

### Output ke baare me sawaal

- Ek `print` kya dikhata hai? **Ek line**: chain ki values, ya `null`.
- Chain abhi jaisi hai waisi print hoti hai, ya jaisi banate waqt thi? **Abhi jaisi**, `print` ke pal par.
- Kya do sahi outputs ho sakte hain? **Nahi.** Har command ka ek exact matlab hai.

> **Note:** Ye sawaal chhote lagte hain, par ek alag jawab hal badal deta hai. Agar `X = Y` box copy karta, to `r.val = 9` `q` ko nahi badalta, aur sample ki pehli line `8 5` hoti. Matlab sahi pakadna hi poori samasya hai.

### Kya store karein

Hume boxes, arrows aur variables ko dikhana hai.

- **Box** ka ek number hai. Hum `val[i]` aur `nxt[i]` do arrays me rakhte hain: lesson wala **array pool**. Box 0 kabhi nahi banta, to `0` ka matlab `null` ho sakta hai.
- **Arrow** bas ek box number hai.
- **Variable** ek naam hai jo box number se juda hai: ek hash map (Python me `dict`, C++ me `unordered_map`, Java me `HashMap`).

To `X = Y` ek map entry se doosri me ek **number** copy karta hai. Koi box nahi chhua jaata, bilkul pointer ya Java reference copy karne jaisa.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = new 1
b = a
b.val = 2
print a          ->  2
```

**Kyun ye example?** Ye aliasing ka sabse chhota case hai. `b = a` arrow copy karta hai, to ek box ke do naam hain, aur `b` se kiya badlaav `a` se dikhta hai.

```text
a = new 1
b = a
b = new 2
print a          ->  1
```

**Kyun ye example?** Ye niyam ka doosra aadha hai. `b = new 2` sirf `b` ko hilata hai. `a` ka box nahi chhua jaata.

```text
x = new 1
y = x.next
print y          ->  null
```

**Kyun ye example?** Ye follow se aata `null` dikhata hai, aur ek `null` variable ka `print`. Jo code `null` jaanchne se pehle `val` padhta hai wo yahan crash hota hai.

Haath se chalane ke liye hum pehla sample lenge. Isme naye boxes, ek alias, alias se badlaav, ek variable jo door chala jaata hai, ek follow aur ek link hai, to ye har tarah ka command use karta hai.

Kuch observations:

- Har command **ek** chhota kaam karta hai: ek map write, ya ek array write, ya `print` ke liye ek walk.
- Command ka matlab sirf abhi ki haalat par nirbhar hai, kabhi beete hue par nahi. To kram me ek saada simulation sahi hai.
- Sirf `print` ka kaam `O(1)` nahi, aur uska kharcha theek utna hai jitni values wo print karta hai.

### Brute force

Sabse seedha idea: language ke apne objects use karo, kyunki wo pehle se script ke boxes jaisa bartaav karte hain.

```python
class Box:
    def __init__(self, val):
        self.val = val
        self.next = None

var = {}
# X = new V      ->  var[X] = Box(V)
# X = Y          ->  var[X] = var[Y]
# X = Y.next     ->  var[X] = var[Y].next
# X.next = Y     ->  var[X].next = var[Y]
# X.val = V      ->  var[X].val = V
```

Python me `var[X] = var[Y]` reference copy karta hai, kabhi object nahi. To ye program lagbhag sanyog se sahi hai: language pehle se script ka niyam maanti hai. Iska kharcha `O(m + P)` hai, jahan `P` print hui values ki ginti hai. Ye hamara **checker** hai.

Kya kuch sudhaarne ko hai? Big-O me nahi: har command padhna hai aur har print hui value likhni hai. Jo sudhaar sakte hain wo roop hai. C me references nahi hain, kai languages me har box ke liye `new` dheema hai, aur exam me tum har arrow **dekhna** chahte ho. Array pool teeno deta hai.

### Optimal

Wahi simulation, pool par. Har command ek ya do lines ban jaata hai:

```python
if p[0] == "print":
    box = var[p[1]]
    vals = []
    while box != 0:
        vals.append(str(val[box]))
        box = nxt[box]
    out.append(" ".join(vals) if vals else "null")
elif p[0].endswith(".next"):
    nxt[var[p[0][:-5]]] = 0 if p[2] == "null" else var[p[2]]
elif p[0].endswith(".val"):
    val[var[p[0][:-4]]] = int(p[2])
elif p[2] == "new":
    val.append(int(p[3]))
    nxt.append(0)
    var[p[0]] = len(val) - 1
elif p[2].endswith(".next"):
    var[p[0]] = nxt[var[p[2][:-5]]]
else:
    var[p[0]] = 0 if p[2] == "null" else var[p[2]]
```

Command ko hisson me kaise todein? Har command single spaces se alag kuch shabd hai, to hum line ko spaces par todte hain. `print` me 2 shabd hain, `X = new V` me 4, aur baaki har command me 3. Field wala naam, jaise `q.next` ya `r.val`, ek hi shabd rehta hai, aur variable ka naam paane ke liye hum aakhri 5 letters (`.next`) ya 4 letters (`.val`) kaat dete hain. Jo languages shabd-shabd padhti hain (C, Java ki `In` class, JavaScript), unme hum wahi ginti use karte hain: pehla shabd padho; agar wo `print` hai, ek aur padho; warna `=` aur teesra shabd padho, aur chautha shabd sirf tab padho jab teesra shabd `new` ho.

Checks ka kram zaroori hai. Hum pehle **left side** dekhte hain: `print`, `X.next`, `X.val`. Uske baad hi saade `X = …` ki right side dekhte hain: `new`, `Y.next`, ya koi naam ya `null`.

Chalo pehla sample haath se chalate hain. Har box ko hum `[number: val → next]` likhte hain.

```text
command        variables              boxes
p = new 5      p=1                    [1: 5 -> 0]
q = new 8      p=1 q=2                [1: 5 -> 0] [2: 8 -> 0]
q.next = p     p=1 q=2                [1: 5 -> 0] [2: 8 -> 1]
r = q          p=1 q=2 r=2            same
r.val = 9      p=1 q=2 r=2            [1: 5 -> 0] [2: 9 -> 1]
print q        walk 2 -> 1            prints "9 5"
q = new 4      p=1 q=3 r=2            [3: 4 -> 0] added
s = r.next     p=1 q=3 r=2 s=1        same
s.next = q     p=1 q=3 r=2 s=1        [1: 5 -> 3]
print r        walk 2 -> 1 -> 3       prints "9 5 4"
```

Rows ko ek-ek karke dekho aur note wala sawaal poochho: box ya arrow?

- `r = q`: arrow. `r` ko number 2 milta hai. Box 2 ke ab do naam hain.
- `r.val = 9`: box. Box 2 badalta hai, aur `q` ise dekhta hai kyunki `q` bhi 2 hai.
- `q = new 4`: arrow. Sirf `q` hilta hai, 3 par. `r` abhi bhi 2 hai. Kuch nahi khota: box 2 abhi bhi box 1 ki taraf point karta hai.
- `s = r.next`: arrow. `s` ko `nxt[2]` milta hai, jo 1 hai.
- `s.next = q`: box. Box 1 ab box 3 ki taraf point karta hai. `p` bhi box 1 ki taraf point karta hai, to yahan `print p` `5 4` dikhata.

Dono prints `9 5` aur `9 5 4` dete hain. Match karta hai.

Ye rahi `s.next = q` se theek pehle aur theek baad ki tasveer, baayein variables aur daayein boxes:

```text
before:  r --> [2: 9] --> [1: 5] --> null        q --> [3: 4] --> null
                          ^
         p, s ------------+

after:   r --> [2: 9] --> [1: 5] --> [3: 4] --> null
                          ^          ^
         p, s ------------+          +---- q
```

Box 1 ke andar ek arrow badla. Koi variable nahi hila. Usi ek write ki wajah se ab `r` aur `p` dono 4 wale box tak pahunchte hain.

Ab doosra sample, jo `null` ke baare me hai.

```text
command        variables              boxes
x = new 1      x=1                    [1: 1 -> 0]
y = x.next     x=1 y=0                same
print y        y is 0                 prints "null"
z = new 2      x=1 y=0 z=2            [2: 2 -> 0]
z.next = x     x=1 y=0 z=2            [2: 2 -> 1]
x = null       x=0 y=0 z=2            same
print z        walk 2 -> 1            prints "2 1"
print x        x is 0                 prints "null"
z.next = null  x=0 y=0 z=2            [2: 2 -> 0]
print z        walk 2                 prints "2"
```

`x = null` sirf `x` ko hilata hai. Box 1 abhi bhi box 2 se pahuncha ja sakta hai, to `print z` abhi bhi `2 1` dikhata hai. Phir `z.next = null` wo arrow kaat deta hai, aur box 1 tak koi nahi pahunch sakta. Java me garbage collector use free karta; C++ me `new` ke saath ye leak hota; hamare pool me ye bas bina kaam ke pada rehta hai.

> **Note:** `print` ka loop `val[box]` padhne se **pehle** `box != 0` jaanchta hai. `while` loop apni shakal se hi aisa karta hai. `do … while` loop pehle padhta hai aur baad me jaanchta hai, aur yahi wo shakal hai jo `x` ke `null` hone par `print x` par crash hoti hai.

Simulation hamesha sahi kyun hai? Table ka har command haalat (boxes aur variables) me ek badlaav batata hai, aur hamara code theek wahi badlaav karta hai aur kuch nahi: teen "arrow hilao" commands ke liye map writes, do "box badlo" commands ke liye array writes, aur `print` ke liye sirf padhne wala walk. Kyunki har command ke baad haalat script ke matlab se milti hai, har `print` asli chain dekhta hai.

Ab kuch galat raaste jo dekhne layak hain.

**Galat raasta 1: "`X = Y` box copy karta hai".** Jo program `X = Y` par `Y` ke `val` aur `next` ke saath naya box banata hai, wo `r` ko 8 wale box ki apni copy deta hai. Phir `r.val = 9` copy badalta hai, aur `print q` `8 5` dikhata hai. **Seekh: pointers ya references ke beech assignment arrow copy karta hai. Agar object ki copy chahiye, to use jaan-boojh kar `new` se banana padega.**

**Galat raasta 2: copy jodna.** Ek C++ program `X.next = Y` par `x->next = new Node(*y);` karta hai. Chain pehle sahi dikhti hai, par baad me `Y` se kiye badlaav nahi dikhte. Test `a = new 1`, `b = new 2`, `a.next = b`, `b.val = 5`, `print a` me ye `1 5` ki jagah `1 2` print karta hai. **Seekh: jodne ka matlab khud node ki taraf point karna hai. Copy kiya node alag node hai, chahe values same hon.**

**Galat raasta 3: jaanchne se pehle padhna.** Ek Java `do … while` loop `cur.val` print karta hai aur phir `cur != null` jaanchta hai. Doosre sample par `print y` `NullPointerException` phenkta hai. **Seekh: har `x.val` ya `x->val` ke chalne se pehle "kya `x` yahan null ho sakta hai?" ka jawab chahiye.**

Ek shaant galat idea bhi ek line ke layak hai: kuch log `X.next = Y` par box me `Y` ka **naam** rakhte hain, aur print ke waqt use dhoondhte hain. Tab baad ka `Y = new …` `X` ki chain badal deta. Aisa nahi hota: `X.next = Y` `Y` ka arrow **abhi** copy karta hai, aur `Y` ke baad ke hilne se fark nahi padta.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya box 0 reserved hai, taaki `0` ka matlab `null` ho? Haan.
- Kya hum right side se pehle left side (`print`, `.next`, `.val`) jaanchte hain? Haan.
- Kya `X = Y` box number copy karta hai, kabhi box nahi? Haan.
- Kya `X.next = null` aur `X = null` 0 dete hain? Haan.
- Kya `print` `val` padhne se pehle 0 jaanchta hai? Haan.

Har command ke shabd `main` me padhe jaate hain: `print` ke liye do shabd, `X = new V` ke liye chaar, baaki ke liye teen. C variables ko apni ek chhoti hash table me rakhta hai, kyunki C me map nahi hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har frame ek command hai, uske kaam ke naam ke saath: naya box, alias, follow, link, value ka badlaav ya print.

[[visual:arrow-script-dry-run]]

### Time complexity kya hai?

Print ke alawa paanchon commands `O(1)` hain: ek ya do array ya map operations (hash map lookup average me `O(1)` hai, zyada se zyada 6 letters ke naamon ke saath). Ek `print` har print hui value ka ek step leta hai. To time complexity `O(m + P)` hai, jahan `P ≤ 10^5` print hui values ki kul ginti hai.

### Space complexity kya hai?

Har `new` par zyada se zyada ek box, to zyada se zyada `m` boxes, plus har naam ki ek map entry. `O(m)` space.

### Dilchasp observations

- Pool me boxes kabhi free nahi hote. Jis box tak na koi variable na koi box pahunch sake wo garbage hai. Is samasya me garbage nuksaan nahi karta; der tak chalne wale C++ program me ye leak hota.
- "Koi cycle nahi" ka vaada hi `print` ko surakshit banata hai. Iske bina `a.next = a` aur `print a` kabhi khatam nahi hote. Agla chapter sikhata hai aise loop ko kaise pakdein.
- Wahi paanch lines asli pointers se likhi ja sakti hain: `var[X] = var[Y]`, `var[X] = var[Y]->next`, `var[X]->next = var[Y]`, `var[X]->val = V`. Pool version aur pointer version wahi boxes aur arrows hain.
- Naam aazaadi se dobara use ho sakte hain. Jab `q = new 4` chalta hai, naam `q` bas kahin aur point karne lagta hai; purana box apni jagah aur apne links rakhta hai.
- "Box ya arrow?" wahi sawaal hai jo lesson ne har line ke liye poocha tha. Interviewers bhi "ye kya print karega?" snippets me yahi sawaal jaanchte hain.

### Aam galtiyan

- `X = Y` par box copy karna.
- `X.next = Y` par copy jodna.
- `print` me `null` variable ka `val` padhna.
- Left side se pehle right side jaanchna, jisse `a.next = b` ko "`a.next` ek variable hai" padha jaata hai.
- C++ me apne helper ke liye `std::ref` ya koi aur library naam use karna.
- Bhoolna ki `X = Y.next` `Y` ka box **abhi** padhta hai: agar baad me box links badlein, to `X` unke saath nahi chalta.
- Shabd `null` ko variable naam samajh kar map me dhoondhna.

### Brute force ke saath testing

Objects wala brute force stress test ka swabhavik saathi hai, kyunki wo language ke apne references use karta hai. Generator maayne rakhta hai: use script likhte-likhte simulate karni chahiye, taaki har padha naam assigned ho, har `.next` aur `.val` non-null variable par ho, aur koi link cycle na banaye (hum box ko sirf **baad me** bane box se jodte hain, jo kabhi loop band nahi kar sakta). Use kai aliases banane chahiye jinke baad ek naam se badlaav aur doosre naam se print ho, aur kai `null` variables jo print hon.

### Hamare tests kaunse edge cases jaanchte hain

Ek box aur ek print, shuru se `null` variable, alias se print, sabse lamba naam sabse chhoti aur sabse badi values ke saath, jude box se badlaav, alias ko door le jaana, `null` arrow follow karna, beech ka box kaatna, hilaya aur saaf kiya tail pointer, `a = a`, aur `3 · 10^4` commands ki scripts, jinme tail pointer se bani lambi chain bhi hai jo kai baar print hoti hai.

### Interview follow-ups

- "`X = copy Y` jodo, ek box ki asli copy." `val[var[Y]]` aur `nxt[var[Y]]` ke saath ek naya box jodo, aur `X` ko uski taraf point karao.
- "`delete X` jodo." Pool me box ko mara hua mark karo; kisi doosre naam se baad ka koi bhi use dangling pointer hai, aur tumhara program use report kar sakta hai.
- "Cycles allow karo, aur `print` ko pehle dohraye box par rok do." Walk ke dauraan har box par ek `seen` mark rakho, jaise desk-referral wali samasya me.
- "`X == Y` jodo, jo `true` ya `false` print kare." Do box numbers compare karo, values nahi: barabar `val` wale do alag boxes barabar nahi hain, bilkul Java objects ya C++ pointers par `==` ki tarah. Iski jagah `val` compare karna phir se value-versus-identity wali galti hai.

**Reflection: pointer code ki har line ya to ek box badalti hai ya ek arrow hilati hai; boxes ko pool me aur naamon ko map me rakho, aur sabse peechida "ye kya print karega?" sawaal bhi kuch array writes ban jaata hai.**
