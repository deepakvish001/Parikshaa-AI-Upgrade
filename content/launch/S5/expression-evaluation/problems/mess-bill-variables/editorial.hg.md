## Samasya

**`name=expression` jaisi `m` lines order me chalao (numbers, naam, `+ - *`, brackets), aur har naam ko mili value print karo. Ise ek function `runLine(line, table)` se likho jo stacks use kare, recursion nahi.**

```text
Input                    Output
3                        1000
rice=40*25               915
dal=rice-(3*25+10)       2830
rice=rice+dal*2
```

`rice` hai `40*25 = 1000`. `dal` hai `1000 - (75 + 10) = 915`. Aakhri line purana `rice` use karti hai: `1000 + 915*2 = 2830`, aur uske baad hi `rice` `2830` banta hai.

## Samasya samjho

Turant code par mat koodo. Ye ek calculator hai, waisa jaisa lesson banata hai, ek naye hisse ke saath: **naam**. Naam teen naye sawaal laate hain: unhe kaise padhein, unki values kahan rakhein, aur nayi value kab laagu ho. Kisi bhi code se pehle in sab ko tay kar lete hain.

> **Note:** Interview me "variables wala calculator" sawaal asal me do sawaal hai: expression evaluator (jo shayad tumhe pehle se aata hai) aur symbol table (naam se value tak ek hash map). Ye bantwaara bol kar kaho. Isse dikhta hai ki tum dono ko milaoge nahi, aur har hissa alag se test kar paoge.

Chalo statement ko uske **key hisson** me todte hain:

- Lines **order me** chalti hain. Ek line sirf wahi naam use kar sakti hai jinhe **pehle** value mili ho.
- Har line **ek assignment** hai: ek naam, `=`, aur ek infix expression.
- Expression me **numbers** (`10^9` tak), **naam** (1 se 10 letters), `+ - *` aur **brackets** hain.
- `*` `+` aur `-` se **pehle** aata hai; ek level **left se right** chalta hai.
- **Unary minus nahi** hai, to har operator ke do operands hain.
- Naam ko **dobara assign** kiya ja sakta hai; right side **purani** value use karti hai.
- Values `±10^18` ke andar rehti hain, jiske liye **64-bit** integers chahiye.
- Brackets **das hazaaron** levels gehre nest ho sakte hain, to **koi recursion nahi**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long runLine(const string& line, unordered_map<string, long long>& table) {
    // split the line at '=' into the name and the expression
    // evaluate the expression with two stacks, reading names from the table
    // store the value under the name, and return it
}
```

Har line abhi nahi pata. Par ye pata hai ki function ko table bahar se chahiye, kyunki table lines ke paar zinda rehti hai.

### Input ke baare me sawaal

- Kitni lines? **`2 · 10^4` tak**, aur sab milakar zyada se zyada `2 · 10^5` characters.
- Kya expression ek akela number ya akela naam ho sakta hai? **Haan**: `x=5` aur `y=x` dono theek hain.
- Kya naam value milne se pehle use ho sakta hai? **Nahi**, input iska vaada karta hai.
- Kya naam lamba ho sakta hai? **10 letters tak.** Naamon ke pehle letters same ho sakte hain, jaise `tea`, `toast` aur `tiffin`.
- Kya number me aage zero ho sakta hai? **Nahi**, par `0` khud aa sakta hai.

### Values ke baare me sawaal

- Value kitni badi ho sakti hai? Size me **`10^18` tak**. Jaise `tea = 10^9` ke saath `toast=tea*tea` theek `10^18` hai.
- Kya ye `int` me aata hai? **Nahi.** Ye 64-bit integer me aata hai, jo lagbhag `9.2 · 10^18` tak rakhta hai.
- Kya value negative ho sakti hai? **Haan**, `-` ke through, jaise `x=3-10`.

### Operators ke baare me sawaal

- Kaunse operators? **Sirf `+`, `-` aur `*`.** Division nahi, to na rounding ke niyam, na zero se division.
- Kya `-` kabhi sign hota hai? **Nahi.** `x=-5` nahi aa sakta; negative value `x=0-5` jaisi banani padti hai.
- Kya `2(3)` allowed hai, matlab `2*3`? **Nahi.** Operator hamesha do operands ke beech khada hota hai.
- Kya brackets akeli value ko gher sakte hain, jaise `((7))`? **Haan**, aur wo kuch nahi badalte.

### Naamon ke baare me sawaal

- Nayi value kab laagu hoti hai? Poori right side nikalne ke **baad**. To `rice=rice+dal*2` purana `rice` padhta hai.
- Kya naam case sensitive hain? Sirf lowercase letters hain, to ye sawaal uthta hi nahi.
- Kya hum naam print karte hain? **Nahi**, sirf value.
- Kya ek hi naam right side par kai baar aa sakta hai? **Haan**, jaise `x=x*x-x`. Har copy wahi purani value padhti hai, kyunki line khatam hone tak kuch store nahi hota.

> **Note:** "Evaluate karne ke baad assign karo" koi chhoti baat nahi; yahi niyam `x=x+1` ko "x me ek jodo" ka matlab deta hai. Agar tumhara code right side padhne se pehle naam ko table me likh deta, to `x=x+1` ek gayab ya aadhi bani value padhta. Pehle evaluate, phir store.

### Tokens padhna

Kuch bhi evaluate karne se pehle line ko **tokens** me kaatna hai: numbers, naam, operators aur brackets. Spaces nahi hain, to character ka prakaar batata hai ki token kahan khatam hota hai:

- digits ki ek lagaataar line ek number hai;
- letters ki ek lagaataar line ek naam hai;
- har doosra character (`+ - * ( )`) apne aap me ek token hai.

Ye raha `=` ke baad `dal=rice-(3*25+10)`:

```text
position  0123456789...
text      rice-(3*25+10)
tokens    [rice] [-] [(] [3] [*] [25] [+] [10] [)]
```

Number `25` do characters ka hai par ek token; `10` bhi. Jo program `2` aur `5` alag-alag push karta, uske stack par ek value zyada hoti, aur baad ka har operator galat operands leta. Naamon ke saath bhi yahi hai: `rice` ek token hai, chaar nahi.

Alag tokenizing pass ki zaroorat nahi. Evaluator jaise hi kisi token ka pehla character dekhta hai, poora token padh leta hai, aur apna index uske aage le jaata hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
rice=40*25               ->  1000
```

**Kyun ye example?** Ye sabse saadi line hai: do numbers, ek operator, ek naya naam. Ye check karta hai ki hum **poore numbers** padhte hain, `40` aur `25`, akele digits nahi.

```text
dal=rice-(3*25+10)       ->  1000 - 85 = 915
```

**Kyun ye example?** Ye table se ek **naam** padhta hai, isme ek **bracket** hai, aur bracket ke andar `*` ko `+` se pehle hona hai. Bracket `-` ko bhi rukwata hai: `-` ka right operand poora bracket hai.

```text
rice=rice+dal*2          ->  1000 + 1830 = 2830
```

**Kyun ye example?** Left wala naam right par bhi aata hai. Ye check karta hai ki hum **purani** value use karte hain aur nayi sirf end me store karte hain. Ye ek baar phir precedence bhi check karta hai: pehle `dal*2`, phir `+`.

Doosra sample wo do jaal jodta hai jo aasaani se chhoot jaate hain: same pehle letter wale naam, aur `10^18` ke paas ki values.

```text
tea=1000000000           ->  1000000000
toast=tea*tea            ->  1000000000000000000
tiffin=toast-tea*(tea-1) ->  10^18 - 10^9 * (10^9 - 1) = 1000000000
tea=toast-tiffin         ->  999999999000000000
```

Agar `tea`, `toast` aur `tiffin` apne pehle letter `t` ke neeche rakhe jaate, to ek doosre ko mita dete. Aur `tea*tea` `int` se bahut aage hai.

Kuch observations:

- Table aur evaluator ek doosre se aazaad hain. Evaluator ko bas naam ko number me badalne ka tareeka chahiye.
- Padhe jaane ke baad naam bilkul number jaisa bartaav karta hai: wo ek **operand** hai.
- Token padhna numbers aur naamon ke liye ek hi loop hai: jab tak agla character usi prakaar ka hai (digit, ya letter), padhte raho.
- Expression ke niyam lesson ka calculator hain, bina unary minus aur bina `/`, `%` aur `^` ke.

### Brute force

Do saade ideas dimaag me aate hain, aur dono jaanne layak hain kyunki wo seekhne layak tareekon se fail hote hain.

**Idea 1: recursive descent.** Har level ke liye ek function likho: `expr` `+` aur `-` se jude terms padhta hai; `term` `*` se jude factors padhta hai; `factor` ek number, ek naam, ya `( expr )` padhta hai.

```python
def factor():
    t = next_token()
    if t == "(":
        v = expr()
        skip(")")
        return v
    return int(t) if t[0].isdigit() else table[t]

def term():
    v = factor()
    while peek() == "*":
        skip("*")
        v = v * factor()
    return v

def expr():
    v = term()
    while peek() in "+-":
        op = take()
        w = term()
        v = v + w if op == "+" else v - w
    return v
```

Akele `(3*25+10)` par recursion aisi dikhti hai. Har bracket level koi number padhe jaane se pehle teen frames jodta hai:

```text
expr
  term
    factor        sees '(' and calls expr
      expr
        term
          factor  reads 3
          factor  reads 25      (after '*')
        term      returns 75
        term
          factor  reads 10
        term      returns 10
      expr        returns 85
    factor        skips ')', returns 85
  term            returns 85
expr              returns 85
```

Ab ise `5 · 10^4` aur brackets ke andar rakho, aur sabse gehre pal par stack `1.5 · 10^5` frames rakhta hai.

Ye sahi hai aur bahut padhne layak hai. `while` loops har level ko left se right chalate hain. Par har bracket level teen nested calls ka padta hai (`factor`, `expr`, `term`). `5 · 10^4` levels ke saath ye lagbhag `1.5 · 10^5` frames hain. Python ki default limit 1000 hai; 8 MB stack wala C++ kinaare par hai; zyaadatar judges par Java overflow karta hai. To ye gehre tests par fail hota hai, galat jawab se nahi balki crash se.

**Idea 2: sabse andar wala bracket pehle.** Pehla `)` dhoondho, uske `(` tak peeche chalo, beech ka flat hissa evaluate karo (andar koi bracket nahi, to do saade passes: pehle saare `*`, phir `+` aur `-`), aur bracket ki jagah value wapas likh do. Jab tak koi bracket na bache dohraao, phir bacha flat hissa evaluate karo.

```python
while ")" in toks:
    close = toks.index(")")
    open_ = close
    while toks[open_] != "(":
        open_ -= 1
    toks = toks[:open_] + [flat_value(toks[open_ + 1:close])] + toks[close + 1:]
```

Ye bhi sahi hai, aur isme recursion nahi. Iski dikkat speed hai. Har round line ki shuruaat se agla `)` dhoondhta hai aur phir token list dobara banata hai. `n` tokens wali line ke liye ek round `O(n)` hai. `P` bracket jodiyon wali line ko `P` rounds chahiye, to poori line `O(P · n)` ki padti hai. `2 · 10^4` nested jodiyon wali `1.5 · 10^5` characters ki line lagbhag `3 · 10^9` steps hai. Ye time limit se bahut aage hai.

Chalo ek chhoti gehri line `x=1-(2-(3-(4-5)))` par rescans dekhte hain:

```text
round  tokens                         first ')'  bracket evaluated
1      1 - ( 2 - ( 3 - ( 4 - 5 ) ) )  index 12   (4-5) = -1
2      1 - ( 2 - ( 3 - -1 ) )         index 9    (3 - -1) = 4
3      1 - ( 2 - 4 )                  index 6    (2-4) = -2
4      1 - -2                         none       flat: 3
```

Har round phir shuruaat se scan karta hai, jabki band hone wala agla bracket pichhle ke theek paas hai. `P` nested jodiyon ke saath scans milakar lagbhag `P · n / 2` hote hain. Stack isse bachata hai: jab `)` aata hai, to matching `(` aur uske andar intezaar karti har cheez pehle se top par hoti hai.

> **Note:** Idea 2 wahi tareeka hai jisse zyaadatar log haath se evaluate karte hain: "sabse andar wala bracket pehle". Computer isse behtar kar sakta hai kyunki use har step ke baad sabse andar wala bracket dobara **dhoondhna** nahi padta: stack theek yaad rakhta hai ki kaam kahan intezaar kar raha hai.

### Optimal

Lesson ka two-stack evaluator use karo, line par ek pass:

- `nums`: values ka stack.
- `ops`: `(` aur un operators ka stack jo apne right operand ka intezaar kar rahe hain.

Expression ko left se right padho:

- **Digit ya letter:** poora token padho. Number apni value ki tarah push hota hai; naam `table[name]` ki tarah.
- **`(`:** ise `ops` par push karo. Ye ek deewar hai jiske paar koi pop nahi karta.
- **`)`:** tab tak reduce karo jab tak `ops` ke top par `(` na ho, phir `(` hata do.
- **Ek operator `c`:** pehle tab tak reduce karo jab tak `ops` ke top par `c` ke **barabar ya usse oonche** level ka operator hai (`(` par ruko); phir `c` push karo.
- **End:** `ops` khaali hone tak reduce karo. `nums` par bachi ek value jawab hai.

"Reduce" ka matlab: operator pop karo, `b` pop karo (right operand, sabse baad me push hua), `a` pop karo, `a op b` push karo.

```python
def apply_top(nums, ops):
    op = ops.pop()
    b = nums.pop()
    a = nums.pop()
    if op == "+":
        val = a + b
    elif op == "-":
        val = a - b
    else:
        val = a * b
    nums.append(val)
```

"Barabar **ya** ooncha" kyun? Kyunki `+ - *` left-associative hain. `10-4-3` me jab doosra `-` aata hai, pehle `-` ke paas dono operands, `10` aur `4`, aa chuke hain, aur use pehle chalna chahiye. "Barabar" par pop karna yahi karwata hai. Agar hum sirf "oonche" par pop karte, to pehla `-` rukta, doosra pehle chalta, aur hume `10-(4-3) = 9` milta.

Two-stack tareeka sahi tree kyun nikaalta hai? `ops` par intezaar karte ek operator `o` ke baare me socho. Wo stack se (reduce hokar) us pehle pal me nikalta hai jab inme se kuch hota hai: ek `)` uska bracket band karta hai, uski bracket gehraai par barabar ya neeche level ka operator aata hai, ya line khatam hoti hai. Har case me uska right operand poora hai: `o` ke baad us pal tak sab kuch ya to ek akela operand tha ya mazboot operators ka group jo pehle hi reduce ho chuka. Aur wo kabhi jaldi nahi nikalta: oonche level ka operator, jaise `+` ke baad `*`, bas upar push hota hai, kyunki uska left operand (aakhri value) pehle guna hona hai. Yahi padhne ka niyam hai "`*` `+` se pehle, ek level left se right, brackets pehle".

Is tark me bracket ki deewar maayne rakhti hai. Jab `(3*25+10)` ke andar `+` aata hai, to `(` ke neeche wala `-` barabar level ka hai, par use reduce nahi hona chahiye: uska right operand poora bracket hai, jo abhi poora nahi hua. Loop ki shart "`(` par ruko" hi use bachaati hai.

Kya hum pehle line ko shunting-yard se postfix me badal kar phir postfix evaluate kar sakte hain? Haan, aur ye achha design hai jab ek hi expression kai baar evaluate ho (jaise table me alag values ke saath). Yahan har line ek baar evaluate hoti hai, to postfix list banana bina faayde ka extra kaam aur extra memory hai. Calculator dono kaam ek pass me karta hai: jahan shunting-yard operator ko **output** karta, calculator use **reduce** karta hai.

Phir `runLine` teen steps hai:

```python
def run_line(line, table):
    eq = line.index("=")
    name = line[:eq]
    value = evaluate(line[eq + 1:], table)
    table[name] = value
    return value
```

Table ek hash map hai: Python `dict`, C++ `unordered_map<string, long long>`, Java `HashMap<String, Long>`, JavaScript `Map`. C me built-in map nahi hai, to reference zyada se zyada 10 letters ke naam ko ek 64-bit number me pack karta hai (base 27, har letter `1` se `26`) aur `2^16` slots ki open-addressing table rakhta hai, jo aa sakne wale alag naamon ki ginti se teen guna se zyada hai.

Zyada se zyada `2 · 10^4` lines ke liye `2^16` slots kyun? Har line zyada se zyada ek naya naam jodti hai, to zyada se zyada `2 · 10^4` naam hain. `65536` slots ke saath table ek-tihaai se kam bhari hai, aur open addressing (agar slot kisi aur naam ne le liya, to agla try karo) average me ek-do steps me khaali ya matching slot dhoondh leti hai. Key naam ko base 27 me pack karti hai taaki alag naam hamesha alag keys dein: `27^10` lagbhag `2 · 10^14` hai, 64 bits ke kaafi andar.

Chalo `rice = 1000` table me rakhkar `dal=rice-(3*25+10)` ki right side par evaluator haath se chalaate hain. Stacks neeche se upar likhe hain.

```text
token  action                                   nums            ops
rice   push table[rice]                         [1000]          []
-      ops empty: push                          [1000]          [-]
(      push                                     [1000]          [-, (]
3      push                                     [1000, 3]       [-, (]
*      top is '(': push                         [1000, 3]       [-, (, *]
25     push                                     [1000, 3, 25]   [-, (, *]
+      top * is higher: reduce 3*25 = 75        [1000, 75]      [-, (]
       top is '(': push +                       [1000, 75]      [-, (, +]
10     push                                     [1000, 75, 10]  [-, (, +]
)      reduce 75+10 = 85, drop '('              [1000, 85]      [-]
end    reduce 1000-85 = 915                     [915]           []
```

Value `915` hai, aur ab jaakar `dal` table me likha jaata hai.

Aur `rice = 1000` aur `dal = 915` ke saath `rice=rice+dal*2` par:

```text
token  action                                   nums              ops
rice   push 1000 (the old value)                [1000]            []
+      push                                     [1000]            [+]
dal    push 915                                 [1000, 915]       [+]
*      top + is lower: just push                [1000, 915]       [+, *]
2      push                                     [1000, 915, 2]    [+, *]
end    reduce 915*2 = 1830                      [1000, 1830]      [+]
       reduce 1000+1830 = 2830                  [2830]            []
```

Phir `rice` `2830` ban jaata hai.

Chalo doosre sample ki teesri line `tiffin=toast-tea*(tea-1)` bhi chalaate hain, `toast = 10^18` aur `tea = 10^9` ke saath:

```text
token  action                                   nums                         ops
toast  push 10^18                               [10^18]                      []
-      push                                     [10^18]                      [-]
tea    push 10^9                                [10^18, 10^9]                [-]
*      top - is lower: push                     [10^18, 10^9]                [-, *]
(      push                                     [10^18, 10^9]                [-, *, (]
tea    push 10^9                                [10^18, 10^9, 10^9]          [-, *, (]
-      top is '(': push                         [10^18, 10^9, 10^9]          [-, *, (, -]
1      push                                     [10^18, 10^9, 10^9, 1]       [-, *, (, -]
)      reduce 10^9 - 1, drop '('                [10^18, 10^9, 10^9 - 1]      [-, *]
end    reduce 10^9 * (10^9 - 1)                 [10^18, 10^18 - 10^9]        [-]
       reduce 10^18 - (10^18 - 10^9)            [10^9]                       []
```

Beech ki value `10^18 - 10^9` limit ke paas hai, aur aakhri jawab phir chhota hai. Har step 64 bits me aata hai; kai steps 32 me nahi aate.

Ek galat mod jo dekhne layak hai: "naam akele letters hain, to 26 values ka array kaafi hai".

```cpp
long long table[26];
...
nums.push_back(table[c - 'a']);   // only the first letter of the name
```

Sample 1 ke liye ye chal bhi jaata hai, kyunki `rice` aur `dal` alag letters se shuru hote hain. `tea`, `toast` aur `tiffin` ke liye ye fail hota hai: teeno `t` wala cell share karte hain. `toast=tea*tea` ke baad us cell me `toast` hai, to `tiffin=toast-tea*(tea-1)` me har `tea` `10^18` padha jaata hai. **Seekh: symbol table poore naam se key hoti hai; poora token padho, aur poora token hi dhoondho.**

Doosra galat mod: `int` values. `toast=tea*tea` hai `10^18`. Java me `int` chupchaap ghoom jaata hai; C++ me signed overflow undefined behaviour hai. Dono tarah jawab bekaar hai, aur `toast` use karne wali baad ki lines bhi bekaar. Notebook me jaldi hua ek overflow uske baad ki har line ko zeher de sakta hai.

Ye dekhne ke liye ki `int` kitni jaldi toot-ta hai, ye rahi ek chhoti notebook ki pehli values jo baar-baar square karti hai:

```text
line            true value               32-bit int value
a=50000         50000                    50000
b=a*a           2500000000               -1794967296
c=b-a           2499950000               -1795017296
```

`int` me doosri line hi galat hai, aur teesri line wo galti viraasat me leti hai. 64-bit values ke saath har line `9.2 · 10^18` tak exact hai, aur input vaada karta hai ki hum kabhi `10^18` paar nahi karte.

Teesra galat mod brute force wala sabse-andar-bracket idea hai: ye sahi jawab deta hai aur sirf time par fail hota hai, gehre tests par. Ye teeno me sabse khatarnaak hai, kyunki haath se try kiya har chhota test paas hota hai. Sirf das hazaaron bracket jodiyon wali line dikkat dikhati hai, aur contest me tum ise sirf time-limit verdict ki tarah dekhoge. **Seekh: jab koi idea har chhote step ke baad poora input dobara scan kare, to us par bharosa karne se pehle steps ki ginti ko input ki lambai se guna karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum **poora** number aur **poora** naam padhte hain? Haan: jab tak agla character digit ya letter hai, ek loop.
- Kya naam **poore** naam se dhoondha jaata hai? Haan.
- Kya operator **barabar ya oonche** level par reduce karta hai, aur `(` par rukta hai? Haan.
- Kya **right** operand pehle pop hota hai? Haan: `b = pop()`, phir `a = pop()`.
- Kya value right side ke **baad** store hoti hai? Haan.
- Kya saari values 64-bit hain (`long long`, `long`, `BigInt`)? Haan.
- Kya koi recursion hai? Nahi.

[[code-tabs]]

Java version dono stacks ko sabse lambi line ke size ke saade arrays me rakhta hai, aur har line ki shuruaat me unke tops reset karta hai, to har token par koi object nahi banta. C version numbers ko `x = x * 10 + (c - '0')` se digit dar digit padhta hai, jo surakshit hai kyunki number zyada se zyada `10^9` hai. JavaScript har value ke liye `BigInt` use karta hai, kyunki `10^18` `2^53` se bahut aage hai.

Har line me spaces nahi hain, to har language use ek token ki tarah padh sakti hai: Python poore input ko whitespace par split karta hai, C++ `cin >> line` use karta hai, Java `In` class, aur C `scanf("%200004s", ...)` se ek static buffer me jo sabse lambi mumkin line ke liye kaafi bada hai. Pehla token `m` hai; phir har line padh kar usi table ke saath `runLine` ko di jaati hai.

Dekho ye hissa kitna chhota hai. Asli kaam table ko evaluator se alag karne me tha, aur "barabar ya ooncha" wale niyam me.

## Jaancho aur seekho

Chalo pehle sample par code ko chalta dekhte hain. Har reduce operator aur uski push ki value dikhata hai; har line apni value ko apne naam ke neeche store karke khatam hoti hai.

[[visual:mess-bill-dry-run]]

### Ise test kaise karein?

Submit se pehle ye haath se chalao:

- `x=10-4-3` ko `3` dena chahiye (ek level par left se right).
- `x=2+3*4` ko `14` dena chahiye, aur `x=(2+3)*4` ko `20`.
- `a=5`, phir `a=a*a`, phir `a=a-a*2`: `5`, `25`, `-25` (right side par purani values).
- `tea=7`, `toast=8`, `tiffin=tea+toast`: `7`, `8`, `15` (same pehle letter wale naam).
- `x=((((((9))))))` ko `9` dena chahiye (akeli value ke around brackets).
- `x = 9` ke saath `y=x*(x-(x-(x-1)))` ko `9 * (9 - (9 - 8)) = 72` dena chahiye (same naam ke saath nested brackets).

Random testing ke liye chhoti lines par recursive-descent brute force se milao; ye bilkul alag tareeka hai, to dono ka milna bahut kuch kehta hai. Phir gehri lines par sirf tez version chalao.

Hamara test generator har line ek random expression tree se banata hai jiski har value pata hai, use sirf zaroori brackets ke saath likhta hai (aur kuch tests me `((x))` jaisi extra jodiyan), aur check karta hai ki raaste ki har value `10^18` ke andar rahe. Dono taraf naam dobara use karne wali lines, aur same pehle letter ke liye chune naam, jaan boojh kar milaaye gaye hain.

### Time complexity kya hai?

Har token do me se kisi ek stack par ek baar push aur ek baar pop hota hai. Table lookup ya store hash map ke liye average `O(1)` hai (zyada se zyada 10 letters ke naam ke liye). To `n` lambai ki ek line `O(n)` leti hai, aur poori notebook ki Time complexity `O(total length)` hai, zyada se zyada `2 · 10^5` steps. Sabse-andar-bracket wala tareeka har line ke liye `O(P · n)` tha.

### Space complexity kya hai?

Sabse lambi line ke do stacks ke liye `O(n)`, aur table ke liye `O(number of names)`.

### Dilchasp observations

- Evaluator ko kabhi pata nahi chalta ki value naam se aayi. Isiliye calculator me variables jodna aasaan hai: tokenizer aur table badalte hain, stacks nahi.
- Reassignment sirf isliye surakshit hai kyunki hum end me store karte hain. Kai asli languages ka `x = x + 1` ke liye yahi niyam hai.
- Notebook ek chhota program hai. Table uski memory hai, har line ek statement hai, aur output har step ke baad memory ka trace hai.
- Gehre tests brackets me gehre hain, operators me lambe nahi: `5-(6-(7-(8-...)))` jaisi line me har number ke liye ek bracket jodi hai.
- Agar notebook me `10^6` lines hoti jo har pehle ka naam use karti, to bhi hash map sahi auzaar hota: har lookup average me `O(1)` hai, chahe kitne bhi naam hon.
- Lines ka order hi yahan akela "control flow" hai. Ek `if` ya loop jodo aur notebook ek asli programming language ban jaati hai; expression wala hissa bilkul nahi badlega.

### Aam galtiyan

- Table ko pehle letter, ya ek akele character se key karna.
- Right side evaluate karne se pehle naam store karna.
- `int` values: `10^9 * 10^9` overflow hota hai.
- Sirf "oonche" par reduce karna: `10-4-3` ban jaata hai `9`.
- Bracket ki deewar bhoolna: `(` ko operator ki tarah pop karna.
- Recursion: sahi, par `5 · 10^4` nested brackets par crash.
- Har step ke baad sabse andar wala bracket dobara dhoondhna: sahi, par `O(P · n)`.
- Naam ke andar ke digit ko naam ka hissa maanna: yahan naamon me sirf letters hain, to digit hamesha naya token shuru karta hai. (Asli languages me `x2` ek naam hai; tab niyam hai "letter naam shuru karta hai, aur letters ya digits use aage badhate hain".)

### Hamare tests kaunse edge cases check karte hain

Sirf number wali line, ek naam ko doosre me copy karna, naam ko khud se dobara assign karne wali lines, sab ek hi letter se shuru hone wale naam, theek `10^18` tak pahunchne wali values, negative results, lagbhag `2 · 10^4` nested brackets wali line, hazaaron chhote bracket groups wali lines, bilkul bina brackets wali lines, aur ek saath `2 · 10^4` chhoti lines.

### Interview follow-ups

- "Value milne se pehle use hua naam report karo." Padhne se pehle table check karo aur naam ke saath error lautao.
- "Division jodo." Rounding tay karo (zero ki taraf ya floor) aur divide se pehle zero check karo.
- "Unary minus jodo." Lesson ka `expectOperand` flag aur ek alag operator `u` use karo jo push hote waqt kuch pop nahi karta.
- "`x+=5` allow karo." `=` se pehle ka operator padho, right side evaluate karo, phir `x = x op value` lagao.
- "End me table print karo, naam se sorted." Keys jama karo, sort karo, aur `name value` jodiyan print karo; ye chhote program ka "memory dump" hai.
- "Aakhri `k` lines undo karo." Har line ke liye ek (name, old value) jodi ka stack rakho, aur use `k` baar pop karo; ye pichhle stack chapter ka undo stack hai.
- "Kai queries line `k` par kisi naam ki value poochhti hain." Har naam ke liye (line, value) jodiyon ki list rakho aur us par binary search karo.

**Reflection ek naye idea ko purane se jodta hai: variables wala calculator wahi two-stack evaluator hai, plus ek hash map jo naamon ko numbers me badalta hai. Dono hisse alag rakho, store karne se pehle evaluate karo, aur ek stack ko, baar-baar ki khoj ko nahi, yaad rakhne do ki adhoora kaam kahan intezaar kar raha hai.**
