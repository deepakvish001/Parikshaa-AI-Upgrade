## Samasya

**Har formula (ek-letter operands, `+ - * / ^`, unary minus, brackets) ke liye print karo ki parallel clerks ko kitne rounds chahiye, jahan ek round har wo operation karta hai jiske inputs taiyaar hain. Ise ek function `countRounds(s)` se likho, stacks se, recursion se nahi.**

```text
Input           Output
3               2
a+b*c           2
-a^b            3
(a+b+c)^d^e
```

`a+b*c`: round 1 me `b*c`, round 2 me `+`. `-a^b` hai `-(a^b)`: round 1 me `^`, round 2 me minus. `(a+b+c)^d^e` hai `(a+b+c)^(d^e)`: round 1 me `a+b` aur `d^e`, round 2 me `+c`, round 3 me bahar wala `^`.

## Samasya samjho

Turant code par mat koodo. Sawaal scheduling jaisa lagta hai, par asal me ye expression ke **shape** ke baare me hai. Shape dikh jaaye to ginti chhoti hai. Khatra shape ko sahi padhne me hai: precedence, unary minus, aur ek operator jo right se group hota hai.

> **Note:** Interview me jab sawaal kahe "saare aazaad steps ek saath hote hain", to use turant badlo: jawab un steps ki sabse lambi chain ki lambai hai jo ek doosre ka intezaar karte hain. Expression ke liye wo chain uske tree ki height hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har formula ek infix **expression** hai; formulas ek doosre se alag hain.
- Har operation **ek kaam** hai, aur kaam tabhi shuru ho sakta hai jab uske saare inputs pata hon.
- Saare taiyaar kaam ek round me **saath** chalte hain.
- Letter round **0** par pata hota hai.
- `-` **unary** hai jahan operand shuru hona chahiye; ye **ek** input wala kaam hai.
- Mazboot se kamzor levels: `^`, unary minus, `* /`, `+ -`. Sirf `^` **right se left** group hota hai.
- Nesting **das hazaaron** levels gehri ho sakti hai: **koi recursion nahi**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countRounds(const string& s) {
    // hts: for each finished operand, the round in which its value is ready
    // ops: '(' and operations that still wait
    // when an operation is done: its round = 1 + the latest round of its inputs
}
```

Har line abhi nahi pata. Par ye pata hai ki isme koi values nahi, sirf round numbers hain.

### Input ke baare me sawaal

- Kya formula ek akela letter ho sakta hai? **Haan**, aur jawab `0` hai.
- Kya unary minus dohraaya ja sakta hai? **Haan**: `--a` do kaam hai, to 2 rounds.
- Kya unary minus binary operator ke baad aa sakta hai? **Haan**: `a*-b` hai `a*(-b)`, 2 rounds.
- Kya numbers ya spaces hain? **Nahi.**
- Kitna lamba? Sab milakar zyada se zyada `2 · 10^5` characters, `5 · 10^4` tak gehre nested.

### Rounds ke baare me sawaal

- Kya do aazaad kaam ek round share karte hain? **Haan**, har cheez ke liye kaafi clerks hain.
- Kya **value** maayne rakhti hai, jaise zero se division? **Nahi.** Hum kabhi values nahi nikaalte.
- Kya bracket ek round leta hai? **Nahi.** Brackets sirf group karte hain; wo kaam nahi hain.

Padhne wala do tarah ke minus ko ek flag, `expect`, se alag karta hai: jahan operand shuru hona chahiye wahan true. Ye raha `a*-(-b)^c` par uska badalna, ek-ek character:

```text
char   expect before   meaning of the char
a      true            an operand starts: a letter
*      false           an operand just ended: binary *
-      true            an operand must start: unary minus
(      true            an operand must start: a bracket opens
-      true            still inside the start of an operand: unary minus
b      true            a letter; expect becomes false
)      false           the bracket closes; expect stays false
^      false           binary ^
c      true            a letter
```

To line aise group hoti hai `a*(-((-b)^c))`: pehla unary minus poore operand `(-b)^c` par lagta hai, kyunki `^` usse mazboot hai. Rounds: `-b` 1 hai, `^c` 2, bahar wala minus 3, `*` 4.

### Output ke baare me sawaal

- Hum kya print karte hain? **Har formula ka ek poora number**, rounds ki ginti.
- Kya ye 0 ho sakta hai? **Haan**, theek tab jab formula ek akela letter ho (brackets ke andar bhi, jaise `((a))`).
- Ye kitna bada ho sakta hai? Zyada se zyada formula ke operations ki ginti, jo `2 · 10^5` se kam hai.

> **Note:** "Rounds" expression tree ki **height** hai: letter ki height 0; operation ki height uske sabse oonche input se ek zyada. Proof ek line ka hai: kaam round `h` me tabhi chal sakta hai jab uske saare inputs round `h - 1` tak taiyaar hon, aur aisa sabse pehla `h` hai `1 + max(heights of inputs)`.

### Ek example ka tree

`(a+b+c)^d^e` group hota hai `(a+b+c)^(d^e)`. Uska tree:

```text
            ^          round 3
          /   \
         +     ^       round 2 and round 1
        / \   / \
       +   c d   e     round 1
      / \
     a   b
```

Left side ki height 2 hai, right side ki 1, to root round 3 hai. Agar `^` left se right group hota, `((a+b+c)^d)^e`, to tree ek level ooncha hota: 4 rounds. `^` ki direction jawab badal deti hai, isiliye yahan ye maayne rakhti hai.

### Haath se ek schedule

Chalo ek bada bill `a*b+c*d-e` waise schedule karte hain jaise clerks karte. Ye group hota hai `((a*b)+(c*d))-e`.

```text
round  jobs done together        values now known
0      -                         a, b, c, d, e
1      a*b, c*d                  a*b, c*d
2      (a*b)+(c*d)               the sum
3      sum - e                   the bill
```

Teen rounds, jabki chaar operations hain: dono products round 1 share karte hain. `-e` ko sum ka intezaar karna padta hai, jabki `e` khud shuru se taiyaar tha. Kaam apne **sabse dheeme** input ka intezaar karta hai; niyam ka `max` wahin se aata hai.

### Unary minus ke baare me sawaal

- Kaise pata ki `-` unary hai? Uske **pehle** kya aaya usse. Agar pichhla token letter ya `)` tha, to operand abhi khatam hua, to `-` binary hai. Warna (shuruaat, `(`, koi bhi operator) operand shuru hona chahiye, to wo unary hai.
- Kya `a--b` sahi hai? **Haan**: `a - (-b)`, 2 rounds.
- Kya `a-(-b)` aur `a--b` ek hi hain? **Haan**, wahi tree, wahi rounds. Jo brackets grouping nahi badalte wo kuch nahi badalte.
- Unary minus levels me kahan baitha hai? `^` se neeche, `* /` se upar. To `-a^b` hai `-(a^b)` aur `-a*b` hai `(-a)*b`, saadharan maths ki tarah.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a+b*c          ->  * then +                      ->  2
```

**Kyun ye example?** Precedence shape tay karti hai: `*` `+` ke neeche hai. Bina precedence ke left se right padhne par bhi yahan 2 milta, par `a*b+c*d` fark dikhata hai: dono `*` round 1 share karte hain, `+` round 2 hai.

```text
-a^b           ->  ^ then unary minus            ->  2
```

**Kyun ye example?** Unary minus `^` se kamzor hai, to wo `a^b` ka intezaar karta hai. Ye ye bhi check karta hai ki unary minus ek kaam gina jaata hai.

```text
(a+b+c)^d^e    ->  3
```

**Kyun ye example?** Bahar wale `^` ka left operand right wale se ooncha hai, aur `^` right se group hota hai. Ise left se group karna 4 deta hai. Copy kiye "barabar par pop" niyam ka yahi jaal hai.

```text
a*-b           ->  unary minus, then *           ->  2
```

**Kyun ye example?** Binary operator ke theek baad unary minus. `*` tab tak khatam nahi ho sakta jab tak `-b` taiyaar na ho, to minus ek round leta hai, chahe wo line ke beech me baitha ho.

Kuch observations:

- Hume expression khud kabhi nahi chahiye, bas har poore operand ka ek number: wo round jab wo taiyaar hota hai.
- Two-stack calculator me operation reduce karne ka matlab hai "uske inputs taiyaar hain". To values ki jagah heights ke saath calculator jawab nikaalta hai.
- Reduce ka niyam: binary `h = max(a, b) + 1`; unary `h = a + 1`.

Chalo pakka kar lein ki round ki ginti sach me height hai, dono taraf ke ek chhote tark se. **Pehle nahi:** letter se root tak ke raaste ka har kaam apne neeche wale kaam ka intezaar karta hai, to `h` kaamon wale raaste ko kam se kam `h` rounds chahiye. **Baad me nahi:** agar har kaam inputs taiyaar hote hi chale, to height `h` ka kaam round `h` me chalta hai, letters se upar induction se. To jawab theek sabse lambe raaste ke kaamon ki ginti hai, yaani height.

Ek balanced example dikhata hai ki parallel kaam kitni madad karta hai: `((a+b)*(c+d))-((e+f)*(g+h))` me 7 operations hain par sirf 3 rounds chahiye.

```text
round  jobs done together
1      a+b, c+d, e+f, g+h
2      (a+b)*(c+d), (e+f)*(g+h)
3      the final -
```

### Brute force

**Tree banao, phir naapo.** Ek recursive-descent parser (har level ka ek function: `add`, `mul`, `un`, `pw`, `atom`) har hisse ki height seedhe lauta sakta hai:

```python
def mul():
    h = un()
    while peek() in ("*", "/"):
        skip()
        h = max(h, un()) + 1
    return h
```

Ye sahi aur saaf hai, aur grammar niyam dikhati hai: `un` `pw` se pehle `-un` sambhalta hai, aur `pw` `atom ('^' un)?` padhta hai, jo `-a^b = -(a^b)` aur `a^-b = a^(-b)` banata hai, aur `un` ki call ke through `^` ko right-to-left banata hai. Par har bracket level lagbhag paanch frames leta hai, aur unary chain har minus par ek frame. `5 · 10^4` levels par ye overflow hota hai.

Ye raha `-(a*b)` ka recursion, ye dekhne ke liye ki frames kahan jaate hain:

```text
add
  mul
    un        sees '-': one more job, calls un
      un      sees '(': no minus, calls pw
        pw
          atom   sees '(' and calls add
            add
              mul      reads a, '*', b: height 1
            add        returns 1
          atom   skips ')', returns 1
        pw       no '^': returns 1
      un      returns 1
    un        returns 1 + 1 = 2
  mul         returns 2
add           returns 2
```

Ek bracket aur ek minus ke liye lagbhag darjan bhar frames. Ise `5 · 10^4` baar nest karo aur koi default stack nahi bachta.

Recursive version natural lagta hai kyunki grammar *hi* rulebook hai: har level ek function hai, aur function apne operands ke liye mazboot level ko bulata hai. Niyam samajhne ka ye achha tareeka hai aur chhote tests ke liye behtareen checker. Bas ye hamare sabse gehre formulas jhel nahi sakta, to wahi niyam stacks sambhaalte hain.

**Sabse andar wala bracket pehle.** Pehle `)` tak chalo, us flat tukde ke rounds nikaalo, bracket ko utne rounds wale ek taiyaar operand se badlo, aur phir shuruaat se chalo. Sahi aur bina recursion ke, par `P` bracket jodiyon ke liye `O(P · n)`: `4 · 10^4` gehri nested `2 · 10^5` characters ki line par lagbhag `8 · 10^9` steps.

```text
round  pieces                       first ')'   bracket rounds
1      a - ( b + ( c - d ) )        index 9     (c-d) = 1
2      a - ( b + [1] )              index 6     (b+[1]) = 2
3      a - [2]                      none        flat: 3
```

### Dheeme ideas numbers me

```text
method                    deepest test line                         result
recursive descent         about 2.4 * 10^5 frames                   stack overflow
innermost bracket rescan  about 8 * 10^9 character steps            time limit
two stacks                about 2 * 10^5 pushes and pops            a few ms
```

### Optimal

Two-stack calculator chalao, par values ki jagah **heights** push karo.

- `hts`: heights ka stack; `ops`: `(` aur operations ka stack.
- `expect`: true jahan operand shuru hona chahiye (shuru me, `(` ke baad, har operator ke baad).

Formula ko left se right padho:

- **Letter:** `0` push karo; `expect = false`.
- **`(`:** use push karo.
- **`)`:** `(` tak reduce karo, use hata do; `expect = false`.
- **`-` jab `expect` true ho:** ye unary minus hai. `u` push karo, **kuch pop mat karo**.
- **Koi aur operator `c`:** tab tak reduce karo jab tak top `(` nahi aur (top mazboot hai, ya barabar mazboot hai aur `c` `^` nahi); `c` push karo; `expect = true`.
- **End:** sab reduce karo. Bachi ek height jawab hai.

Levels: `+ -` 1, `* /` 2, `u` 3, `^` 4. Reduce: `u` ek height `a` pop karke `a + 1` push karta hai; binary operator `b`, phir `a` pop karta hai, aur `max(a, b) + 1` push karta hai.

```python
def count_rounds(s):
    hts, ops = [], []
    expect = True
    for c in s:
        if "a" <= c <= "z":
            hts.append(0)
            expect = False
        elif c == "(":
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                apply_top(hts, ops)
            ops.pop()
            expect = False
        elif c == "-" and expect:
            ops.append("u")
        else:
            p = PREC[c]
            while ops and ops[-1] != "(" and (PREC[ops[-1]] > p or (PREC[ops[-1]] == p and c != "^")):
                apply_top(hts, ops)
            ops.append(c)
            expect = True
    while ops:
        apply_top(hts, ops)
    return hts[-1]
```

Calculator tree kyun naapta hai? Calculator operation ko theek tab reduce karta hai jab uske operands poore hon, aur operands ko us operation se pehle reduce karta hai jo unhe use karta hai. Ye tree ka neeche se upar walk hai, postorder. Neeche se upar walk me jab hum kisi node tak pahunchte hain, uske children ki heights pehle se stack par hoti hain, theek wahan jahan values hoti. To "operator ko values par lagao" ki jagah "badi height lo aur 1 jodo" har node ki height nikaalta hai, aur aakhri bachi height root ki hai. Yahi tark batata hai ki calculator values kyun nikaalta hai: ek hi walk, alag arithmetic ke saath.

Aur tree sahi kyun hai? Kyunki push aur pop ke niyam bilkul padhne ke niyam hain: top par mazboot operator operand pehle leta hai; barabar wala sirf left-to-right operators ke liye pehle leta hai; `u` apne left se kuch nahi leta; brackets deewar hain. Ye wahi niyam hain jo lesson ka calculator use karta hai, `^` akela right-to-left operator.

Ye raha is samasya ka push-aur-pop niyam ek table me. Row `ops` ke top par intezaar karta operator hai, column aane wala operator; "pop" ka matlab top pehle reduce hota hai.

```text
top \ new     + -     * /     ^       unary -
+ -           pop     wait    wait    wait
* /           pop     pop     wait    wait
unary -       pop     pop     wait    wait
^             pop     pop     wait    wait
```

Unary minus wala column poora "wait" hai kyunki unary minus push hote waqt kabhi pop nahi karta. `^` wala column poora "wait" hai kyunki `^` se mazboot kuch nahi aur barabar `^` right se group hota hai. Baaki sab "pop agar top kam se kam utna mazboot ho" hai.

Stacks kitne gehre hote hain? `a-(b-(c-(...)))` par `ops` stack har level par ek `-` aur ek `(` rakhta hai, to lagbhag `10^5` entries; `----...-a` par har character ke liye ek `u`. Saade arrays ise aasaani se sambhaal lete hain, har language me.

`u` usi loop me kyun fit hota hai? Push hote waqt wo kuch pop nahi karta: uske left ka kuch uska nahi. Jab baad me binary operator aata hai, `u` (level 3) `* / + -` se mazboot hai aur pehle reduce hota hai, to `-a*b` hai `(-a)*b`. `^` (level 4) ke saamne wo kamzor hai, to intezaar karta hai, aur `-a^b` hai `-(a^b)`. Akele uska level dono niyam deta hai.

Chalo ise `(a+b+c)^d^e` par haath se chalaate hain. Stacks neeche se upar.

```text
char  action                                   hts         ops
(     push                                     []          [(]
a     push 0                                   [0]         [(]
+     top '(': push                            [0]         [(, +]
b     push 0                                   [0, 0]      [(, +]
+     equal, left to right: reduce, max+1 = 1  [1]         [(]
      push +                                   [1]         [(, +]
c     push 0                                   [1, 0]      [(, +]
)     reduce +: max(1,0)+1 = 2; drop '('       [2]         []
^     push                                     [2]         [^]
d     push 0                                   [2, 0]      [^]
^     equal, but c is '^': do not pop; push    [2, 0]      [^, ^]
e     push 0                                   [2, 0, 0]   [^, ^]
end   reduce ^: max(0,0)+1 = 1                 [2, 1]      [^]
      reduce ^: max(2,1)+1 = 3                 [3]         []
```

Jawab 3 hai. Doosra `^` aane ka pal dekho: pehla `^` reduce nahi hota, kyunki uska right operand, `d^e`, abhi badh raha hai. Sirf end me do `^` reduce hote hain, right wala pehle. Ye bhi dekho ki closing bracket ne `a+b+c` ka saara kaam ek saath kar diya: jab `^` aaya, tab tak poora bracket ek height, 2, ban chuka tha.

Aur `-a^b`:

```text
char  action                                   hts      ops
-     expect is true: unary, push u            []       [u]
a     push 0                                   [0]      [u]
^     top u is weaker than ^: push             [0]      [u, ^]
b     push 0                                   [0, 0]   [u, ^]
end   reduce ^: 1; reduce u: 1+1 = 2           [2]      []
```

Kya hum fewest-brackets samasya ki tarah pehle tree bana kar baad me naap sakte hain? Haan: heights ki jagah node indexes push karo, har node ke children rakho, phir doosre pass me postorder me heights nikaalo. Ye zyada memory aur zyada code ke saath wahi jawab deta hai. Kyunki har node ki height sirf uske children ki heights par nirbhar hai, aur calculator children se parent se pehle milta hai, heights ke saath ek pass kaafi hai. Explicit tree un sawaalon ke liye rakho jinhe poora shape chahiye, jaise "har round ke kaam print karo".

Unary cases ke liye do aur runs. Pehle `--x*y`:

```text
char  action                                   hts      ops
-     expect is true: unary, push u            []       [u]
-     expect still true: unary, push u         []       [u, u]
x     push 0                                   [0]      [u, u]
*     top u is stronger: reduce, 0+1 = 1       [1]      [u]
      top u is stronger: reduce, 1+1 = 2       [2]      []
      push *                                   [2]      [*]
y     push 0                                   [2, 0]   [*]
end   reduce *: max(2,0)+1 = 3                 [3]      []
```

Dhyan do ki unary minus `expect` ko false nahi karta: `-` ke baad bhi operand shuru hona hai, to doosra `-` bhi unary hai.

Phir `a*-b`:

```text
char  action                                   hts      ops
a     push 0                                   [0]      []
*     push; expect = true                      [0]      [*]
-     expect is true: unary, push u            [0]      [*, u]
b     push 0                                   [0, 0]   [*, u]
end   reduce u: 1; reduce *: max(0,1)+1 = 2    [2]      []
```

Ek galat mod jo dekhne layak hai: `^` ke liye "barabar level par pop" dobara use karna. Values ke liye ye `2^3^2` ka galat number deta; heights ke liye ye har us baar galat height deta hai jab `^` chain ka left operand baaki se ooncha ho, jaise `(a+b+c)^d^e`, jo 4 ban jaata hai. **Seekh: associativity tree badalti hai, aur tree se nikli har cheez, sirf values nahi.**

Galat niyam `(a+b+c)^d^e` par doosra `^` aane ke pal se aise bhatakta hai:

```text
char  correct (do not pop equal ^)        wrong (pop equal ^)
^     hts [2, 0], ops [^, ^]              reduce first ^: max(2,0)+1 = 3; ops [^]
e     hts [2, 0, 0]                       hts [3, 0]
end   d^e = 1, then max(2,1)+1 = 3        max(3,0)+1 = 4
```

Galat version `((a+b+c)^d)^e` banata hai, ek alag tree, ek round ooncha.

Doosra galat mod: "unary minus bas ek sign hai, koi kaam nahi". Tab `-a^b` 1 deta hai aur `--x*y` 3 ki jagah 1. Statement unary minus ko ek kaam ginta hai, aur reduce ko 1 jodna chahiye.

Teesra galat mod: har `-` ko binary maanna. Tab `-a` ek height wale stack se do heights pop karne ki koshish karta hai, aur program crash hota hai. Crash na bhi ho, to galat tree padhta hai: `a*-b` me `*` ke theek baad binary `-` ka matlab hoga ki `*` ka abhi right operand nahi, aur baaki line ke liye stacks taal se bahar ho jaate hain. `expect` flag memory ka wo ek bit hai jo dono minus ko alag karta hai, aur iska koi kharcha nahi.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `expect` shuru me, `(` ke baad aur har operator ke baad true hai, aur letter aur `)` ke baad false? Haan.
- Kya unary `u` push hote waqt kuch pop nahi karta, aur reduce hote waqt ek height? Haan.
- Kya `^` akela operator hai jo barabar wale ko pop **nahi** karta? Haan.
- Kya reduce binary ke liye `max(a, b) + 1` aur unary ke liye `a + 1` hai? Haan.
- Kya akela letter 0 deta hai? Haan: ek height 0, koi operation nahi.
- Kya recursion hai? Nahi.
- Kya unary minus `expect` ko true rakhta hai, taaki `--a` dono minus ko unary padhe? Haan.
- Kya jawab aakhri reduces ke baad stack ki **aakhri** height hai? Haan, theek ek height bachti hai.

[[code-tabs]]

C me unary reduce bas top height me wahin 1 jod deta hai. Heights zyada se zyada operations ki ginti hain, `2 · 10^5` se kam, to `int` kaafi hai.

Har formula me spaces nahi, to har language use ek token ki tarah padhti hai: Python input ko whitespace par split karta hai, C++ `cin >> s` use karta hai, Java `In` class, aur C `scanf("%200004s", s)` se ek static buffer me. Jawab jama karke end me print hote hain, har line ek number.

Java aur C me do stacks sabse lambe formula ke size ke static arrays hain aur har line par reset hote hain, to har character par memory nahi banti. JavaScript arrays aur levels ke liye ek chhota object use karta hai.

Dekho ye hissa kitna chhota hai. Asli kaam ye dekhne me tha ki rounds tree ki height hain aur calculator pehle se tree par chalta hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalta dekhte hain. Har reduce operation aur use mila round dikhata hai; har formula stack par bachi ek height ke saath khatam hota hai.

[[visual:counter-rounds-dry-run]]

### Ise test kaise karein?

- `a` deta hai 0; `a+b` deta hai 1; `a*b+c*d` deta hai 2.
- `-a*b` deta hai 2 aur `-a^b` deta hai 2, par `-(a*b)` deta hai 2 aur `(-a)^b` deta hai 2: trees check karo, sirf numbers nahi.
- `--x*y` deta hai 3; `a-(-b)` deta hai 2; `a*-b` deta hai 2.
- `(a+b+c)^d^e` deta hai 3; `((a+b+c)^d)^e` deta hai 4.
- `n` letters ki lambi left chain `a+b+c+...` deti hai `n - 1`; 8 letters ka balanced bracketed tree deta hai 3.
- `((a+b)*(c+d))-((e+f)*(g+h))` deta hai 3, jabki usme 7 operations hain.
- `a-(b-(c-d))` aur `a-b-c-d` dono dete hain 3; `(a-b)-(c-d)` deta hai 2.

Random testing ke liye chhote formulas par recursive brute force se milao. Wo niyamon ko grammar ki tarah likhta hai, bilkul alag tareeka, to hazaaron random formulas par dono ka milna pakka saboot hai.

Hamare tests ek generator se aate hain jo jaani hui heights wale random trees banata hai, unme se kuch ke upar unary minus nodes rakhta hai, aur har tree ko sirf zaroori brackets ke saath infix me likhta hai (kabhi extra ke saath). Khaas tests me ooncha left operand rakhne wale kai `^`, unary minus ki lambi lines, ek level ki lambi chains, bina brackets ke formulas, aur das hazaaron levels gehri nested `a-(b-(c-(...)))` jaisi right chain hain.

Ek aakhri haath wala check jo zyaadatar bugs ek saath pakadta hai: `-(a+b)^c*d-e`. Ye group hota hai `((-((a+b)^c))*d)-e`: bracket 1 deta hai, `^c` 2, unary minus 3, `*d` 4 aur `-e` 5. Agar tumhara code 5 print karta hai, to `^`, unary minus, `*` aur `-` ke levels sahi order me hain; do padosi levels ki gadbad aksar number badal deti hai, to yahan galat jawab seedha level table ki taraf ishaara karta hai.

### Time complexity kya hai?

Har character ek push karwata hai, aur har operation ek baar reduce hota hai. Time complexity har formula ke liye `O(n)` aur kul `O(total length)` hai.

### Space complexity kya hai?

Do stacks ke liye `O(n)`.

### Dilchasp observations

- Rounds computation ka critical path hain. Compilers aur spreadsheets yahi idea use karte hain ye tay karne ke liye ki kya parallel chal sakta hai.
- Lambi `+` chain ko balanced tree me dobara bracket karne se rounds `n - 1` se lagbhag `log2 n` ho jaate hain, value badle bina. Yahan hume aisa nahi karna: formula diya hua hai.
- Calculator har us "value" ke liye chalta hai jo neeche se upar judti hai: numbers, true/false, heights, strings.
- `n` letters wale formula ka jawab lagbhag `log2 n` (bilkul balanced tree) aur `n - 1` plus unary minus signs ki ginti (ek chain) ke beech hai. Tests dono chhor cover karte hain.
- Bracket kabhi kaam nahi hota, par wo shape badal sakta hai, aur uske saath rounds: `a-(b-(c-d))` aur `a-b-c-d` dono ko 3 rounds chahiye, jabki `(a-b)-(c-d)` ko sirf 2.
- Rounds kabhi is par nirbhar nahi karte ki kaunse letters use hue, ya koi letter dohraaya gaya. `a*a` ko bhi ek round chahiye: clerk guna karta hai, aur koi `a*a` kahin aur se dobara use nahi karta.
- Letters ke liye push hui heights sab 0 hain, to heights ka stack sapaat shuru hota hai; har reduce ek entry ko upar uthata hai. Us stack ko dekhna debug karne ka achha tareeka hai: closing bracket ke baad top ki entry poore bracket ki height honi chahiye, uske andar ke operations ki ginti se kabhi zyada nahi.
- Poore formula ke upar ka unary minus hamesha theek ek round jodta hai. Andar gehre minus sign round tabhi jodte hain jab wo sabse lambe raaste par hon.

### Aam galtiyan

- Barabar `^` ko pop karna.
- Unary minus ko na ginna.
- Har `-` ko binary maanna.
- Unary minus ko push hote waqt pop karne dena.
- Unary minus ko `* /` se neeche ya `^` se upar ka level dena.
- Gehre formulas par recursion ya rescans.
- Unary minus ke baad `expect` ko false karna, jisse `--a` doosre `-` ko binary padhta hai aur crash hota hai.
- Brackets ko kaam ginna.
- Letters ki heights 0 ki jagah 1 se shuru karna, jo har jawab me ek jod deta hai.
- Jab stack lines ke beech share ho, to aakhri ki jagah pehle formula ki bachi entry ki height print karna; har formula ke liye stacks reset karo.

### Hamare tests kaunse edge cases check karte hain

Akele letters, unary minus ki lambi lines, `^`, `*` aur `(` ke baad unary minus, ooncha left operand rakhne wali `^` chains, lambi left aur right chains, bina brackets ke formulas, kai chhote bracket groups, lagbhag `4 · 10^4` gehra nested formula, aur ek saath 10000 chhote formulas.

### Interview follow-ups

- "Ek round me zyada se zyada kitne clerks chahiye?" Saare operations ki heights jama karo aur gino ki har height kitne share karte hain.
- "Har round ke operations print karo." Har operation ko uski height ke saath rakho, phir height se group karo.
- "Har tarah ke kaam ka alag time hai: `+` ek minute, `*` teen, `^` das." `+ 1` ko `+ cost(op)` se badlo; tab jawab sabse lamba weighted raasta hai.
- "Sirf `k` clerks hain." Tab ye asli scheduling samasya ban jaati hai; achhi shuruaat hai hamesha un taiyaar kaamon ko chalana jinki bachi chain sabse oonchi ho.
- "Kaamon ki ek sabse lambi chain batao." Har height ke saath rakho ki kis child ne maximum diya; root se neeche un links ko follow karo.
- "Ek hi sub-formula do baar aata hai; use ek baar nikalna chahiye." Tab tree saajhe nodes wala graph (DAG) ban jaata hai, aur rounds us graph ka sabse lamba raasta hain.
- "`+` aur `*` chains ko dobara bracket karke formula jitna ho sake tez banao." Har chain ko balanced tree ki tarah banao; ye ek classic parallel-sum idea hai.

Is chapter par peeche dekho, to wahi do stacks ab numbers evaluate kar chuke hain, switches check kar chuke hain, kisi bhi rulebook ke saath notations badal chuke hain, aur trees naap chuke hain. Har baar sirf ye badla ki hum kya push karte hain aur reduce kya karta hai; push aur pop ke niyam akele precedence aur associativity se aaye.

**Reflection ek naye idea ko purane se jodta hai: two-stack calculator ko parwaah nahi ki wo kya jodta hai. Use heights aur niyam `max + 1` do, aur wo us tree ko naapta hai jo precedence, associativity aur unary minus banate hain.**
