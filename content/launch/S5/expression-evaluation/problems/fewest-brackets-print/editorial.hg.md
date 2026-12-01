## Samasya

**Har postfix line (ek-letter operands aur `+ - * / ^`) ke liye wahi expression sabse kam brackets wale infix me print karo, taaki padhne ke aam niyam bilkul wahi expression wapas dein. Ise ek function `fewestBrackets(s)` se likho, bina recursion ke.**

```text
Input     Output
3         (a+b)*c
ab+c*     a+(b-c)
abc-+     a-b-c
ab-c-
```

`ab+c*` `a+b` ko `c` se guna karta hai; brackets ke bina `a+b*c` sirf `b` ko guna karega. `abc-+` `a` aur `b-c` ko jodta hai; brackets ke bina `a+b-c` ko `(a+b)-c` padha jaayega. `ab-c-` hai `(a-b)-c`, aur `a-b-c` theek isi tarah padha jaata hai, to brackets nahi chahiye.

## Samasya samjho

Turant code par mat koodo. Brackets aisa topic hai jahan sab ko lagta hai ki jawab "pata hai" aur zyaadatar pehli koshishein kisi ek chhote case me galat hoti hain. To kuch bhi likhne se pehle hum niyamon ko bilkul pakka kar lenge.

> **Note:** Interview me sawaal "bracket kab maayne rakhta hai?" ka ek pakka jawab hai, aur use bol kar kehna faayde ka hai: kisi child ke around bracket tabhi chahiye jab uske bina padhne wala child ke operator ko kisi aur cheez se jod de. Ye precedence **aur** associativity par nirbhar hai, aur is par ki child kis side hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har line ek-letter operands wala ek **valid postfix** expression hai. Lines ek doosre se alag hain.
- Postfix pehle hi tree tay kar deta hai: har operator ke theek do operands hain, ek **left** aur ek **right**.
- Hum **infix** print karte hain: left operand, operator, right operand, jahan zaroori ho wahan brackets ke saath.
- Padhne wala **precedence** use karta hai: `^` upar, phir `* /`, phir `+ -`.
- Padhne wala **associativity** use karta hai: `+ - * /` left-associative hain, `^` right-associative.
- Hum **expression** bachaate hain, sirf value nahi: `a+(b+c)` apne brackets rakhta hai.
- Lines lambi ho sakti hain (sab milakar `2 · 10^5` characters tak) aur bahut gehri nested, to **koi recursion nahi**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
string fewestBrackets(const string& s) {
    // 1) rebuild the tree from postfix, with a stack of node indexes
    // 2) for every operand, decide: does it need brackets around it?
    // 3) write the tree in infix order, without recursion
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek string padhta hai aur ek string lautata hai, aur kaam "banao", "tay karo" aur "likho" me bant jaata hai.

### Input ke baare me sawaal

- Kya line ek akela letter ho sakti hai? **Haan**, aur jawab wahi letter hai.
- Kya har line valid postfix hai? **Haan.**
- Kya numbers, spaces ya unary operators hain? **Nahi.** Sirf `a` se `z` aur paanch binary operators.
- Nesting kitni gehri ho sakti hai? Line jitni: `10^5` operators wala `abcd...----` `10^5` levels gehri chain hai.

### Padhne ke niyamon ke baare me sawaal

- Kya `*` aur `/` ek hi level ke hain? **Haan.** To `a/b*c` hai `(a/b)*c`, left se right padha gaya, aur `a/(b*c)` ko apne brackets chahiye.
- Kya `+` aur `-` ek hi level ke hain? **Haan.** `a-b+c` hai `(a-b)+c`.
- Kya `^` akela right-associative operator hai? **Haan.** `a^b^c` hai `a^(b^c)`.
- Kya `^` se zyada mazboot kuch hai? Sirf ek letter, ya ek bracket, jo ek operand gina jaata hai.

### Output ke baare me sawaal

- Kya jawab unique hai? **Haan.** Har bracket jodi ya to zaroori hai ya nahi, baaki se alag, to "sabse kam" ek pakki string hai.
- Kya poore expression ke around brackets ho sakte hain? **Kabhi nahi**: root ka koi parent nahi, to koi uske operands nahi chura sakta.
- Kya akele letter ke around brackets ho sakte hain? **Kabhi nahi.** Letter ko toda nahi ja sakta.
- Output kitna lamba hai? Zyada se zyada `L + 2 · (number of operators)`, to lagbhag `2 · 10^5 + 2 · 10^5`, yaani `4 · 10^5` characters.

> **Note:** "Bilkul wahi expression" wala hissa hi poori samasya hai. `a+(b+c)` aur `a+b+c` ki value ek hai, par tree alag: pehle me upar wale `+` ka right operand `b+c` hai, doosre me uska left operand `a+b` hai. Hume tree wapas banana hai, to jo brackets algebra hata deti, wo rehne chahiye.

### Padhne wala infix line ko kaise group karta hai?

Har operator ki ek **kheench** maano. Zyada precedence ka matlab zyada mazboot kheench. `a+b*c` me letter `b` `+` aur `*` ke beech baitha hai; `*` zyada kheenchta hai, to `b` `*` ke saath jaata hai. `a-b-c` me `b` barabar kheench wale do `-` ke beech hai; left-associative operator me **left** wala jeetta hai, to `b` pehle `-` ke saath jaata hai. `a^b^c` me `b` do `^` ke beech hai; right-associative operator me **right** wala jeetta hai, to `b` doosre `^` ke saath jaata hai.

Bracket ek deewar hai: bahar ka koi andar ka kuch nahi kheench sakta. To hamara kaam hai kisi operand ke around deewar theek tab lagaana jab warna padhne wala uska koi hissa kheench le.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
ab+c*      ->   (a+b)*c
```

**Kyun ye example?** Left operand `a+b` apne parent `*` se **kamzor** hai. Bracket ke bina `*` `b` ko `+` se kheench lega. Ye seedha precedence wala case hai.

```text
abc-+      ->   a+(b-c)
```

**Kyun ye example?** Right operand `b-c` ka level apne parent `+` ke **barabar** hai. Bracket ke bina `a+b-c` left se right `(a+b)-c` padha jaata hai. Left-associative operator ki right side par barabar level ko brackets chahiye. Yahi case zyaadatar log bhool jaate hain.

```text
ab-c-      ->   a-b-c
```

**Kyun ye example?** Phir barabar level, par ab **left** side par. Left se right padhna waise bhi pehle `a-b` group karta hai, to bracket nahi chahiye. Pichhle example ke saath ye dikhata hai ki **side** maayne rakhti hai.

Aur doosra sample right-associative operator dikhata hai:

```text
ab^c^      ->   (a^b)^c
abc^^      ->   a^b^c
```

`^` ke liye sab palat jaata hai: **left** par barabar level ko brackets chahiye, **right** par barabar level ko nahi.

Ek aur example teeno levels aur dono sides ek saath milata hai: `abc^*de-/` hai `(a*(b^c))/(d-e)`.

```text
abc^*de-/   ->   a*b^c/(d-e)
```

`*` ke andar ka `^` zyada mazboot hai, to wo bina bracket rehta hai: `a*b^c`. `*` `/` ka left child hai, barabar level par, jo left-associative operator ke liye surakshit side hai, to wo bhi bina bracket rehta hai. `d-e` `/` se kamzor hai, to use brackets milte hain. Teen mumkin bracket jodiyon me se sirf ek chahiye.

Kuch observations:

- Child ko brackets chahiye ya nahi, ye sirf teen cheezon par nirbhar hai: child ka operator, parent ka operator, aur side (left ya right).
- Letter ko kabhi brackets nahi chahiye. Hum letters ko sabse ooncha "level" de sakte hain, maan lo 4, taaki wo kabhi kisi se kamzor na hon.
- Faisla parent ke upar ki kisi cheez par nirbhar nahi karta. Agar child apne parent ke paas surakshit hai, to upar ka koi use chhoo nahi sakta, kyunki parent khud ya to poora operand hai ya wrapped hai.

Aakhri baat par ek pal rukna chahiye. Grandparent kabhi grandchild se kyun nahi chura sakta? Maan lo parent `P` apne parent `G` me bracket me nahi hai. Matlab `P` us side par "`G` jitna ya usse mazboot" paaya gaya. `P` ka bina bracket wala child `C` apni side par "`P` jitna ya usse mazboot" hai. Agar `G` `C` ka koi hissa kheench paata, to use us jagah `P` se zyada kheenchna padta, par `P` pehle hi `G` se jeet chuka hai. To niyam local hai, aur hum har child ko sirf uske parent ko dekh kar tay kar sakte hain.

### Niyam

Maan lo `p` parent ka level hai aur `q` child ka level (letters ka level 4).

- **Left child:** brackets agar `q < p`, ya agar `q == p` aur parent `^` hai.
- **Right child:** brackets agar `q < p`, ya agar `q == p` aur parent `^` nahi hai.

Baaki sab bina bracket print hota hai. Chalo niyam ko ek mile-jule case `ab+cd-*e/` par check karte hain, jo `((a+b)*(c-d))/e` hai:

```text
node   parent  side   child level  parent level  brackets?
a+b    *       left   1            2             yes (weaker)
c-d    *       right  1            2             yes (weaker)
(..)*(..) /    left   2            2             no  (equal, left side, / is left-assoc)
e      /       right  4            2             no  (a letter)
```

To jawab `(a+b)*(c-d)/e` hai. Padhne wala pehle `(a+b)*(c-d)` group karta hai, kyunki `*` aur `/` left se right chalte hain, aur phir `e` se divide karta hai. Yahi wo tree hai jisse humne shuru kiya tha.

Ye raha poora niyam ek table ki tarah, har level ke parent aur har level ke child ke liye. "L" left wala child hai, "R" right wala; "( )" ka matlab brackets.

```text
parent      child + -     child * /     child ^       letter
+ -         L: no         L: no         L: no         no
            R: ( )        R: no         R: no         no
* /         L: ( )        L: no         L: no         no
            R: ( )        R: ( )        R: no         no
^           L: ( )        L: ( )        L: ( )        no
            R: ( )        R: ( )        R: no         no
```

Table ko row ke saath padho: parent har kamzor child ko dono sides par wrap karta hai, mazboot child ko kabhi nahi, aur barabar child ke liye wo side wrap karta hai jise padhne wala warna galat tarah group karta. Diagonal hi akeli jagah hai jahan side maayne rakhti hai, aur diagonal par `^` wali row baaki rows ki parchhai hai.

### Ye sabse kam kyun hai, aur sahi kyun hai?

Do baatein sach honi chahiye: jo bhi bracket hum likhte hain wo zaroori hai, aur jo bhi bracket hum chhodte hain wo surakshit hai.

**Jo bhi bracket hum likhte hain wo zaroori hai.** Ek child lo jise niyam wrap karta hai, maan lo parent `P` ka right child `C`, jahan `C` `P` se kamzor hai. Bracket hata do. Ab `C` ke andar ka wo pehla operator jo `C` ke top par hai (uska root) us operand ke theek baad baitha hai jo uske pehle aata hai, aur `P` us operand ki doosri taraf baitha hai. Padhne wala dono ko milata hai: `P` zyada mazboot hai, to `P` wo operand le leta hai, aur tree badal jaata hai. Barabar level wale cases me bhi yahi tark hai, bas associativity tie ko galat taraf todti hai.

**Jo bhi bracket hum chhodte hain wo surakshit hai.** Ek child lo jise niyam bina bracket chhodta hai. Uska root operator parent se mazboot hai, ya barabar hai aur us side par hai jahan tie child ko jaata hai. To child aur parent ki seema par child apna operand rakhta hai. Aur humne upar dikhaya ki upar ka koi parent se behtar nahi kar sakta. To padhne wala wahi tree dobara banata hai.

Kyunki har jodi apne aap tay hoti hai, aur har faisla majboori ka hai, jawab unique hai.

### Brute force

Sabse seedha idea lesson ka postfix-to-infix stack hai, ek chhote badlaav ke saath: har string ke saath uske upar wale operator ka level bhi rakho. Jab operator aata hai:

- right tukda `(b_text, pb)` aur left tukda `(a_text, pa)` pop karo;
- agar left niyam kahe to `a_text` ko brackets me wrap karo, aur right niyam kahe to `b_text` ko;
- `(a_text + c + b_text, p)` push karo.

```python
stack = []
for c in s:
    if c in PREC:
        b_text, pb = stack.pop()
        a_text, pa = stack.pop()
        p = PREC[c]
        if pa < p or (pa == p and c == "^"):
            a_text = "(" + a_text + ")"
        if pb < p or (pb == p and c != "^"):
            b_text = "(" + b_text + ")"
        stack.append((a_text + c + b_text, p))
    else:
        stack.append((c, 4))
answer = stack[0][0]
```

Ye sahi hai, aur chhota hai. Chalo ise `abc-+` par chalaate hain:

```text
char  action                                   stack
a     push ("a", 4)                            [a]
b     push ("b", 4)                            [a, b]
c     push ("c", 4)                            [a, b, c]
-     left b (4 > 1), right c (4 > 1): "b-c"   [a, (b-c, 1)]
+     left a: bare; right b-c: 1 == 1, + is
      left-assoc: wrap -> "a+(b-c)"            [(a+(b-c), 1)]
```

Dikkat copying hai. Har join ek bilkul nayi string banata hai jisme dono operands hote hain. `abcd...----` jaisi chain me (pehle saare letters, phir saare operators), right operand har step lagbhag 4 characters badhta hai: `c-d`, phir `b-(c-d)`, phir `a-(b-(c-d))`, aur aise hi. `10^5` operators ke saath joins lagbhag `4 + 8 + 12 + ... ≈ 2 · 10^10` characters copy karte hain. Ye kisi bhi language me bahut dheema hai. Left chain `ab-c-d-...` me left side par yahi dikkat hai.

> **Note:** String-stack wala idea sirf isliye quadratic hai kyunki strings copy hoti hain. Faisle khud (bracket ya nahi) har ek `O(1)` ke hain. To ilaaj koi zyada chalaak niyam nahi; text banane ka ek alag tareeka hai.

### Optimal

Kaam ko do passes me baanto.

**Pass 1: tree banao aur brackets tay karo.** Wahi postfix stack use karo, par strings nahi, **indexes** push karo. Kisi character ka node `s` me uska index hai. Jab index `i` ka operator aata hai:

- `b = pop()` uske right operand ka index hai, `a = pop()` left operand ka;
- `left[i] = a`, `right[i] = b` store karo;
- `s[a]`, `s[b]` aur `s[i]` use karke `wrap[a]` left niyam se aur `wrap[b]` right niyam se tay karo;
- `i` push karo.

Har operator `O(1)` kaam karta hai. Pass ke baad stack me ek index bachta hai: root.

**Pass 2: tree ko infix order me likho.** In-order ka matlab: left subtree, phir operator, phir right subtree, aur jis node ka `wrap` set hai uske around `(` aur `)`. Tree `10^5` levels gehra ho sakta hai, to recursion ki jagah hum chhote kaamon ka ek explicit stack use karte hain:

- node index `x ≥ 0` ka matlab "node `x` visit karo";
- `-1` ka matlab "`)` likho";
- `-2 - k` ka matlab "operator `s[k]` likho".

Node `x` visit karna:

- agar `wrap[x]`, to abhi `(` likho aur `-1` push karo, taaki `)` poore subtree ke baad likha jaaye;
- agar `x` letter hai, use likho;
- warna `right[x]`, phir `-2 - x`, phir `left[x]` push karo. Stack sabse baad me push hui cheez pehle lautata hai, to pehle left subtree nikalta hai, phir operator, phir right subtree.

```python
out = []
todo = [root]
while todo:
    x = todo.pop()
    if x == -1:
        out.append(")")
    elif x < -1:
        out.append(s[-2 - x])
    else:
        if wrap[x]:
            out.append("(")
            todo.append(-1)
        if left[x] == -1:
            out.append(s[x])
        else:
            todo.append(right[x])
            todo.append(-2 - x)
            todo.append(left[x])
answer = "".join(out)
```

Har output character ek baar append hota hai, aur har node ek baar visit hota hai. End me list ko join karna ek linear copy hai.

Chalo dono passes `abc-+` (indexes 0 se 4) par haath se chalaate hain.

Pass 1:

```text
i  char  action                                         stack
0  a     push 0                                         [0]
1  b     push 1                                         [0, 1]
2  c     push 2                                         [0, 1, 2]
3  -     right=2, left=1; wrap[1]=no, wrap[2]=no        [0, 3]
4  +     right=3, left=0; wrap[0]=no, wrap[3]=YES       [4]
```

`i = 4` par right child node 3 hai, `-`, level 1, `+` ke barabar, left-associative operator ki right side par: use wrap karo.

Pass 2 (`todo` stack neeche se upar likha hai):

```text
pop   meaning              write   todo after
4     visit +              -       [3, -6, 0]
0     visit a              a       [3, -6]
-6    operator s[4]        +       [3]
3     visit -, wrapped     (       [-1, 2, -5, 1]
1     visit b              b       [-1, 2, -5]
-5    operator s[3]        -       [-1, 2]
2     visit c              c       [-1]
-1    close                )       []
```

Likha gaya: `a+(b-c)`. Match karta hai.

Chalo doosre sample ki lines par bhi pass 1 chalaate hain, jahan `^` niyam ko palat deta hai.

```text
line    i  char  left  right  child levels  wrap left  wrap right
ab^c^   2  ^     a     b      4, 4          no         no
        4  ^     a^b   c      3, 4          YES        no
abc^^   3  ^     b     c      4, 4          no         no
        4  ^     a     b^c    4, 3          no         no
```

`ab^c^` me bahar wale `^` ka barabar level wala child **left** par hai: right-associative operator ke liye use brackets chahiye, to jawab `(a^b)^c` hai. `abc^^` me barabar level wala child **right** par hai, jahan padhne wala use waise bhi rakhta hai, to jawab `a^b^c` hai.

Ek galat mod jo dekhne layak hai: "child ko brackets tabhi chahiye jab wo apne parent se kamzor ho".

```python
wrap[a] = PREC.get(s[a], 4) < PREC[c]
wrap[b] = PREC.get(s[b], 4) < PREC[c]
```

Ye `ab+c*` sahi deta hai. Par `abc-+` ke liye ye `a+b-c` print karta hai, jise padhne wala `(a+b)-c` samajhta hai, ek alag tree. **Seekh: akele precedence brackets tay nahi karti; jab levels barabar hon, to side aur associativity tay karte hain.**

Doosra galat mod: bhool jaana ki `^` right-associative hai aur har operator ke liye left-associative niyam lagaana. Tab `abc^^`, jo `a^(b^c)` hai, ko aise brackets mil jaate hain jo use nahi chahiye, `a^(b^c)`, aur `ab^c^`, jo `(a^b)^c` hai, apne zaroori brackets kho deta hai aur `a^b^c` print hota hai, jise padhne wala `a^(b^c)` samajhta hai. **Seekh: "barabar level" ke har niyam ki right-associative operators ke liye ek parchhai hoti hai.**

Teesra galat mod string stack khud hai. Ye sahi hai, to chhote tests paas kar leta hai, aur phir lambi chain par time khatam ho jaata hai. Anti tests isi "dheema par sahi" idea ke liye bane hain.

### String stack sach me kitna dheema hai?

`10^5` minus signs ki right chain par string stack `10^5` joins karta hai, aur `k`-va join lagbhag `4k` characters copy karta hai. Kul lagbhag `2 · 10^10` character copies hain. C++ me kuch arab copies per second par bhi ye kai seconds hain; Python me ye aur bhi bura hai, kyunki har join ek naya object bhi banata hai. Hamare tests me aisi chains hain, aur string stack un par time limit paar kar jaata hai jabki two-pass wala tareeka palak jhapakte khatam ho jaata hai.

Kya strings rakhkar copying se bach sakte hain? Kuch languages me "ropes" hote hain (saajhe tukdon se bani strings), aur Python me tukdon ko lists me jama karke end me ek hi baar join kiya ja sakta hai. Par tukdon ki list jo har join par badhaayi jaaye, usme wahi copying ki dikkat hai jab tak tukde copy ki jagah link na hon. Jaise hi tum tukde link karte ho, tumne tree dobara bana liya. To tree bas ek mumkin hal nahi; "bina copy kiye jodna" wahi ban jaata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya **pehla** pop right operand hai? Haan, har postfix stack ki tarah.
- Kya letters ka level 4 hai, taaki wo kabhi wrap na hon? Haan.
- Left niyam: `q < p` ya (`q == p` aur parent `^` hai)? Haan.
- Right niyam: `q < p` ya (`q == p` aur parent `^` nahi hai)? Haan.
- Kya root kabhi wrap nahi hota? Haan: koi uske liye `wrap` set nahi karta, aur wo `False` se shuru hota hai.
- Kya walk recursion se mukt hai? Haan: ek explicit `todo` stack.
- Walk me kya right child operator aur left child se **pehle** push hota hai? Haan, to left child pehle nikalta hai.
- Kya akela letter chalta hai? Haan: root ek leaf hai, to walk use likhkar ruk jaata hai.

[[code-tabs]]

C++ me output string `3n` characters reserve karti hai, jo har letter, operator aur bracket ke liye kaafi hai. Java me `todo` stack `3n + 3` size ka saada `int` array hai: har visit zyada se zyada 4 entries push karta hai aur 1 pop, aur push wale visits zyada se zyada `n` hain. C me arrays static hain, kyunki 8 MB stack par 200000 elements ka ek `int` array theek hai par aise kai arrays aur output buffer uske bahar zyada surakshit hain. JavaScript tree ke liye typed arrays use karta hai aur end me characters ka array join karta hai.

Dekho har pass kitna chhota hai. Asli kaam niyam me tha aur ye dekhne me ki dheema hissa copying tha, faisla nahi. Jab ye do ideas saaf ho gaye, to code lagbhag khud likh gaya.

## Jaancho aur seekho

Chalo pehle sample par code ko chalta dekhte hain. Har operator par pass 1 tay karta hai ki uske left aur right operands ko brackets chahiye ya nahi; har line ke end me walk jawab likhta hai.

[[visual:fewest-brackets-dry-run]]

### Ise test kaise karein?

Ek badhiya self-check: apna output lo, use shunting-yard converter (lesson wala) se wapas padho, aur postfix me badlo. Tumhe input line wapas milni chahiye, character dar character. Agar wahi **value** par alag line mile, to koi bracket gayab hai. Aur "sabse kam" check karne ke liye apne jawab se har bracket jodi ek-ek karke hata kar dekho; har baar wapas mila postfix badalna chahiye.

Haath se chalane ke liye chhote cases:

- `abc++` ko `a+(b+c)` dena chahiye, `a+b+c` nahi.
- `ab*c/` ko `a*b/c` dena chahiye; `abc/*` ko `a*(b/c)`.
- `ab^c^` ko `(a^b)^c` dena chahiye; `abc^^` ko `a^b^c`.
- `ab-c^` ko `(a-b)^c` dena chahiye; `abc^-` ko `a-b^c`.
- Akela letter khud ko dena chahiye.

Random testing ke liye brute force (string stack) likho aur use hazaaron chhoti random lines par tez version se milao. Chhoti lines kaafi hain: niyam local hai, to usme koi bhi bug 3 se 9 characters ki lines par hi dikh jaata hai. Phir time check karne ke liye tez version ko akele lambi chains par chalao.

### Time complexity kya hai?

Pass 1 har character par `O(1)` kaam karta hai. Pass 2 har node ek baar visit karta hai aur har output character ek baar likhta hai. Time complexity har line ke liye `O(L)` hai, input ke liye `O(total length)`. String stack chains par `O(L^2)` tha.

### Space complexity kya hai?

`O(L)`: arrays `left`, `right`, `wrap`, postfix stack (zyada se zyada `L` entries), `todo` stack (chain par lagbhag `L` entries tak) aur output.

### Dilchasp observations

- Bracket ka faisla **local** hai: ye ek parent aur ek child ko dekhta hai. Isiliye postfix line par ek pass saare faisle kar sakta hai.
- `-` ki right chain par top wale ko chhod kar har operator wrap hota hai, aur output `a-(b-(c-(...)))` hai. `-` ki left chain par koi bracket nahi. Wahi operators, wahi letters, aur brackets ki ginti 0 se lagbhag `L / 2` tak jaati hai.
- Niyam ko letters jaanne ki zaroorat nahi. Saare letters ko `x` se badal do, brackets wahi rahenge.
- Agar paancho operators algebra ke matlab me associative hote, to "value bachaane wala" version aur brackets hata sakta tha; par `-`, `/` aur `^` aise nahi hain, aur samasya tree maangti hai, to hum kabhi nahi hataate.
- Do passes wala pattern tumhe phir milega: pehle stack se ek structure banao (yahan tree), phir use doosre stack se chalo. "Samjho" ko "print karo" se alag karne se hi har hissa linear bana.
- Jawab me brackets ki ginti is baat ka achha naap hai ki koi expression infix ke liye kitna "anokha" hai. Postfix aur prefix ko kabhi koi nahi chahiye, jo ek wajah hai ki purane calculators aur stack machines unhe use karte the.

### Aam galtiyan

- Sirf kamzor children ko wrap karna: `a+(b-c)` ban jaata hai `a+b-c`.
- `^` ko baaki operators jaisa maanna: `(a^b)^c` apne brackets kho deta hai.
- Root ko wrap karna, ya letters ko wrap karna.
- Operands ko galat order me pop karna, jo poore expression ko aaine me palat deta hai.
- Har operator par strings banana: sahi par chains par quadratic.
- Recursive in-order walk: `10^5` gehri chain par stack overflow.
- `todo` stack par operator aur children ko galat order me push karna, jo right subtree pehle likhta hai.
- Children se pehle closing `)` push karna bhool jaana, jisse wo `(` ke theek baad nikal aata hai.

### Hamare tests kaunse edge cases check karte hain

Ek akela letter; `abc++` jaisi lines jahan algebra bracket hata deti; dono sides par levels ki har jodi; `-` aur `*` ke saath mili sirf `^` wali lines; `2 · 10^5` characters ki left chains aur right chains (gehre trees, aur string stack ke liye anti tests); sirf ek level wali lines; aur ek saath 10000 chhoti lines. Sabse lambe outputs `-` ki right chains se aate hain, lagbhag `4 · 10^5` characters, phir bhi output limit se kaafi neeche.

### Interview follow-ups

- "Unary minus jodo." Ye apne level wala prefix operator hai (`^` se neeche, `* /` se upar, jaise lesson me). Iska akela operand iske right me hai, aur us operand ko brackets tab chahiye jab wo unary minus se kamzor ho, jaise `-(a+b)` me.
- "Sabse padhne layak brackets ke saath print karo." Ye style ka sawaal hai, niyam ka nahi: batao ki tum kya jodoge (jaise `*` ke andar har `^` ke around) aur tree wahi rakho.
- "Ulti taraf jao: infix se postfix." Ye shunting-yard tareeka hai; ye samasya uska ulta hai, aur dono ko ek hi precedence aur associativity table chalati hai.
- "Operator table input me di gayi hai." Fixed levels aur `c == "^"` test ki jagah table me lookup karo: har symbol ka level aur associativity. Do passes bilkul nahi badalte.
- "Aisi kai lines ka jawab print karo jo sub-expressions share karti hain." Har node ka text ek baar store karo aur uska hawala do, jo compilers me expression DAGs ka idea hai.
- "Sirf brackets gino." `wrap` flags gino; output ki zaroorat nahi.

**Reflection ek naye idea ko purane se jodta hai: postfix stack tree banata hai, bilkul waise jaise humne postfix evaluate kiya tha; naya idea bas ek local niyam hai jo child ko uske parent se milata hai, aur ye seekh ki string samasya ka dheema hissa aksar copying hota hai, sochna nahi.**
