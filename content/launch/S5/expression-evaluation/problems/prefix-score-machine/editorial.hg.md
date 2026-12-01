## Samasya

**Prefix tokens (numbers aur `+ - *`) ki har line ke liye uski value print karo. Ise ek function `evaluatePrefix(tokens)` se likho.**

```text
Input               Output
3                   5
- 9 4               20
* + 2 3 4           15
+ 7 * 2 - 10 6
```

`- 9 4` matlab `9 - 4 = 5`. `* + 2 3 4` matlab `(2 + 3) * 4 = 20`. `+ 7 * 2 - 10 6` matlab `7 + 2 * (10 - 6) = 15`.

## Samasya samjho

Turant code par mat koodo. Prefix pehli baar ajeeb lagta hai, kyunki hum operator ko operands ke beech me dekhne ke aadi hain. To pehle hum ise haath se padhna seekhenge, aur uske baad hi program ke baare me sochenge.

> **Note:** Interview me jab koi tumhe nayi notation dikhaye, to pehle do sawaal poochho: "left operand kaunsa hai?" aur "value kitni badi ho sakti hai?" Is samasya me dono jawabon me ek jaal chhupa hai.

Chalo statement ko uske **key hisson** me todte hain:

- Har line ek **prefix** expression hai. Lines ek doosre se alag hain.
- Tokens **single spaces** se alag hain, to hum line ko spaces par split kar sakte hain.
- Ek token ya to **number** hai (kai digits ka ho sakta hai) ya **operator** `+`, `-` ya `*`.
- Har operator ke theek **do** operands hain, uske baad likhe: pehle **left**, phir **right**.
- Input hamesha ek **valid** prefix expression hai. Errors report karne ki zaroorat nahi.
- Values size me **`10^18`** tak ja sakti hain, positive ya negative.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long evaluatePrefix(const vector<string>& tokens) {
    // walk the tokens in some order
    // keep the values that are waiting for their operator
    // return the one value that is left
}
```

Har line abhi nahi pata. Par ye pata hai ki ye tokens ki ek list leta hai aur ek 64-bit number lautata hai.

### Input ke baare me sawaal

- Kya line sirf ek number ho sakti hai? **Haan**, tab jawab wahi number hai.
- Kya koi number `0` ho sakta hai? **Haan.**
- Kya input ka koi number negative ho sakta hai? **Nahi.** Sirf results negative ho sakte hain, `-` ke through.
- Kul kitne tokens hain? **Zyada se zyada 100000.**
- Kya brackets hain? **Nahi.** Prefix ko kabhi unki zaroorat nahi padti.

### Operators ke baare me sawaal

- Kaunse operators? **Sirf `+`, `-` aur `*`.** Division nahi, to na rounding ke niyam, na zero se division.
- Kya `-` ek sign ho sakta hai, jaise `-5` me? **Nahi.** Is machine me har `-` do operands wala operator hai.
- Kya `+ 2 3` aur `+ 3 2` barabar hain? **Haan**, `+` aur `*` ko order se fark nahi padta. `-` ko padta hai: `- 2 3` hai `-1` aur `- 3 2` hai `1`.
- Kya line number se shuru hokar bhi operators rakh sakti hai, jaise `5 + 1 2`? **Nahi.** Operator wali valid prefix line hamesha operator se shuru hoti hai.

### Values ke baare me sawaal

- Value kitni badi ho sakti hai? Absolute value me **`10^18` tak**. `10^6` ke teen numbers ka guna theek `10^18` deta hai.
- Kya ye `int` me aata hai? **Nahi.** `int` `2147483647` par ruk jaata hai, lagbhag `2 · 10^9`.
- Kya ye 64-bit integer me aata hai? **Haan.** `long long` lagbhag `9.2 · 10^18` tak rakhta hai.

> **Note:** "Input ke numbers zyada se zyada `10^6` hain, to `int` theek hai" ek jaal hai. Input `int` me aa jaata hai; unme se do ka guna nahi aata. Hamesha us sabse badi value ke baare me poochho jo tumhara code **nikaalta** hai, sirf us sabse badi value ke baare me nahi jo wo **padhta** hai.

### Prefix ko haath se padhna

Koi bhi code likhne se pehle, chalo pencil se prefix line padhna seekhte hain. Trick ye hai: wo operator dhoondho jiske dono operands pehle se seedhe numbers hain, use solve karo, aur uski jagah result likh do. Tab tak dohraao jab tak ek number na bache.

```text
+ 7 * 2 - 10 6
+ 7 * 2 4          (- 10 6 became 4)
+ 7 8              (* 2 4 became 8)
15                 (+ 7 8 became 15)
```

Jis operator ke theek baad do numbers hon, use hamesha solve kiya ja sakta hai. Har line me **sabse right** wala operator aisa hi operator hai, kyunki uske right me sab numbers hain. Yahi chhoti si baat fast solution ka poora idea hai: agar hum hamesha right end se kaam karein, to agla milne wala operator hamesha taiyaar hota hai.

Prefix line ko dekhne ka ek aur tareeka hai: ek tree ki tarah. Har operator ek node hai aur uske do operands uske children hain, left aur right.

```text
        +
       / \
      7   *
         / \
        2   -
           / \
          10   6
```

Prefix ka order hai "node, phir left subtree, phir right subtree". Tree ko is tarah padhne par phir se `+ 7 * 2 - 10 6` milta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
- 9 4                    ->  9 - 4                  ->  5
```

**Kyun ye example?** Ye operator wala sabse chhota expression hai, aur operator `-` hai, jahan order maayne rakhta hai. `-` ke baad pehla operand `9` hai, left wala. To jawab `5` hai, `-5` nahi.

```text
* + 2 3 4                ->  (2 + 3) * 4            ->  20
```

**Kyun ye example?** `*` ka left operand number nahi balki poora expression `+ 2 3` hai. Ye dikhata hai ki "operator ke baad ka pehla poora expression" lamba ho sakta hai.

```text
+ 7 * 2 - 10 6           ->  7 + (2 * (10 - 6))     ->  15
```

**Kyun ye example?** Yahan **right** operand lamba hai, aur operators teen level gehre nested hain. Isme do digit ka number `10` bhi hai, to ek-ek character padhne se ye toot jaayega.

Kuch observations:

- Left se **padhte waqt** operator ko khatam nahi kar sakte: uske operands baad me aate hain.
- **Right** se padho to cheezein bahut behtar dikhti hain. Aakhri tokens hamesha numbers hote hain. Jab tak hum kisi operator tak pahunchte hain, uske dono operands pehle se poore ho chuke hote hain.
- Right se padha gaya prefix bilkul left se padhe gaye **postfix** jaisa chalta hai, bas ek fark ke saath: top par kaunsa operand hai.

### Brute force

Sabse seedha idea definition ko follow karta hai. Left se padho. Position `i` se shuru hone wale expression ki value paane ke liye:

- agar `tokens[i]` number hai, to wahi value hai, aur expression uske theek baad khatam hota hai;
- agar wo operator hai, to uske theek baad wale expression ki value lo (left operand), phir uske baad wale expression ki value (right operand), aur dono ko jodo.

```python
def value(tokens, i):
    tok = tokens[i]
    if tok not in ("+", "-", "*"):
        return int(tok), i + 1
    a, j = value(tokens, i + 1)
    b, k = value(tokens, j)
    if tok == "+":
        return a + b, k
    if tok == "-":
        return a - b, k
    return a * b, k
```

Ye ek pair lautata hai: value aur wo index jahan wo expression khatam hota hai. Ye sahi hai aur linear hai: har token ek baar dekha jaata hai.

Chalo `* + 2 3 4` par brute force ki calls draw karte hain. Har line ek call hai; indent dikhata hai ki kisne kise bulaya.

```text
value(0)  token *  needs the left operand from index 1
  value(1)  token +  needs the left operand from index 2
    value(2)  token 2  returns (2, 3)
    value(3)  token 3  returns (3, 4)
  value(1)  returns (2 + 3, 4) = (5, 4)
  value(4)  token 4  returns (4, 5)
value(0)  returns (5 * 4, 5) = (20, 5)
```

Har pair ka doosra number caller ko batata hai ki agla operand kahan se shuru hota hai. Aakhri pair kehta hai ki value `20` hai aur expression index 5 par khatam hota hai, yaani line ke end par.

To ise "brute force" kyun kehte hain? Iski gehraai ki wajah se. `- - - - ... 1 1 1 1` jaisi line, jiske aage 50000 operators hon, recursion ko 50000 calls gehra bana deti hai. Python default me 1000 calls par ruk jaata hai. 8 MB stack wala C++ kuch laakh chhote frames jhel leta hai, par zyaadatar judges par Java nahi jhel paata. Hume bina kisi recursion wala tareeka chahiye.

Ek teesra idea jo kuch log try karte hain: prefix line ko brackets wale normal infix me badlo, phir use ek infix calculator ko do. Ye chalta hai, par jahan ek program kaafi hai wahan do ban jaate hain, aur infix calculator ko apne precedence ke niyam aur ek doosra stack chahiye. Prefix isiliye banaya gaya tha ki inme se kuch bhi na chahiye.

### Optimal

Tokens ko **right se left** padho aur values ka ek **stack** rakho.

- Ek **number** stack par push hota hai.
- Ek **operator** do values pop karta hai, khud ko lagata hai, aur result push karta hai.
- End me theek ek value bachti hai. Wahi jawab hai.

Asli sawaal: pop hui kaunsi value left operand hai? `- 9 4` ke baare me socho. Right se hum pehle `4` push karte hain, phir `9`. Ab `9` top par hai. Operator `-` ko `9 - 4` nikaalna hai. To:

- **pehla** pop **left** operand `a` hai;
- **doosra** pop **right** operand `b` hai;
- `a op b` push karo.

Ye postfix ka ulta hai. Postfix me pehla pop right operand hota hai, kyunki right operand sabse baad me likha (aur push) hua tha. Right se padhe prefix me left operand pehle likha gaya tha, isliye wo **sabse baad me** push hota hai, isliye wo top par hai.

```python
def evaluate_prefix(tokens):
    stack = []
    for i in range(len(tokens) - 1, -1, -1):
        tok = tokens[i]
        if tok in ("+", "-", "*"):
            a = stack.pop()
            b = stack.pop()
            if tok == "+":
                val = a + b
            elif tok == "-":
                val = a - b
            else:
                val = a * b
            stack.append(val)
        else:
            stack.append(int(tok))
    return stack[-1]
```

Chalo ise `+ 7 * 2 - 10 6` par haath se chalaate hain. Tokens, index 0 se, hain `+ 7 * 2 - 10 6`. Hum index 6 se neeche index 0 tak chalte hain. Stack neeche se upar likha hai, to top aakhri number hai.

```text
index  token  action                     stack
6      6      push 6                     [6]
5      10     push 10                    [6, 10]
4      -      a = 10, b = 6, push 4      [4]
3      2      push 2                     [4, 2]
2      *      a = 2, b = 4, push 8       [8]
1      7      push 7                     [8, 7]
0      +      a = 7, b = 8, push 15      [15]
```

Ek value bachi: `15`. Match karta hai.

Index 4 wala step dekho. Top par `10` tha aur uske neeche `6`. Pehle pop ne `10` diya, left operand, to result `10 - 6 = 4` hai. Agar hum postfix wala order lete, to `6 - 10 = -4` nikaalte, aur aakhri jawab `7 + 2 * (-4) = -1` hota.

> **Note:** Stack sahi kyun hai? Right se padhte hue jab hume koi operator milta hai, to uske right ka sab kuch pehle hi poori values me badal chuka hota hai. Operator ke theek baad ke do expressions stack ki do **sabse upar** wali poori values hain, aur jo pehle likha gaya tha wo sabse baad me push hua. Stack hume theek yahi deta hai.

Ise ek chhote proof me badal sakte hain. Daava: end se index `i` tak tokens padhne ke baad, stack me un poore expressions ki values hain jo milkar `tokens[i..]` banate hain, order me, aur sabse chhote index se shuru hone wala top par hai. Shuru me (kuch nahi padha) daava sach hai: stack khaali hai. Index `i` par ek number apne aap me poora expression hai, aur use push karne se wo top par aata hai, sabse chhota index, to daava sach rehta hai. Index `i` par ek operator apne baad ke do poore expressions leta hai; daave ke hisaab se wo top ki do values hain, left wala right wale ke upar; unhe `a op b` se badalne par ek poora expression milta hai jo index `i` se shuru hota hai, top par. Jab hum index 0 tak pahunchte hain, poori line ek poora expression hai, to theek ek value bachti hai, aur wahi jawab hai.

Ek galat mod jo dekhne layak hai: "postfix pehle right operand pop karta hai, to yahan bhi wahi karte hain".

```python
b = stack.pop()
a = stack.pop()
stack.append(a - b)
```

`- 9 4` par ye `-5` print karta hai. `+ 2 3` aur `* 2 3` par ye sahi jawab deta hai, kyunki `+` aur `*` ko order se fark nahi padta. Isi wajah se ye bug kuch tests pass karke phir fail hota hai. **Seekh: jab kisi milti-julti samasya ka tareeka dobara use karo, to check karo ki har pop kis side se aata hai; `-` se test karo, sirf `+` se kabhi nahi.**

Doosra galat mod: line ko ek-ek **character** karke chalna. Tab `10` ban jaata hai `1` aur `0`, do numbers, aur poora stack khisak jaata hai. Spaces par split karo aur poore tokens convert karo.

Teesra jaal type hai. `* 1000000 * 1000000 1000000` lo. 64-bit values ke saath jawab `1000000000000000000` hai. 32-bit `int` values ke saath andar wala guna `1000000 * 1000000` pehle hi `10^12` hai, `2147483647` se bahut upar. Java me ye chupchaap ghoom kar `-727379968` ban jaata hai, aur aakhri jawab bekaar. C++ me signed overflow undefined behaviour hai, jo aur bhi bura hai: program kuch bhi print kar sakta hai.

Chalo stack wale tareeke ko ek aisi line par bhi test karte hain jiske saare operators aage hain: `- - - 10 1 2 3`. Ye hai `((10 - 1) - 2) - 3 = 4`.

```text
index  token  action                     stack
6      3      push 3                     [3]
5      2      push 2                     [3, 2]
4      1      push 1                     [3, 2, 1]
3      10     push 10                    [3, 2, 1, 10]
2      -      a = 10, b = 1, push 9      [3, 2, 9]
1      -      a = 9, b = 2, push 7       [3, 7]
0      -      a = 7, b = 3, push 4       [4]
```

Pehla operator aane se pehle stack 4 values tak badh gaya, aur ye theek hai: koi recursion nahi, bas ek lamba array. Mirror line `- 1 - 2 - 3 4` ka matlab `1 - (2 - (3 - 4)) = -2` hai; ise isi tarah chalao aur check karo ki stack me kabhi 2 se zyada values nahi hotin.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum **aakhri** token se pehle tak chalte hain? Haan.
- Kya pehla pop **left** operand hai? Haan: `a = pop()`, phir `b = pop()`, phir `a op b`.
- Kya har value **64-bit** number hai? Haan: C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`. Python integers kabhi overflow nahi hote.
- Kya hum poore tokens padhte hain, characters nahi? Haan: hum har line ko spaces par split karte hain.
- Kya koi recursion hai? Nahi. Nesting ki gehraai se fark nahi padta.

[[code-tabs]]

C me poora input ek saath padha jaata hai aur lines aur tokens me kaata jaata hai, kyunki ek akeli line lagbhag 700 KB lambi ho sakti hai. JavaScript numbers sirf `2^53` tak exact hain, lagbhag `9 · 10^15`, jo `10^18` se kam hai, isliye JavaScript version `BigInt` use karta hai.

Dekho ye hissa kitna chhota hai. Asli kaam direction aur pop order chunne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalta dekhte hain. Har operator ke liye hum dekhte hain ki wo stack ke top se kaunsi do values leta hai aur kaunsi value wapas push karta hai.

[[visual:prefix-score-dry-run]]

### Submit se pehle kaise pata ki code sahi hai?

Teen chhoti lines haath se chalao aur milao: `- 9 4` ko `5` dena chahiye, `- 0 7` ko `-7` (non-negative input se negative jawab), aur `* 1000000 1000000` ko `1000000000000`, apne saare digits ke saath. Agar teeno me se koi galat hai, to bug pop order, numbers padhne ka tareeka, ya type hai, isi order me.

### Time complexity kya hai?

Har token zyada se zyada ek baar push aur ek baar pop hota hai. To `n` tokens wali ek line `O(n)` leti hai, aur poore input ki Time complexity `O(N)` hai, jahan `N ≤ 100000` tokens ki kul ginti hai.

### Space complexity kya hai?

`n` tokens wali line ke liye stack zyada se zyada lagbhag `n / 2 + 1` values rakhta hai, to ye `O(n)` hai. `* 1 * 2 * 3 ... ` jaisi lines me ye chhota rehta hai; jin lines ke saare operators aage hon, unme ye aadhi line tak badhta hai.

### Dilchasp observations

- Right se prefix aur left se postfix ek hi algorithm hain, bas pop order badla hua.
- Recursive brute force prefix ko left se padhta hai, padhne ki natural direction. Stack wala tareeka use ulta padhta hai aur use bilkul recursion nahi chahiye.
- Agar tum prefix line ko ulta karo aur har operator ke operands bhi aapas me badal do, to postfix line milti hai. Isiliye sirf pop order badalta hai.

### Aam galtiyan

- Pehle pop ko right operand maanna: `- 9 4` deta hai `-5`.
- Ek-ek character padhna: `10` do numbers ban jaata hai.
- `int` values: `* 1000000 1000000` overflow hokar ghoom jaata hai.
- JavaScript me saade numbers: `2^53` se aage ki values apne aakhri digits kho deti hain.
- Aise pattern se split karna jo khaali tokens rakhta hai, phir unke liye `0` push karna.

### Hamare tests kaunse edge cases check karte hain

Sirf ek number wali line, operand ke roop me `0`, theek `10^18` aur `-10^18` wale results, `-` ki lambi chains dono tarah likhi (`- - - 10 1 2 3` aur `- 1 - 2 - 3 4`), aisi lines jinke saare operators aage hain (recursive solution ke liye gehri nesting), aur ek saath 10000 lines.

### Interview follow-ups

- "Crash hone ki jagah tooti line report karo." Har pop se pehle aur end me stack ka size check karo, jaise lesson ke postfix checker me.
- "Division jodo." Pehle rounding ka niyam tay karo (zero ki taraf ya floor), aur divide karne se pehle divisor ko zero ke liye check karo.
- "Prefix line ko brackets wale infix me badlo." Numbers ki jagah strings push karo: operator `a` aur `b` pop karke `(a op b)` push karta hai.
- "Aisi kai lines evaluate karo jo hisse share karti hain." Har sub-expression ki value milte hi store karo; ye aage ke chapters ke expression-tree aur memo ideas me badal jaata hai.
- "Line ko bina recursion ke left se padho." Un operators ka stack rakho jo abhi operands ka intezaar kar rahe hain, aur har ek ke kitne operands mil chuke uski ginti; jab kisi operator ko doosra operand milta hai, use reduce karke value upar bhejo. Ye chalta hai, par right-se-left wala stack zyada aasaan hai.

**Reflection ek naye idea ko purane se jodta hai: prefix aaine me dikhta postfix hai. Stack aur push-pop ka niyam wahi rehta hai; sirf padhne ki direction aur do pops ka order palat jaata hai.**
