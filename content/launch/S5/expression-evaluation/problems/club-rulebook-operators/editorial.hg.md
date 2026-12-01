## Samasya

**Operator symbols ki ek table di hai, har ek ke saath ek level (1 se 9) aur ek direction (`L` ya `R`). Ek-letter operands aur brackets wali `t` infix lines ko postfix me badlo. Ise ek function `toPostfix(s, prec, right)` se likho, bina recursion ke.**

```text
Input          Output
3              abc@#
# 2 L          abc@@
@ 5 R          ab#cd@$
$ 2 L
3
a#b@c
a@b@c
(a#b)$c@d
```

`a#b@c` hai `a#(b@c)`, to `@` pehle nikalta hai: `abc@#`. `a@b@c` hai `a@(b@c)` kyunki level 5 right se left group hota hai: `abc@@`. `(a#b)$c@d` me pehle bracket hota hai, phir `c@d` (level 5), phir `$`: `ab#cd@$`.

## Samasya samjho

Turant code par mat koodo. Ye lesson ka shunting-yard tareeka hai, par ek aise mod ke saath jo test karta hai ki tum ise sach me samajhte ho ya nahi: operators `+ - * / ^` nahi hain. Unki taakat aur direction input se aati hai. Agar tumhare code me kahin bhi `if (c == '*')` hai, to wo pehle se galat hai. Sab kuch table se aana chahiye.

> **Note:** Interview me "ab operators ek table me diye hain" jaisa sawaal check karta hai ki tumhara shunting-yard do properties, level aur direction, se chalta hai ya ratte hue cases se. Jaldi keh do: "algorithm hamesha bas do levels milata hai aur ek direction dekhta hai". Wahi ek vaakya poora hal hai.

Chalo statement ko uske **key hisson** me todte hain:

- **Table** 18 tak symbols deti hai. Har ek ke liye: ek **level** `1..9` (ooncha zyada kas kar baandhta hai) aur ek **direction** `L` ya `R`.
- Ek level ke operators hamesha ek direction share karte hain, to "barabar level" kabhi directions nahi milata.
- Har line ek valid **infix** expression hai: ek-letter operands, table ke symbols, brackets.
- Hum **postfix** form print karte hain: operands usi order me, har operator apne do operands ke theek baad, bina brackets.
- Lines lambi aur **gehri nested** ho sakti hain, to koi recursion nahi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
string toPostfix(const string& s, const array<int, 128>& prec, const array<bool, 128>& right) {
    // out: the postfix built so far; ops: a stack of '(' and waiting operators
    // a letter goes straight to out
    // an operator first sends every waiting operator that must happen before it, then waits itself
    // at the end, send everything that still waits
}
```

Har line abhi nahi pata. Par ye pata hai ki isme koi arithmetic nahi: jawab input ke characters ka naya order hai, bina brackets ke.

### Input ke baare me sawaal

- Kitne symbols? **1 se 18**, `+-*/^%&|<>~?@#$=:;` me se chune.
- Kya koi level khaali ho sakta hai, ya kai symbols use kar sakte hain? **Dono.** Levels ka lagaataar hona zaroori nahi.
- Kya line ek akela letter ho sakti hai? **Haan**, aur uska postfix wahi letter hai.
- Kya unary operators hain? **Nahi.** Har symbol binary hai.
- Lines kitni lambi hain? Sab milakar zyada se zyada `2 · 10^5` characters, aur ek line lagbhag `5 · 10^4` brackets gehri nested ho sakti hai.

### Niyamon ke baare me sawaal

- Kya bada number "pehle hota hai" ka matlab hai? **Haan.** Level 9 sabse kas kar baandhta hai.
- Ek hi level ke do operators me kaun tay karta hai? Unki saajhi direction: `L` ka matlab left wala pehle, `R` ka matlab right wala pehle.
- Kya brackets levels ko harate hain? **Haan.** Bracket hamesha ek operand ki tarah hota hai.
- Kya output unique hai? **Haan.** Niyam har line ko theek ek tree dete hain, aur tree ka theek ek postfix form hai.

### Table ke baare me sawaal

- Kya table saari lines ke liye ek hai? **Haan**, har test ki ek rulebook.
- Kya table ka koi symbol saari lines se gayab ho sakta hai? **Haan**, aur ye theek hai.
- Kya levels order me diye hain? **Nahi.** Table ki lines kisi bhi order me aati hain, to ye mat maano ki pehla symbol sabse kamzor hai.

### Output ke baare me sawaal

- Kya output me brackets aate hain? **Kabhi nahi.** Postfix ko unki zaroorat nahi.
- Kya letters apna order rakhte hain? **Haan.** Sirf operators khisakte hain. Ek jaldi sanity check: apne output aur input se operators hatao (aur input se brackets); tumhe wahi letters usi order me milne chahiye.
- Har output line kitni lambi hai? Letters ki ginti plus operators ki ginti, to input line se kabhi lambi nahi.

> **Note:** "Ek level, ek direction" input ka vaada hai, aur algorithm uspar tika hai. Agar `#` level 2 `L` hota aur `$` level 2 `R`, to line `a#b$c` ka koi saaf matlab na hota. Achhe problem statements aise cases hata dete hain, aur achhe solutions unke liye apne niyam nahi gadhte.

### Ek lambi line haath se padhna

Rulebook `+ 1 L`, `< 1 L`, `* 4 L`, `^ 7 R` aur line `a+b*c^d^e<f` lo. Ise waise group karo jaise club ka member karta, sabse mazboot level pehle:

```text
a+b*c^d^e<f
a+b*(c^(d^e))<f        level 7, right to left
a+(b*(c^(d^e)))<f      level 4
(a+(b*(c^(d^e))))<f    level 1, left to right: + before <
```

To postfix hai `abcde^^*+f<`. Dhyan do ki `+` aur `<` alag symbols hain par ek level ke, to wo saadharan arithmetic ke `+` aur `-` ki tarah bartaav karte hain: left se right.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain, table `# 2 L`, `@ 5 R`, `$ 2 L` ke saath.

```text
a#b@c      ->   a#(b@c)       ->   abc@#
```

**Kyun ye example?** **Alag** levels ke do operators. Mazboot `@` ko `b` lena hai, to use `#` se pehle output tak pahunchna hai, jabki wo uske baad likha gaya.

```text
a@b@c      ->   a@(b@c)       ->   abc@@
```

**Kyun ye example?** Direction `R` wale **ek hi** level ke do operators. Right wala `@` pehle jaata hai. Direction `L` ke saath jawab `ab@c@` hota.

```text
(a#b)$c@d  ->   (a#b)$(c@d)   ->   ab#cd@$
```

**Kyun ye example?** Isme ek bracket aur teen operators hain. `#` aur `$` level 2 share karte hain, par bracket `#` ko andar rakhta hai; `@` `$` se mazboot hai, to `c@d` `$` se pehle jaata hai.

Doosra sample table `~ 1 R`, `% 3 L` use karta hai:

```text
a~b~c%d    ->   a~(b~(c%d))   ->   abcd%~~
a%b%c~d    ->   ((a%b)%c)~d   ->   ab%c%d~
```

Yahan **kamzor** level right-to-left wala hai. Ye aam "sirf `^` right-associative hai, aur wo sabse mazboot hai" ka ulta hai, to jo code maanta hai ki right-associative operator hamesha top par hai, wo toot-ta hai. Saadharan arithmetic me kamzor right-to-left operator kabhi nahi dikhta, par asli languages me dikhta hai: C, Java aur JavaScript me assignment `=` sabse kamzor operators me se ek hai aur right se left group hota hai, to `x = y = 5` dono ko set karta hai. Rulebook bas aise cases ko aam bana deti hai.

Kuch observations:

- Letters turant output me jaate hain, apne order me.
- Operator padhte hi output me nahi ja sakta: uska right operand abhi padha nahi gaya.
- Stack par intezaar karta operator tab **poora** hota hai jab kuch aisa aaye jise wo beech ke operand ki ladaai me hara de.
- To poora sawaal ye hai: jab naya operator `c` intezaar karte operator `o` se milta hai, to unke beech ka operand kise milta hai?

### Beech ka operand kise milta hai?

`x o y c z` dekho, jahan `o` stack par intezaar kar raha hai aur `c` abhi padha gaya. Operand `y` dono me se ek ka hai.

- Agar `o` ka level **ooncha** hai, `y` `o` ke saath jaata hai. To `o` poora hai: use output me bhejo.
- Agar `o` ka level **neecha** hai, `y` `c` ke saath jaata hai. To `o` intezaar karta rehta hai; `c` ko uske upar push karo.
- Agar levels **barabar** hain aur direction `L` hai, `y` left wale, `o`, ke saath jaata hai: `o` ko bahar bhejo.
- Agar levels **barabar** hain aur direction `R` hai, `y` right wale, `c`, ke saath jaata hai: `o` intezaar karta hai.

Aur stack par `(` ek deewar hai: bracket ke andar ka kuch bhi bahar se operand nahi le sakta.

Ye rahe chaaro cases saath-saath, `x o y c z` ke liye jahan `o` intezaar kar raha hai aur `c` aa raha hai:

```text
levels          direction   y goes with   what happens to o
o > c           any         o             moved to the output now
o < c           any         c             stays; c is pushed on top
o == c          L           o             moved to the output now
o == c          R           c             stays; c is pushed on top
```

Sirf do rows kuch khisakati hain, aur unhe ek test me joda ja sakta hai: "`o` mazboot hai, ya barabar hai aur direction `L` hai".

Yahi poora algorithm hai. Dhyan do ki ye bas do **levels** milata hai aur ek **direction** padhta hai. Symbols khud kabhi maayne nahi rakhte.

Postfix unique kyun hai? Har operator ke do operands niyamon se tay hain: upar ki chaar-case table padosi operators ki har jodi ke liye tay karti hai ki beech ka operand kise mile, aur baaki brackets tay karte hain. To line theek ek tree batati hai. Tree ka theek ek postfix walk hai (left subtree, right subtree, node). Isliye har sahi program ko wahi string print karni hogi, aur isiliye checker outputs ko bilkul barabar milata hai.

### Brute force

Sabse natural dheema tareeka wahi hai jo hum pencil se karte hain: "wo operator dhoondho jo pehle jaata hai, use uske do operands se chipkao, dohraao".

- Pehla sabse andar wala bracket lo (ya agar bracket nahi to poori line).
- Uske andar saare operators scan karo aur wo dhoondho jo pehle jaana chahiye: sabse ooncha level; barabar walon me, direction `L` ho to sabse left wala, `R` ho to sabse right wala.
- Us operator aur uske do operands ko ek tukde se badlo: `left + right + operator`.
- Jab tak bracket me ek tukda na bache dohraao; phir bracket hatao aur aage badho.

```python
while len(part) > 1:
    best = -1
    for j in range(1, len(part), 2):
        op = part[j]
        if best == -1 or prec[op] > prec[part[best]] or (prec[op] == prec[part[best]] and right[op]):
            best = j
    part[best - 1:best + 2] = [part[best - 1] + part[best + 1] + part[best]]
```

Tie ka niyam comparison me chhupa hai: `L` level ke liye pehla mila hi best rehta hai (hum sirf sakht oonche level par badalte hain), aur `R` level ke liye baad ka barabar wala use badal deta hai, to sabse right wala jeetta hai.

Ye sahi hai. Chalo ise `~ 1 R`, `% 3 L` ke saath `a~b~c%d` par chalaate hain:

```text
pieces                     strongest      glue
a ~ b ~ c % d              % (level 3)    c d %  ->  cd%
a ~ b ~ cd%                ~ ~ equal, R:  the right ~  ->  bcd%~
a ~ bcd%~                  ~              abcd%~~
```

Jawab `abcd%~~` match karta hai. Par har round bache saare operators scan karta hai, aur har chipkana strings copy karta hai. Bina brackets ki `10^5` operators wali line ko `10^5` rounds chahiye, har ek `10^5` steps tak: kul lagbhag `5 · 10^9`. Brackets wali gehri line bhi har `)` ke liye shuruaat se dobara scan karti hai. Dono bahut dheeme hain.

Brute force likhne ka ek aur tareeka **precedence climbing** hai, ek recursive tareeka: `expr(min_level)` ek operand padhta hai, phir un operators ko leta rehta hai jinka level kam se kam `min_level` hai; har ek ke liye wo apni right side direction `L` ho to `expr(level + 1)` se, `R` ho to `expr(level)` se padhta hai.

```python
def expr(min_level):
    left = primary()
    while next_is_operator() and prec[peek()] >= min_level:
        op = take()
        rhs = expr(prec[op] if right[op] else prec[op] + 1)
        left = left + rhs + op
    return left
```

Ye chhota hai, time me linear hai, aur direction ka niyam bahut saaf dikhata hai: `R` ke liye right side me wahi level phir aa sakta hai, `L` ke liye nahi. Iski kamzori gehraai hai. `a@b@c@...` jaisi right chain har operator par ek call karti hai, aur har bracket aur jodta hai, to `5 · 10^4` levels wali line stack overflow karti hai. Hum ise sirf chhote tests par checker ki tarah use karte hain.

### "Sabse mazboot pehle" sach me kitna dheema hai?

```text
line                                   rounds        steps per round   total
flat, 10^5 operators, no brackets      10^5          up to 10^5        about 5 * 10^9
deep, 5 * 10^4 nested brackets         5 * 10^4      up to 2 * 10^5    about 10^10
shunting-yard, any line                one pass      -                 about 2 * 10^5
```

Pehli do rows hamare anti tests hain. C++ me bhi ye kai seconds lete; Python me usse kahin zyada. Teesri row wo tareeka hai jo hum aage banayenge.

### Optimal

Shunting-yard "beech ka operand kise mile" ka faisla usi pal karta hai jab doosra operator padha jaata hai, to kuch bhi dobara scan nahi hota.

- `out`: banta hua postfix.
- `ops`: `(` aur intezaar karte operators ka stack.

Line ko left se right padho:

- **Letter:** use `out` me jodo.
- **`(`:** use push karo.
- **`)`:** `ops` se operators `out` me bhejo jab tak top `(` na ho; phir `(` hata do.
- **Level `p` wala operator `c`:** jab tak `ops` ka top ek operator hai (`(` nahi) aur
  - uska level `p` se **ooncha** hai, ya
  - uska level `p` ke **barabar** hai aur `c` ki direction `L` hai,

  use `out` me bhejo. Phir `c` push karo.
- **Line ka end:** `ops` par bacha sab `out` me bhejo.

```python
def to_postfix(s, prec, right):
    out, ops = [], []
    for c in s:
        if "a" <= c <= "z":
            out.append(c)
        elif c == "(":
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                out.append(ops.pop())
            ops.pop()
        else:
            p = prec[c]
            while ops and ops[-1] != "(" and (prec[ops[-1]] > p or
                                              (prec[ops[-1]] == p and not right[c])):
                out.append(ops.pop())
            ops.append(c)
    while ops:
        out.append(ops.pop())
    return "".join(out)
```

Dhyan do ki shart `right[c]` use karti hai, **naye** operator ki direction. Kyunki barabar levels direction share karte hain, levels barabar hone par `right[c]` aur `right[top]` ek hi hain, to koi bhi chalega; `c` wali padhna aam aadat hai.

Chalo ise `# 2 L`, `@ 5 R`, `$ 2 L` ke saath `(a#b)$c@d` par haath se chalaate hain. Stack neeche se upar likha hai.

```text
char  action                                           out        ops
(     push                                             -          [(]
a     to out                                           a          [(]
#     top is '(': push                                 a          [(, #]
b     to out                                           ab         [(, #]
)     move # to out, drop '('                          ab#        []
$     ops empty: push                                  ab#        [$]
c     to out                                           ab#c       [$]
@     top $ is level 2 < 5: push                       ab#c       [$, @]
d     to out                                           ab#cd      [$, @]
end   move @, then $                                   ab#cd@$    []
```

Aur `~ 1 R`, `% 3 L` ke saath `a~b~c%d` par:

```text
char  action                                           out        ops
a     to out                                           a          []
~     push                                             a          [~]
b     to out                                           ab         [~]
~     top ~ equal level, direction R: do not pop; push ab         [~, ~]
c     to out                                           abc        [~, ~]
%     top ~ is weaker: push                            abc        [~, ~, %]
d     to out                                           abcd       [~, ~, %]
end   move %, ~, ~                                     abcd%~~    []
```

Dono match karte hain.

Aur doosre sample ki doosri line `a%b%c~d` par, jahan mazboot level `L` hai:

```text
char  action                                           out        ops
a     to out                                           a          []
%     push                                             a          [%]
b     to out                                           ab         [%]
%     top % equal level, direction L: move it out      ab%        []
      push %                                           ab%        [%]
c     to out                                           ab%c       [%]
~     top % is stronger: move it out; push ~           ab%c%      [~]
d     to out                                           ab%c%d     [~]
end   move ~                                           ab%c%d~    []
```

Jawab `ab%c%d~` hai, jo `((a%b)%c)~d` hai.

Tareeka sahi kyun hai? Ye raha invariant: kisi bhi pal, aakhri `(` ke upar `ops` ke operators neeche se upar **sakht badhti** taakat me hain (ek barabar `R` operator ko doosre ke upar "zyada mazboot" gina jaata hai, kyunki wo pehle hoga). Operator output me theek tab jaata hai jab usi bracket gehraai par uske right ka agla operator is matlab me usse mazboot nahi hota, ya uska bracket band hota hai, ya line khatam hoti hai. Har case me uske aur padhne ki jagah ke beech ka sab kuch pehle hi poora hokar output ho chuka hai, to uska right operand poora hai aur left operand uske push hone se pehle poora ho chuka tha. Postfix use theek tabhi chahta hai: apne do operands ke theek baad.

> **Note:** Har operator ek baar push hota hai aur ek baar output me jaata hai. Har letter ek baar jodta hai. To kaam line ki lambai ke bilkul anupaat me hai, table chahe jaisi ho ya brackets chahe kitne gehre hon.

Ek galat mod jo dekhne layak hai: table se direction padhna aur phir use use karna bhool jaana.

```cpp
while (!ops.empty() && ops.back() != '(' && prec[ops.back()] >= prec[c]) { /* pop */ }
```

Ye lesson ka `+ - * /` wala niyam hai, aur har `L` level ke liye sahi hai. `R` level ke liye ye barabar par pop karta hai, to `a@b@c` ban jaata hai `ab@c@`, jiska matlab `(a@b)@c` hai. **Seekh: "barabar par pop" left-to-right operators ki property hai, shunting-yard ki nahi; jab direction input se aaye, to niyam bhi wahin se aana chahiye.**

Doosra galat mod: stack khaali karne wala aakhri loop bhool jaana. Tab line ke end par intezaar karta har operator kho jaata hai: `a#b@c` sirf `abc` print karta hai. `(a#b@c)` jaisi lines par ye aasaani se chhoot jaata hai, jahan closing bracket end se theek pehle stack khaali kar deta hai.

Teesra galat mod khud sabse-mazboot-pehle wala tareeka hai: sahi jawab, lambi flat lines aur gehri lines par bahut dheema.

Chautha galat mod, kam aam par asli: levels ki jagah **symbols** milana, jaise `ops.back() >= c` se. Ye character codes milata hai (`#` 35 hai, `@` 64), jinka rulebook se koi lena-dena nahi. Ye kismat se kisi test ko paas bhi kar sakta hai, agar codes levels jaise order me hon. Hamesha `prec[...]` dekho.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya har faisla **table** se hota hai, code me koi symbol likhe bina? Haan.
- Kya operator **oonche** level par hamesha pop karta hai, aur **barabar** level par sirf direction `L` ke liye? Haan.
- Kya har pop loop `(` par rukta hai? Haan.
- Kya `)` par `(` hataaya jaata hai, aur output me kabhi nahi likha jaata? Haan.
- Kya har line ke end par stack khaali hota hai? Haan.
- Kya koi recursion hai? Nahi.
- Kya ek-symbol wali rulebook dono directions me chalti hai? Haan: wahi do tests use cover karte hain.
- Kya ek-letter wali line bas wahi letter print karti hai? Haan: wo `out` me jaata hai, aur stack khaali rehta hai.

[[code-tabs]]

Table character code se indexed do arrays (size 128) me rakhi hai, to lookup ek array access hai. C aur Java me ye arrays global hain ya pass kiye jaate hain; Python aur JavaScript me dictionary ya `Map` utna hi aasaan hai. Output me kabhi brackets nahi hote, to uski lambai zyada se zyada input jitni hai, aur C use usi size ke buffer me likh sakta hai.

Java aur C me table arrays khud character se indexed hain (`prec[c]`), jo chalta hai kyunki har symbol 128 se neeche ka saada ASCII character hai. C++ me cast `(unsigned char)c` index ko non-negative rakhta hai, un systems par bhi jahan `char` signed hota hai. JavaScript ek-character string se uske level tak ek `Map` use karta hai.

Table padhna hi akela naya input code hai. Table ki har line teen tokens hai: symbol, level aur direction letter. Unhe strings ki tarah padho aur symbol ka pehla character lo. `<` aur `>` jaise kuch symbols shells me aur kuch languages ke string escapes me khaas hote hain, par saade token reader me wo bas characters hain. Expressions me spaces nahi, to har ek ek token ki tarah padha jaata hai.

Dekho ye hissa kitna chhota hai. Asli kaam "beech ka operand kise mile" ke chaar-case jawab me tha. Jab wo table dimaag me saaf ho jaaye, to code lesson ka converter hai do lookups jod kar, aur club captain jo bhi rulebook banaye, ye wahi rehta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalta dekhte hain. Har step ek operator ko stack chhod kar output me jaate dikhata hai; har line apne poore postfix ke saath khatam hoti hai.

[[visual:club-rulebook-dry-run]]

### Ise test kaise karein?

- Standard table (`+ - 1 L`, `* / 2 L`, `^ 3 R`) ke saath tumhara output lesson ke converter se match hona chahiye: `a+b*c` deta hai `abc*+`, `a^b^c` deta hai `abc^^`, `a-b-c` deta hai `ab-c-`.
- Jis table me **sabse neecha** level `R` hai, us operator ki chains me saare operators end me aane chahiye: `a~b~c` deta hai `abc~~`.
- Ek symbol wali table: `a=b=c` `L` ke liye deta hai `ab=c=` aur `R` ke liye `abc==`.
- Aisi line jo intezaar karte operator ke saath khatam hoti hai: `a#b@c` ko apne saare operators print karne chahiye.
- Random testing ke liye chhoti lines par recursive precedence-climbing brute force se milao.

Hamare tests ek generator se aate hain jo pehle ek random rulebook banata hai (1 se 12 symbols, 1 se 9 levels, har level ki random direction), phir random expression trees banata hai aur har ek ko sirf un brackets ke saath infix me likhta hai jo rulebook ko chahiye, kabhi extra ke saath. Khaas tests standard table, ek symbol, right-to-left chains, `10^5` operators ki flat lines, aur `5 · 10^4` gehri nested lines use karte hain.

### Time complexity kya hai?

Har character ek baar sambhala jaata hai, aur har operator ek baar push aur ek baar pop hota hai. Time complexity har line ke liye `O(n)` hai, kul `O(total length)`. Sabse-mazboot-pehle wala tareeka flat line par `O(n^2)` tha.

### Space complexity kya hai?

Stack aur output ke liye `O(n)`. Table `O(1)` hai: 128 entries.

### Dilchasp observations

- Shunting-yard ko kabhi jaanna nahi padta ki operator **karta** kya hai, bas ye ki wo kitna kas kar baandhta hai aur kis taraf jhukta hai. Isiliye ek implementation har rulebook ke liye chalta hai.
- Kyunki barabar levels direction share karte hain, niyam kisi bhi operator ki direction padh sakta hai; agar rulebook ek level par alag directions allow karti, to matlab khud saaf na hota.
- Postfix letters ko order me rakhta hai aur sirf operators khisakata hai, bilkul notations ke beech har conversion ki tarah.
- Levels ka lagaataar hona zaroori nahi. Sirf do levels ke beech `>`, `==`, `<` maayne rakhta hai, to levels `2, 5, 9` bilkul `1, 2, 3` jaisa bartaav karte hain.
- Wahi table kisi bhi programming language ke aam operators bata sakti hai. Darjanon operator levels wali languages (C me lagbhag 15) ke asli parsers aksar aisi hi table se chalne wale shunting-yard ya precedence climbing hote hain.
- Table ke **neeche** ka `R` level poori line ko right ki taraf jhuka deta hai: `a~b~c~d` hai `a~(b~(c~d))`, aur har `~` end tak stack par intezaar karta hai.
- Ek `L` symbol `#` ke liye `a#b#c#d` ka postfix `ab#c#d#` hai: har `#` agla aate hi nikal jaata hai. `R` symbol ke liye ye `abcd###` hai: sab end tak intezaar karte hain. Ye do shapes is baat ke do chhor hain ki operators stack par kitni der rukte hain.

### Aam galtiyan

- Har level ke liye barabar par pop, `R` ko anadekha karke.
- Line ke end par stack khaali karna bhool jaana.
- Output me `(` ya `)` likhna.
- `(` ke paar pop karna.
- Ye maanna ki right-to-left level hamesha sabse mazboot hai.
- Table padhne ki jagah aam `+ - * / ^` levels hard-code karna.
- Har step ke baad sabse mazboot operator dobara scan karna.
- Level ko character ki tarah padh kar characters milana: agar levels kabhi do digits ke hote to `'9' > '10'` toot jaata. Number me badlo.

### Hamare tests kaunse edge cases check karte hain

Akele letters, ek symbol wali tables, aisi tables jahan kai symbols ek level share karte hain, neeche, beech aur upar right-to-left levels, ek operator ki dono taraf lambi chains, standard `+ - * / ^` table, bina brackets `10^5` operators ki flat lines, lagbhag `5 · 10^4` gehri nested lines, aur ek saath 10000 chhoti lines. Zyaadatar tests ki rulebooks random hain, to jo solution koi bhi table hard-code kare, standard wali bhi, wo unme se kai me fail hota hai. Flat lines aur gehri lines sabse-mazboot-pehle tareeke ke anti tests bhi hain: har chhote test par sahi, par in par time limit se bahut aage.

### Interview follow-ups

- "Lines ko evaluate bhi karo, har symbol ke diye functions ke saath." Calculator wala variant use karo: output ki jagah reduce karo.
- "Iski jagah sabse kam brackets ke saath print karo." Unhi niyamon se tree banao aur child ko wrap karo jab uska level parent se neecha ho, ya barabar ho us side par jise direction favour nahi karti.
- "Table me unary operators allow karo." Teesra column jodo (prefix ya binary); prefix operator bina pop kiye push hota hai aur reduce hone par ek operand leta hai.
- "Ek level par alag directions wale do symbols allowed hain; tab naye operator ki direction jeetti hai." Aane wale operator se `right[c]` padho, jaisa hamara code pehle se karta hai, aur statement me batao ki yahi niyam hai.
- "Har line ke liye gino ki ek saath stack par sabse zyada kitne operators intezaar karte hain." Har push ke baad stack ka size dekho; ye batata hai ki saadi machine ko kitni memory chahiye.
- "Har line ke liye expression tree ki height do." Postfix output ke saath heights ka stack rakho: letter 0 push karta hai, operator do pop karke bade wale plus 1 push karta hai. Is chapter ki agli samasya theek isi idea par banti hai.
- "`rice` ya `dal` jaise kai letters wale operands support karo." Letters ki poori line ek operand ki tarah padho aur use output me ek separator ke saath likho, jaise space, taaki postfix wapas padha ja sake.
- "Invalid rulebook pakdo." Check karo ki har level ki ek direction hai, aur use todne wala pehla symbol report karo.

**Reflection ek naye idea ko purane se jodta hai: shunting-yard kabhi `+` aur `*` ke baare me tha hi nahi. Ye ek sawaal ka niyam hai, "do operators ke beech ka operand kise mile?", jiska jawab do levels milakar aur tie par ek direction padh kar milta hai. Use koi bhi rulebook do, ye phir bhi ek pass me chalta hai.**
