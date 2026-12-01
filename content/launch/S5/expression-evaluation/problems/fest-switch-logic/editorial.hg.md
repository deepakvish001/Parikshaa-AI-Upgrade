## Samasya

**Switch logic ki har line (`T`, `F`, `! & ^ | >` aur brackets) ke liye `T` ya `F` print karo. `!` sabse kas kar baandhta hai, phir `&`, `^`, `|`, aur `>` sabse kamzor hai aur right se left group hota hai. Ise ek function `evaluate(s)` se likho, stacks se, recursion se nahi.**

```text
Input        Output
3            T
T|T&F        T
F>F>F        F
!(T&F)^T
```

`T|T&F` hai `T|(T&F) = T|F = T`, kyunki `&` `|` se pehle aata hai. `F>F>F` hai `F>(F>F) = F>T = T`, kyunki `>` right se group hota hai. `!(T&F)^T` hai `!F^T = T^T = F`.

## Samasya samjho

Turant code par mat koodo. Ye phir se lesson ka calculator hai, par uska har hissa thoda alag hai: values sirf true aur false hain, chaar ki jagah paanch operators hain, prefix operator unary minus ki jagah `!` hai, aur ek operator right se group hota hai. Har fark ek aisi jagah hai jahan copy kiya calculator toot-ta hai, to chalo unhe dhyan se list karte hain.

> **Note:** Interview me boolean expression wala sawaal aksar do me se ek jaal chhupata hai: "and" aur "or" ke beech precedence, ya aisa operator jo associative nahi, jaise implication. Shuru karne se pehle dono ke baare me poochho. "Kya `a>b>c` ko `a>(b>c)` padha jaata hai?" aisa sawaal hai jo dikhata hai ki tum jaante ho ki ye fark maayne rakhta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har line **`T` aur `F`** par ek expression hai. Lines ek doosre se alag hain.
- `!` ek **prefix** operator hai jiska **ek** operand hai. Ye dohraaya ja sakta hai: `!!!T`.
- `&`, `^`, `|`, `>` **binary** hain, mazboot se kamzor tak is order me: `&`, `^`, `|`, `>`.
- `!` in sab se mazboot hai: `!T&F` hai `(!T)&F`.
- `&`, `^`, `|` **left se right** group hote hain; `>` **right se left**.
- Brackets **das hazaaron** levels tak nest ho sakte hain, to **koi recursion nahi**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
char evaluate(const string& s) {
    // vals: a stack of 0/1 values; ops: a stack of '(' , '!' and binary operators
    // walk s once, left to right, reducing when the rules say an operator is complete
    // at the end, reduce everything; the one value left is the answer
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek string padhta hai, do stacks rakhta hai, aur ek character lautata hai.

### Input ke baare me sawaal

- Kya line sirf `T` ya `F` ho sakti hai? **Haan.**
- Kya spaces ya doosre letters hain? **Nahi.** Sirf `T F ! & ^ | > ( )`.
- Kya har line sahi bani hai? **Haan**: brackets match karte hain, aur har operator ke operands hain.
- Kya `!` bracket ke aage khada ho sakta hai? **Haan**: `!(T&F)` hai `T`.
- Kya line `!` ke alawa kisi operator se shuru ho sakti hai? **Nahi.** Binary operator ke left me hamesha ek value hoti hai.
- Kya `!` binary operator ke baad aa sakta hai, jaise `T&!F`? **Haan**, yahi uski aam jagah hai.
- Line kitni lambi ho sakti hai? Saari lines milakar zyada se zyada `2 · 10^5` characters, aur ek line saare le sakti hai.

### Operators ke baare me sawaal

- Kya `&` `|` se mazboot hai? **Haan**, C aur Java ki tarah. To `T|T&F` hai `T|(T&F)`.
- `^` kahan baitha hai? `&` aur `|` ke **beech**: `T^T&F` hai `T^(T&F) = T`, aur `T|T^T` hai `T|(T^T) = T`.
- Kya `&`, `^`, `|` ki grouping value badalti hai? **Nahi**: har ek associative hai, `(a&b)&c` hamesha `a&(b&c)` ke barabar hai. Hum phir bhi unhe left se right group karte hain, par wahan ki galti dikhegi nahi.
- Kya `>` ki grouping value badalti hai? **Haan.** `(F>F)>F` hai `T>F = F`, par `F>(F>F)` hai `F>T = T`. Yahin associativity sach me maayne rakhti hai.

### Output ke baare me sawaal

- Hum kya print karte hain? **Har line ek letter**, `T` ya `F`, aur kuch nahi.
- Kya jawab line ke bahar ki kisi cheez par nirbhar ho sakta hai? **Nahi.** Lines alag hain; unke beech koi memory nahi.

### Taakat ki seedhi

Paancho operators ko ek seedhi ki tarah draw karna madad karta hai, sabse mazboot upar:

```text
level 4   !      prefix, one operand
level 3   &      left to right
level 2   ^      left to right
level 1   |      left to right
level 0   >      right to left
```

Line padhte waqt, do operators ke beech ka letter hamesha seedhi par oonche wale ke saath jaata hai. Do barabar operators ke beech, `& ^ |` ke liye wo left wale ke saath jaata hai, aur `>` ke liye right wale ke saath. Brackets apne andar ki har cheez ko seedhi se upar utha dete hain.

Chalo is seedhi se ek lambi line haath se group karte hain, `T|!F&F>T^F`:

```text
T|!F&F>T^F
T|(!F)&F>T^F          ! first
T|((!F)&F)>T^F        then &
T|((!F)&F)>(T^F)      then ^
(T|((!F)&F))>(T^F)    then |, and > last
```

Values: `!F = T`, `T&F = F`, `T|F = T`, `T^F = T`, aur `T>T = T`.

> **Note:** `>` ki truth table yaad rakhne wali hai: `T>F` hai `F`, baaki sab `T`. Maths me ye "agar `a` to `b`" hai: ye sirf tab toot-ta hai jab `a` ho aur `b` na ho. To `a>b` ki value `!a|b` jaisi hai, aur code ise `(1 - a) | b` se nikaal sakta hai.

### Truth tables

```text
a  b   a&b  a^b  a|b  a>b
F  F   F    F    F    T
F  T   F    T    T    T
T  F   F    T    T    F
T  T   T    F    T    T
```

`T = 1` aur `F = 0` ke saath, `&`, `^` aur `|` har language ke bilkul bit operators hain, aur `!a` hai `1 - a`. To stack ki values chhote integers hain, aur har reduce ek ya do machine instructions hai.

### `!` sab se kas kar kyun baandhta hai?

Kyunki wo ek value ke theek paas likha jaata hai aur matlab hai "is value ko palto". `!T&F` padha jaata hai "not-T, aur F", jo `(!T)&F = F&F = F` hai. Agar poore `T&F` ko palatna hai, to bracket likhte ho: `!(T&F) = T`. Yahi riwaaz C, Java, Python ke `not` (apni spelling ke saath) aur maths me hai. Jo program `!` ko "uske right ki har cheez" par lagata, wo `!T&F` ko `!(T&F)` padhta aur `T` jawab deta, jo yahan galat hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
T|T&F      ->   T|(T&F) = T|F = T
```

**Kyun ye example?** Ye check karta hai ki `&` `|` se mazboot hai. Agar unka level barabar hota aur wo left se right chalte, to hume `(T|T)&F = F` milta.

```text
F>F>F      ->   F>(F>F) = F>T = T
```

**Kyun ye example?** Ye check karta hai ki `>` right se group hota hai. Left se right `(F>F)>F = T>F = F` deta. Ye sabse chhoti line hai jahan direction jawab badal deti hai.

```text
!(T&F)^T   ->   !F^T = T^T = F
```

**Kyun ye example?** Isme **bracket** ke aage ek `!` hai. `!` ko poora bracket khatam hone tak rukna hai, aur phir use `^` se **pehle** lagna hai.

Kuch observations:

- Value bas ek bit hai, to stacks saste hain.
- `!` ke left me uska kuch nahi hota. To jab wo aata hai, use kuch bhi pop **nahi** karna chahiye.
- `!` har binary operator se mazboot hai, to `!x` ke baad jaise hi koi binary operator aata hai, `!` poora ho jaata hai aur reduce hona chahiye.
- `>` ke liye stack par barabar operator ko **rukna** hai, kyunki purane `>` ki right side abhi badh rahi hai.

### Brute force

Do saade ideas chalte hain par limits me fail hote hain.

**Recursive descent.** Har level ke liye ek function likho: `imp` `orx` padhta hai, aur agar `>` aata hai to right side ke liye phir `imp` bulata hai (recursion me right-se-left grouping aisi dikhti hai); `orx` `|` se jude `xor` terms padhta hai; `xor` `^` se jude `and` terms padhta hai; `and` `&` se jude unary terms padhta hai; `un` `!un`, ek letter, ya `( imp )` padhta hai.

```python
def imp():
    a = orx()
    if peek() == ">":
        skip(">")
        b = imp()
        return (1 - a) | b
    return a
```

Ye sahi hai aur padhne me achha hai. Par har bracket level paanch frames ka padta hai (`imp`, `orx`, `xor`, `and`, `un`, aur phir bracket ke andar dobara `imp`), aur har `!` ek aur. `4.7 · 10^4` gehri nested line ko lagbhag `2.4 · 10^5` frames chahiye. Ye crash hota hai.

Recursive brute force phir bhi padhne layak hai, kyunki iska shape **hi** seedhi hai. Seedhi ka har level ek function hai, aur har function apne operands ke liye agle mazboot level ko bulata hai. Left-to-right level ek `while` loop hai (`v = v op next()`); right-to-left level `>` right side ke liye khud ko bulata hai. Stack wala tareeka yahi seedhi har operator ke do numbers me rakhta hai: uska level aur uski direction.

**Sabse andar wala bracket pehle.** Shuruaat se pehle `)` tak chalo, raaste me mila aakhri `(` yaad rakhte hue. Unke beech koi bracket nahi, to us tukde ko ek chhote flat evaluator se nikaalo, aur poore bracket ki jagah `T` ya `F` wapas likh do. Phir shuruaat se chalo, aur phir, jab tak koi bracket na bache.

```python
while True:
    open_, close = -1, -1
    for i in range(len(s)):
        if s[i] == "(":
            open_ = i
        elif s[i] == ")":
            close = i
            break
    if close == -1:
        return flat(s)
    s = s[:open_] + flat(s[open_ + 1:close]) + s[close + 1:]
```

Ek chhoti gehri line `F|(T&(F>(T^F)))` par rescanning aisi dikhti hai:

```text
round  line                    first ')' at  bracket   value
1      F|(T&(F>(T^F)))         index 12      (T^F)     T
2      F|(T&(F>T))             index 9       (F>T)     T
3      F|(T&T)                 index 6       (T&T)     T
4      F|T                     none          flat      T
```

Har round index 0 se phir chalta hai, usi `F|(T&(` prefix ke paar, bas agla `)` wahin dhoondhne ke liye jahan pichhla tha. `4.7 · 10^4` nested jodiyon wali line par baar-baar chala jaane wala prefix lagbhag `1.5 · 10^5` characters lamba hai.

Har round lagbhag poori line chalta aur copy karta hai, to `P` bracket jodiyon ke saath kharcha lagbhag `P · n` hai. `4.7 · 10^4` nested jodiyon wali `2 · 10^5` characters ki line ke liye ye lagbhag `10^10` steps hai.

> **Note:** Dono dheeme ideas sahi hain. Wo sirf hamare lambe aur gehre tests par fail hote hain: ek crash se, ek time limit se. Expression samasyaon me aisa aam hai, aur isiliye stack wala tareeka seekhne layak hai, chahe recursion zyada aasaan "lage".

### Dheeme ideas numbers me

Sabse gehri test line ke liye, lagbhag `2 · 10^5` characters aur `4.7 · 10^4` nested jodiyan:

```text
method                      work                              result
recursive descent           about 2.4 * 10^5 frames deep      stack overflow
innermost bracket rescan    about 7 * 10^9 character steps    time limit
two stacks                  about 2 * 10^5 pushes and pops    a few ms
```

Pehle do numbers wajah hain ki statement "stacks use karo" kehta hai. Teesra wajah hai ki stacks kaafi hain.

### Optimal

Lesson ke calculator ki tarah do stacks aur ek pass use karo.

- `vals`: values, `T` ke liye `1` aur `F` ke liye `0`.
- `ops`: `(`, `!` aur binary operators jo abhi intezaar kar rahe hain.

Line ko left se right padho:

- **`T` ya `F`:** `vals` par `1` ya `0` push karo.
- **`(`:** ise push karo. Ye ek deewar hai.
- **`!`:** ise push karo. Kuch pop mat karo: ye prefix operator hai.
- **`)`:** top par `(` aane tak reduce karo, phir `(` hata do.
- **Ek binary operator `c`:** tab tak reduce karo jab tak `ops` ka top `(` nahi hai aur
  - top `c` se **mazboot** hai, ya
  - top **barabar mazboot** hai aur `c` `>` **nahi** hai.

  Phir `c` push karo.
- **End:** sab reduce karo. `vals` par bachi ek value jawab hai.

"Reduce" ek operator pop karta hai. `!` ke liye wo ek value `a` pop karke `1 - a` push karta hai. Binary operator ke liye wo `b` (right operand), phir `a` pop karta hai, aur `a & b`, `a ^ b`, `a | b`, ya `>` ke liye `(1 - a) | b` push karta hai.

Levels: `!` 4 hai, `&` 3, `^` 2, `|` 1, `>` 0.

```python
def evaluate(s):
    vals, ops = [], []
    for c in s:
        if c == "T" or c == "F":
            vals.append(1 if c == "T" else 0)
        elif c == "(" or c == "!":
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                apply_top(vals, ops)
            ops.pop()
        else:
            while ops and ops[-1] != "(" and (PREC[ops[-1]] > PREC[c] or
                                              (PREC[ops[-1]] == PREC[c] and c != ">")):
                apply_top(vals, ops)
            ops.append(c)
    while ops:
        apply_top(vals, ops)
    return "T" if vals[-1] == 1 else "F"
```

Niyam "barabar par pop karo, jab tak `c` `>` na ho" sahi kyun hai? Us pal ke baare me socho jab binary operator `c` aata hai aur `ops` ke top par same level ka binary operator `o` hai. `vals` ke top wali value dono ke beech baithi hai, aur wo theek ek ki hai. Agar operators left se right group hote hain, to wo `o` ki hai, to `o` abhi poora hai: use pop karo. Agar wo right se left group hote hain (`>`), to wo `c` ki hai, to `o` ko tab tak rukna hai jab tak `c` aur `c` ke right ka sab kuch na ho jaaye. Phir jab koi kamzor operator, `)` ya line ka end aata hai, operators top se neeche reduce hote hain, to sabse right wala `>` pehle chalta hai. Yahi bilkul `a>(b>(c>...))` hai.

Top par mazboot `o` ho to value hamesha `o` ki hai, direction chahe jo ho, to hum hamesha pop karte hain. Kamzor `o` ho to value `c` ki hai, to hum kabhi pop nahi karte. Bracket ki deewar is sab ko rokti hai: bracket ke andar ka operator bahar se kabhi value nahi le sakta.

Binary loop me `!` bina kisi khaas case ke kyun chalta hai? Stack par `!` ka level 4 hai, har binary operator se ooncha. To jab bhi binary operator aata hai, top ka koi bhi `!` pehle reduce hota hai, jo bilkul "not ko uske theek baad wali value par lagao" hai. Aur `!` khud kabhi pop nahi karta, kyunki wo `(` wali branch me sambhala jaata hai, binary branch me nahi.

`!!T` kyun chalta hai? Pehla `!` push hota hai, doosra `!` uske upar push hota hai, `T` push hota hai. End me top wala `!` pehle reduce hota hai (andar wala not), phir neeche wala. Ye `!(!T)` hai, right se left, jaisa prefix operator ke liye hona chahiye.

Kya hum pehle har `a>b` ko `!a|b` se badal kar bina `>` wala calculator use kar sakte hain? Text replacement ki tarah nahi: `a` aur `b` poore sub-expressions hain, aur ye dhoondhna ki wo kahan khatam hote hain wahi parsing samasya hai jise hum hal kar rahe hain. Evaluator ke andar, haan, idea bilkul sahi hai: jab `>` reduce hota hai, hamare paas values `a` aur `b` pehle se hain, to `(1 - a) | b` hi chahiye.

Stacks kitne bade hote hain? `T&(T&(T&(...)))` par `ops` stack har level par do entries rakhta hai (`&` aur `(`), to sabse gehri line ke liye lagbhag `10^5` entries. `!!!!...T` par wo har character ke liye ek `!` rakhta hai. Dono saade arrays hain, to iska kharcha zyada se zyada kuch sau kilobytes hai.

Chalo ise `F>F>F` par haath se chalaate hain. Stacks neeche se upar likhe hain.

```text
char  action                                         vals      ops
F     push 0                                         [0]       []
>     ops empty: push                                [0]       [>]
F     push 0                                         [0, 0]    [>]
>     top is '>', equal, but c is '>': do not pop    [0, 0]    [>, >]
F     push 0                                         [0, 0, 0] [>, >]
end   reduce top '>': a=0, b=0, push (1-0)|0 = 1     [0, 1]    [>]
      reduce '>': a=0, b=1, push (1-0)|1 = 1         [1]       []
```

Jawab `T` hai. Doosra `>` **pehle** reduce hua, "right se left" ka yahi matlab hai.

Aur `!(T&F)^T` par:

```text
char  action                                         vals      ops
!     push, pop nothing                              []        [!]
(     push                                           []        [!, (]
T     push 1                                         [1]       [!, (]
&     top is '(': push                               [1]       [!, (, &]
F     push 0                                         [1, 0]    [!, (, &]
)     reduce '&': 1&0 = 0; drop '('                  [0]       [!]
^     top '!' is stronger: reduce, push 1-0 = 1      [1]       []
      push '^'                                       [1]       [^]
T     push 1                                         [1, 1]    [^]
end   reduce '^': 1^1 = 0                            [0]       []
```

Jawab `F` hai.

Ek aur run, seedhi wali lambi line `T|!F&F>T^F` par, taaki har niyam ek saath kaam karta dikhe:

```text
char  action                                         vals        ops
T     push 1                                         [1]         []
|     push                                           [1]         [|]
!     push, pop nothing                              [1]         [|, !]
F     push 0                                         [1, 0]      [|, !]
&     top '!' is stronger: reduce, 1-0 = 1           [1, 1]      [|]
      top '|' is weaker: stop; push '&'              [1, 1]      [|, &]
F     push 0                                         [1, 1, 0]   [|, &]
>     reduce '&': 1&0 = 0                            [1, 0]      [|]
      reduce '|': 1|0 = 1                            [1]         []
      push '>'                                       [1]         [>]
T     push 1                                         [1, 1]      [>]
^     top '>' is weaker: push '^'                    [1, 1]      [>, ^]
F     push 0                                         [1, 1, 0]   [>, ^]
end   reduce '^': 1^0 = 1                            [1, 1]      [>]
      reduce '>': (1-1)|1 = 1                        [1]         []
```

Jawab `T` hai, wahi jo seedhi ne diya. Dekho kaise `>` ne aate hi apne left ka sab saaf kar diya (wo sabse kamzor hai), aur phir neeche intezaar kiya jab tak uske right ka `^` khatam hua.

Ek galat mod jo dekhne layak hai: calculator ka niyam "barabar level par pop karo" har operator ke liye copy karna.

```cpp
while (!ops.empty() && ops.back() != '(' && precOf(ops.back()) >= precOf(c)) applyTop(vals, ops);
```

Ye `>` chains ke bina har line ka sahi jawab deta hai, kyunki `&`, `^` aur `|` associative hain. Ye `F>F>F` par fail hota hai, jo `(F>F)>F = F` ban jaata hai. **Seekh: "barabar par pop" dobara use karne se pehle check karo ki operator left-associative hai ya nahi; right-associative ke liye stack par barabar operator ko rukna chahiye.**

Doosra galat mod: `&`, `^` aur `|` ko ek saajha level dena, "kyunki ye sab bit operators hain". Tab `T|T&F` left se right `(T|T)&F = F` padha jaata hai. Unke beech ki precedence niyamon ka hissa hai, bilkul `+` se pehle `*` ki tarah.

Teesra galat mod: `!` ko binary operator ki tarah maanna. `T&!F` me binary `!` do values, `T` aur `F`, le lega aur `&` ke liye kuch nahi chhodega: stack khatam ho jaata hai aur program crash hota hai.

```text
char  action (wrong: '!' handled like a binary operator)   vals     ops
T     push 1                                                [1]      []
&     push                                                  [1]      [&]
!     top '&' is weaker than '!': no pop, push '!'          [1]      [&, !]
F     push 0                                                [1, 0]   [&, !]
end   reduce '!' as binary: pops 0 and 1, pushes ...        []       [&]
      reduce '&': needs two values, finds none: crash
```

`!` aate waqt kuch pop nahi karta (wo sabse mazboot operator hai), par reduce ke waqt dono values kha jaata hai. Ilaaj: prefix operator reduce hote waqt **ek** value leta hai, aur push hote waqt **kuch nahi** pop karta.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `!` bina pop kiye push hota hai? Haan: wo `(` ke saath branch share karta hai.
- Kya `!` ka reduce **ek** value pop karta hai? Haan.
- Kya binary operators ke liye right operand pehle pop hota hai? Haan: `b`, phir `a`.
- Kya `>` `(1 - a) | b` se nikalta hai? Haan.
- Kya binary operator barabar par sirf tab pop karta hai jab wo `>` nahi? Haan.
- Kya har loop `(` par rukta hai? Haan.
- Kya kahin recursion hai? Nahi.

[[code-tabs]]

C me `!` ka reduce bas top value ko wahin palat deta hai, `vals[vtop - 1] = 1 - vals[vtop - 1]`, kyunki wo ek value leta hai aur ek wapas deta hai. Java dono stacks ko static arrays me rakhta hai jo har line par reset hote hain. JavaScript levels ek chhote object me dekhta hai.

Har line bina spaces ka ek token padhi jaati hai: Python poore input ko whitespace par split karta hai, C++ `cin >> s` use karta hai, Java `In` class use karta hai, aur C `scanf("%200004s", s)` se ek static buffer me jo sabse lambi line ke liye kaafi hai. Jawab jama karke end me print hote hain, har line ek letter.

Dekho ye hissa kitna chhota hai. Asli kaam do niyamon me tha: `!` kuch pop nahi karta, aur `>` barabar `>` ke liye rukta hai. Baaki sab wahi calculator hai jo tum lesson se jaante ho, numbers ki jagah bits ke saath. Agar tum calculator yaad se likh sakte ho, to ye kuch minutes me likh loge, bas shuru karne se pehle un do niyamon ke baare me poochhna mat bhoolo.

## Jaancho aur seekho

Chalo pehle sample par code ko chalta dekhte hain. Har reduce operator, uske operands aur result dikhata hai; har line stack par bachi ek value ke saath khatam hoti hai.

[[visual:fest-switch-dry-run]]

### Ise test kaise karein?

Chhoti lines jo har ek ek niyam check karti hain:

- `T|T&F` deta hai `T` (`|` se pehle `&`).
- `T^T&F` deta hai `T` (`^` se pehle `&`); `F^T|T` deta hai `T` (`|` se pehle `^`).
- `F>F>F` deta hai `T`; `(F>F)>F` deta hai `F` (`>` ki direction).
- `!T&F` deta hai `F` aur `!(T&F)` deta hai `T` (`!` kas kar baandhta hai).
- `!!!F` deta hai `T` (dohraaya `!`).
- `T>F|T` deta hai `T`, kyunki `|` `>` se mazboot hai: `T>(F|T)`.
- `F|T>F` deta hai `F`, kyunki `F|T` pehle hota hai aur `T>F` hai `F`.
- `T&(F|T)^!T` deta hai `T`: bracket `T` hai, `T&T` hai `T`, `!T` hai `F`, aur `T^F` hai `T`.

Random testing ke liye chhoti lines par recursive-descent brute force se milao: wo niyamon ko bilkul alag tarah likhta hai, to dono ka milna pakka saboot hai. Truth-table check bhi madad karta hai: jis line me sirf `!`, ek binary operator aur do letters hon, uske chaaro combinations upar ki table se check ho sakte hain.

Yahan exhaustive test bhi aasaan hai, kyunki characters ke sirf 9 prakaar hain. Lambai 7 tak ki har sahi line banao (kuch hazaar), stack version aur brute force dono chalao, aur milao. Precedence, associativity ya `!` sambhaalne ki koi bhi galti lambai 5 ya kam ki kisi line par dikh jaati hai.

Hamare hidden tests random expression trees se bane hain jinki value pata hai, sirf zaroori brackets ke saath likhe, kabhi extra brackets ke saath. Kuch tests me zyaadatar `>` hai (left-to-right `>` pakadne ke liye), kuch `&`, `^` aur `|` ko bina brackets milaate hain (saajha level pakadne ke liye), kuch me `!` ki lambi lines hain, aur anti tests das hazaaron levels gehri akeli lines hain (dheeme ideas ke liye).

### Time complexity kya hai?

Har character zyada se zyada ek push karwata hai, aur har push hua operator ek baar reduce hota hai. Time complexity har line ke liye `O(n)` aur kul `O(total length)` hai, zyada se zyada `2 · 10^5` steps.

### Space complexity kya hai?

`O(n)`: do stacks har character ke liye zyada se zyada ek entry rakhte hain.

### Dilchasp observations

- `&`, `^` aur `|` associative hain, to unki grouping value kabhi nahi badalti; `>` nahi hai, to uski grouping badalti hai. Isiliye associativity ke saare tests `>` use karte hain.
- `a>b` barabar hai `!a|b` ke. To har line bina `>` ke dobara likhi ja sakti hai, par brackets dhyan se jodne padenge, kyunki `>` sabse kamzor operator hai.
- Value stack bits rakhta hai. Poori line bytes ke do arrays se bhi evaluate ho sakti hai, isiliye C version itna chhota hai.
- Yahan `!` ka niyam wahi hai jo lesson me unary minus ka: prefix operator aate waqt kuch pop nahi karta aur kuch kamzor aate hi reduce hota hai.
- Har line me binary operators se theek ek letter zyada hota hai, `!` aur brackets chahe jo hon; `!` aur brackets values ki ginti kabhi nahi badalte, bas ye ki kaunsi value kaunsi hai.
- Jawab ek akela bit hai, par kaam phir bhi `O(n)` hai: har character padhe bina value nahi jaan sakte, kyunki aakhri letter use badal sakta hai (`...>F` socho).
- Gehre tests right side par `&`, `^` ya `|` nest karte hain (`T&(F&(T&(...)))`), kyunki `>` ki right chain ko brackets chahiye hi nahi: `F>F>F>...` pehle se right se group hoti hai.
- Operators jis order me **reduce** hote hain wo wahi order nahi jisme wo **likhe** gaye. `T|T&F` me `&` doosra likha gaya par pehle reduce hua. Stack hi is order badalne ko sasta banata hai: wo kamzor operator ko tab tak rokta hai jab tak mazboot wala khatam na ho.
- Jis line me sirf `!`, letters aur ek tarah ka binary operator ho, use precedence table ki zaroorat hi nahi; galat table pakadne wale tests hamesha kam se kam do binary operators milaate hain.

### Aam galtiyan

- `>` ke liye barabar level par pop karna.
- `&`, `^` aur `|` ke liye ek saajha level.
- `!` ko push hote waqt pop karne dena.
- `!` ke liye do values pop karna.
- `a>b` ko `a|!b` ya `!a&b` ki tarah nikaalna; truth table check karo: sirf `T>F` `F` hai.
- Gehre brackets par recursion; sabse andar wala bracket baar-baar dhoondhna.
- `T` aur `F` ko kai digits wale numbers ki tarah padhna, ya jo characters digits nahi unhe chhod dena: yahan har character apne aap me ek token hai.
- `T`/`F` ki jagah `true`/`false` ya `1`/`0` print karna.

### Hamare tests kaunse edge cases check karte hain

Akele letters, lagaataar kai `!`, brackets ke aage `!`, dono taraf ki lambi `>` chains, bina brackets `&`, `^` aur `|` milaane wali lines, bilkul bina brackets wali lines, kai chhote bracket groups wali lines, lagbhag `4.7 · 10^4` brackets gehri nested line, aur ek saath 10000 chhoti lines. Chhote groups par har jawab recursive brute force se bhi milaaya jaata hai, jo niyamon ko alag tarah padhta hai.

### Interview follow-ups

- "Variables `a` se `z` jodo, di hui values ke saath." `T` ya `F` ki jagah letter ki value push karo; aur kuch nahi badalta.
- "Variables ke un assignments ko gino jo line ko true banate hain." Kam variables ho to saare `2^k` assignments try karo; zyada ho to ye ek mashhoor kathin samasya hai.
- "`=` (equivalence) jodo." Ye `!(a^b)` hai, associative, aur aam taur par `>` ke theek upar rakha jaata hai.
- "Line ko postfix me print karo." Wahi loop use karo, par letter ko push karne ki jagah output me likho, aur operator ko tab likho jab wo reduce hota. `!` apne operand ke theek baad nikalta hai.
- "Kuch switches toote hain aur `T` ya `F` kuch bhi ho sakte hain." Har stack entry ke liye mumkin values ka set rakho (`{F}`, `{T}` ya `{F, T}`) aur sets ko jodo; niyam wahi rehte hain.
- "Ek hi line ko kai alag switch settings ke liye evaluate karo." Use ek baar postfix (ya tree) me badlo aur wahi kai baar evaluate karo; har evaluation bina precedence faislon ka saada stack pass hai.
- "Sirf value nahi, wo pehla operator bhi lautao jisne use tay kiya." `&` ke liye wo pehla `F` operand hai, `|` ke liye pehla `T`; stack par har value ke saath ek chhota record rakho.
- "Spaces aur shabd `and`, `or`, `not` allow karo." Ek tokenizer likho jo shabdon ko unhi ek-character operators me badle; evaluator waisa hi rehta hai.
- "Short-circuit: jab left `F` ho to `&` ki right side evaluate mat karo." Stack ke saath tum phir bhi har character padhte ho, par kaam chhod sakte ho; expression tree ke saath poore subtrees chhod sakte ho.

**Reflection ek naye idea ko purane se jodta hai: boolean evaluator naye operator table wala calculator hai. Precedence tay karti hai ki alag operators me kaun pehle jaaye; associativity barabar walon me tay karti hai; aur prefix operator, chahe `-` ho ya `!`, aate waqt kuch pop nahi karta.**
