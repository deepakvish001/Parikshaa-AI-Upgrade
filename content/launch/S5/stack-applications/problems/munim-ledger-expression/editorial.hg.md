## Samasya

**`+ - *`, brackets aur unary minus wali arithmetic ki har line ke liye uski value modulo `10^9 + 7` print karo. Ise ek function `evaluate(s)` se likho jo stacks use kare, recursion nahi.**

```text
Input          Output
3              14
2+3*4          3
10-4-3         999999999
2*-(3+1)
```

`2+3*4` ka jawab `2 + 12 = 14` hai, kyunki `*` pehle hota hai. `10-4-3` left se right chalta hai: `6 - 3 = 3`. `2*-(3+1)` ka matlab `2 * (-4) = -8` hai, aur `-8` modulo `10^9 + 7` hota hai `999999999`.

## Samasya samjho

Turant code par mat koodo. Expression wali samasyayein aasaan lagti hain, kyunki class 5 se hum sab `2+3*4` nikaal rahe hain. Bugs chhote niyamon me chhupe hote hain, isliye pehle unki list banate hain.

> **Note:** Interview me kisi bhi expression samasya ka pehla sawaal hai "kaun se operators, kaunsi precedence, aur kya unary minus hai?" Iska jawab poora design badal deta hai, isliye ek bhi line likhne se pehle poochho.

Chalo statement ko uske **key hisson** me todte hain:

- Har line ek **expression** hai. Lines ek doosre se alag hain.
- Teen binary operators hain: `+`, `-`, `*`. **`*` zyada kas ke judta hai**, `+` aur `-` se pehle.
- Ek hi level ke operators **left se right** hote hain: `10-4-3` matlab `(10-4)-3`.
- Ek `-` **unary** bhi ho sakta hai: tab wo apne turant baad wale ek number ya bracket ka hota hai.
- Brackets **bahut gehre** nested ho sakte hain, isliye recursion surakshit nahi hai.
- Jawab **modulo `10^9 + 7`** print hota hai, hamesha `0` se `1000000006` tak ke number ke roop me.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long evaluate(const string& s) {
    // nums: a stack of values; ops: a stack of '(' and operators
    // walk s once, left to right
    // at the end, finish every waiting operator; the one value left is the answer
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek string padhta hai, do stacks rakhta hai, aur ek number lautata hai.

### Input ke baare me sawaal

- Kya ek line sirf ek number ho sakti hai? **Haan**, jaise `0` ya `7`.
- Kya number ke aage zero ho sakta hai, jaise `007`? **Nahi.**
- Ek number kitna lamba hai? **Zyada se zyada 9 digits**, to wo `10^9 + 7` se chhota hai.
- Saari lines milakar kitni lambi? **200000 characters.**
- Kya spaces hain? **Nahi.**

### Operators ke baare me sawaal

- Kya division hai? **Nahi.** To modulo arithmetic kaafi hai; hume kabhi inverse nahi chahiye.
- Kya unary `+` hai? **Nahi.**
- Kya unary minus dohra sakta hai, jaise `--7`? **Haan**, aur `--7` ka jawab `7` hai.
- Kya unary minus `*` ke baad aa sakta hai? **Haan**: `2*-3` ka jawab `-6` hai.
- Brackets kitne gehre ja sakte hain? **Das hazaaron levels.** Recursive parser har level ke liye ek frame banayega, aur 8 MB ka C++ stack ya default Java stack overflow ho sakta hai.

> **Note:** Lambi line ki value bahut hi badi hoti hai, aur negative bhi ho sakti hai. Isiliye jawab modulo `10^9 + 7` maanga gaya hai. Stack ki har value ko `0..10^9 + 6` me rakho, har step ke baad `% MOD` lo, aur dhyan rakho ki subtraction ka result kabhi negative na chhoote.

### Negative value ke liye "modulo" ka matlab kya hai?

`2*-(3+1)` ki asli value `-8` hai. Hum `0..1000000006` wala wo number `r` print karte hain jiske liye `r ≡ -8`, yaani `r = -8 + 1000000007 = 999999999`. Aam taur par, value me `10^9 + 7` jodte raho jab tak wo negative na rahe, phir wahi jawab hai. Yaad rakhne layak kuch chhote cases:

```text
true value        printed
0                 0
-1                1000000006
1000000007        0
-8                999999999
```

Kyunki `+`, `-` aur `*` teeno remainders ka saath dete hain, hum sirf aakhir me nahi, balki **har** step ke baad `% MOD` le sakte hain. Aakhri remainder wahi rehta hai, aur stack ke numbers chhote rehte hain. Samasya hal ho hi isi wajah se paati hai: 200000 characters ki line ki asli value me das hazaaron digits ho sakte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2+3*4        ->  2 + (3 * 4)       ->  14
```

**Kyun ye example?** Precedence ki wajah yahi hai. Agar hum bas left se right chalte to `(2+3)*4 = 20` milta. To jab `+` dikhe, use turant khatam nahi kar sakte: hume rukna hoga aur dekhna hoga ki aage `*` aata hai ya nahi.

```text
10-4-3       ->  (10 - 4) - 3      ->  3
```

**Kyun ye example?** Ye ek hi level ke operators ki disha dikhata hai. Right se left chalne par `10-(4-3) = 9` aata. To jab doosra `-` aaye, pehle wala `-` pehle khatam hona chahiye.

```text
2*-(3+1)     ->  2 * (-(3 + 1))    ->  -8  ->  999999999
```

**Kyun ye example?** Isme `*` ke turant baad, ek bracket ke aage, unary minus hai. Minus poore bracket `(3+1)` par lagna chahiye, aur phir `*` us negative value ko use karta hai. Ye negative jawab ka modulo bhi dikhata hai.

Haath se chalane ke liye hum pehla sample, teeno lines, lenge: isme precedence, left-to-right order, ek bracket aur ek unary minus sab hai.

Kuch observations:

- Operator ko padhte hi hamesha nahi chala sakte. `2+3*4` me `+` ko tab tak **rukna** padta hai jab tak uska right side pata na chale. Jo cheezein rukti hain aur ulte kram me khatam hoti hain, wahi to stack rakhta hai.
- Jab operator aakhir me chalta hai, wo hamari nikaali hui **aakhri values** use karta hai. Values bhi ek stack par rehti hain.
- Bracket ek deewar hai. Jab tak `)` na aaye, uske andar ki koi cheez bahar ke operator ko nahi chhoo sakti.
- Ek `-` unary hai ya binary, ye is par nirbhar hai ki **uske theek pehle kya aaya**. Ek flag, "kya ab hume number ki ummeed hai?", dono ko alag karta hai.

### Brute force

Sabse seedha idea hai grammar ko recursion se follow karna. Ek expression `+` aur `-` se jude terms hai. Ek term `*` se jude factors hai. Ek factor ek number, ek bracket, ya `-` ke baad ek factor hai.

```python
def factor():
    if s[pos] == "-":
        skip it; return -factor()
    if s[pos] == "(":
        skip it; v = expr(); skip ")"; return v
    return read_number()
```

Ye sahi hai, aur hamara brute solution isi tarah likha hai. Par har bracket level aur har unary minus naye frames banata hai: `factor` `expr` ko bulata hai, jo `term` ko bulata hai, jo phir `factor` ko bulata hai. `-(1+(2*-(3-(4...))))` jaisi 60000 levels wali line ko lagbhag 180000 frames chahiye. Ye C++ ya Java ki surakshit gehrai se bahut aage hai, aur Python apni recursion limit par ruk jaata hai. To recursion bahar.

Doosra idea jo bahut log try karte hain: **sabse andar ka bracket dhoondho, use nikaalo, value wapas string me likho, dohrao**.

```python
while there is a ')':
    close = index of the first ')'
    open  = index of the last '(' before it
    value = flat_value(s[open+1 : close])     # no brackets inside
    s = s[:open] + str(value) + s[close+1:]   # rebuild the whole string
return flat_value(s)
```

Ye bhi sahi hai, aur isme recursion nahi chahiye. Par har round `)` dhoondhne ke liye string scan karta hai aur nayi string banata hai. `p` bracket pairs aur `n` lambai ki string ke saath ye `O(p · n)` hai. Hamare anti tests me 200000 characters ki string me lagbhag 40000 pairs hain, to ye lagbhag `8 · 10^9` character steps hain: bahut zyada dheema.

Hamare sabse bade tests par dono dheeme ideas stack wale tareeke se aise milte hain:

| method | extra cost | biggest test |
|---|---|---|
| recursive descent | har level ka ek frame | 60000 levels par crash |
| innermost bracket rewrite | har bracket pair par `O(n)` | lagbhag `8 · 10^9` steps |
| two stacks | har character par `O(1)` | lagbhag `4 · 10^5` steps |

Dono se seekh: hume **ek pass** chahiye, left se right, jisme har character par constant kaam ho. Jo cheez "rukti" hai use kisi sasti jagah rakhna hai. Wo jagah stack hai.

### Optimal

Hum **do stacks** rakhte hain:

- `nums`: values, har ek pehle se `0..MOD-1` me laayi hui.
- `ops`: wo operators jo apne right side ka intezaar kar rahe hain, aur `(` ke nishaan.

Hum ek flag bhi rakhte hain, `expect_operand`. Ye shuru me, `(` ke baad, aur kisi bhi operator ke baad `true` hai. Number ya `)` ke turant baad ye `false` hai.

**Precedence table.** Har operator ko ek level dete hain:

| operator | level | meaning |
|---|---|---|
| `u` | 3 | unary minus |
| `*` | 2 | guna |
| `+`, `-` | 1 | jodna, ghatana |

**Reduce** ka matlab: `ops` se ek operator pop karo. Agar wo `u` hai, to ek value `right` pop karo aur `-right mod MOD` push karo. Warna pehle `right`, phir `left` pop karo (isi kram me!), aur `left op right mod MOD` push karo.

Ab string par ek baar chalo:

- **Digit:** poora number padho, use `nums` par push karo. `expect_operand = false` karo.
- **`(`:** use `ops` par push karo. (`expect_operand` `true` hi rehta hai.)
- **`)`:** tab tak reduce karo jab tak `ops` ka top `(` na ho. `(` pop karo. `expect_operand = false` karo, kyunki khatam hua bracket ek value hai.
- **`-` jab `expect_operand` true ho:** ye unary minus hai. `ops` par `u` push karo. Kuch pop mat karo.
- **Koi aur operator `c`:** pehle tab tak reduce karo jab tak `ops` ka top ek operator ho (`(` nahi) jiska level `c` ke level se **bada ya barabar** ho. Phir `c` push karo. `expect_operand = true` karo.
- **String ka ant:** tab tak reduce karo jab tak `ops` khaali na ho. `nums` par bachi ek value jawab hai.

Flag ko sabse aasaani se ek table me dekha ja sakta hai, ki har state me har character kya karta hai:

| character | when `expect_operand` is true | when it is false |
|---|---|---|
| digit | number push karo, flag false ho jaata hai | valid line me nahi ho sakta |
| `(` | `(` push karo, flag true rehta hai | nahi ho sakta |
| `-` | unary: `u` push karo, flag true rehta hai | binary: reduce, `-` push, flag true ho jaata hai |
| `+`, `*` | nahi ho sakta | reduce, push, flag true ho jaata hai |
| `)` | nahi ho sakta | `(` tak reduce, use pop, flag false rehta hai |

"Nahi ho sakta" wale khaane hi syntax errors hain. Hamara validator unhe reject karta hai, isliye evaluator kabhi unse nahi milta. Interview me ye zor se bolna achha hai: "input valid hone ki guarantee hai, isliye main ye khaane check nahi karta, par yahan karta".

Unary minus push hote waqt kuch pop kyun nahi karta? Kyunki wo ek **prefix** operator hai: uska operand abhi padha bhi nahi gaya. Uske pehle ki har cheez ek aise right side ka intezaar kar rahi hai jo abhi shuru nahi hua. Baad me, jab koi binary operator ya `)` ya ant aata hai, `u` ka level 3 sabse upar hai, to wahi sabse pehle reduce hota hai. Isi se `-2+3` chalta hai: `+` par, top wala `u` reduce hokar `-2` deta hai, aur tabhi `+` push hota hai.

Number padhte waqt bhi `% MOD` kyun lete hain? Yahan number me zyada se zyada 9 digits hain, to wo pehle se `10^9 + 7` se chhota hai aur `% MOD` kuch nahi badalta. Ye isliye hai ki agar koi baad me lambe numbers allow kare to code sahi rahe; iski koi keemat nahi.

"Bada ya barabar" kyun, sirf "bada" kyun nahi? "Bada" `*` ko `+` se pehle karwata hai. "Barabar" `10-4-3` ko left se right chalwata hai: jab doosra `-` aata hai, pehla `-` (same level) pehle reduce hota hai, aur `6` deta hai.

`)` ko `(` par kyun rukna chahiye? Kyunki `(` ke upar ki har cheez bracket ki hai. Uske neeche ke operators bracket khatam hone ka intezaar kar rahe hain, aur poora bracket **unka** right side banta hai.

**Loop me checks ka kram kyun maayne rakhta hai.** Unary minus ka test, "`-` jab `expect_operand` true ho", general operator branch se **pehle** aana chahiye. Agar general branch pehle chale, to unary `-` apne neeche ke operators ko reduce karne lagega, jo galat hai: `2*-3` me wo `nums` par sirf ek value ke saath `*` ko reduce karega, aur program khaali stack par crash hoga. Isi tarah, digit branch poora number ek andar wale loop me padhti hai aur phir aam `i += 1` chhod deti hai, taaki `25` jaisa number ek baar 25 ki tarah push ho, 2 aur 5 ki tarah nahi. Expression code aisi hi chhoti cheezon par toot-ta hai, isliye apna loop ek baar sirf inke liye padho.

Python me core ye hai:

```python
def reduce_top(nums, ops):
    op = ops.pop()
    right = nums.pop()
    if op == "u":
        val = (-right) % MOD
    else:
        left = nums.pop()
        if op == "+":
            val = (left + right) % MOD
        elif op == "-":
            val = (left - right) % MOD
        else:
            val = left * right % MOD
    nums.append(val)
```

Chalo pehle sample par ise haath se chalate hain. Stacks neeche se upar, left se right bane hain.

Line 1, `2+3*4`:

```text
read 2      nums [2]            ops []
read +      nothing to reduce   ops [+]
read 3      nums [2, 3]         ops [+]
read *      top + has level 1 < 2: no reduce, push *      ops [+, *]
read 4      nums [2, 3, 4]      ops [+, *]
end         reduce *: 3 * 4 = 12      nums [2, 12]   ops [+]
            reduce +: 2 + 12 = 14     nums [14]      ops []
answer 14
```

Line 2, `10-4-3`:

```text
read 10     nums [10]           ops []
read -      expect_operand is false, so binary; push -      ops [-]
read 4      nums [10, 4]        ops [-]
read -      top - has level 1 >= 1: reduce 10 - 4 = 6   nums [6]   then push -   ops [-]
read 3      nums [6, 3]         ops [-]
end         reduce -: 6 - 3 = 3       nums [3]       ops []
answer 3
```

Line 3, `2*-(3+1)`:

```text
read 2      nums [2]            ops []
read *      push *              ops [*]               expect_operand = true
read -      expect_operand is true: unary, push u      ops [*, u]
read (      push (              ops [*, u, (]
read 3      nums [2, 3]
read +      top is '(': stop, push +                   ops [*, u, (, +]
read 1      nums [2, 3, 1]
read )      reduce +: 3 + 1 = 4   nums [2, 4]   pop (   ops [*, u]
end         reduce u: -4 -> 1000000003                 nums [2, 1000000003]
            reduce *: 2 * 1000000003 mod MOD = 999999999   nums [999999999]
answer 999999999
```

Saat reduce aur teen jawab, expected output jaise hi.

Chalo doosre sample ki pehli line, `-(5-8)*-2+100`, bhi chalate hain, kyunki isme do unary minus alag-alag jagah hain:

```text
read -      expect_operand is true: unary, push u      ops [u]
read (      push (                                     ops [u, (]
read 5      nums [5]
read -      expect_operand is false: binary; top is '(': push -    ops [u, (, -]
read 8      nums [5, 8]
read )      reduce -: 5 - 8 = -3 -> 1000000004   nums [1000000004]   pop (   ops [u]
read *      top u has level 3 >= 2: reduce u: -1000000004 -> 3    nums [3]   push *   ops [*]
read -      expect_operand is true: unary, push u      ops [*, u]
read 2      nums [3, 2]
read +      reduce u: 2 -> 1000000005     nums [3, 1000000005]
            reduce *: 3 * 1000000005 mod MOD = 1000000001    nums [1000000001]
            push +                                     ops [+]
read 100    nums [1000000001, 100]
end         reduce +: 1000000001 + 100 mod MOD = 94   nums [94]
answer 94
```

Ise saade numbers me padho: `-(5-8) = 3`, phir `3 * -2 = -6`, phir `-6 + 100 = 94`. Us pal ko dekho jab `*` aata hai: pehla `u` abhi bhi top par hai, to wo `*` push hone se **pehle** reduce hota hai. Yahi niyam "unary sabse kas ke judta hai" apna kaam kar raha hai. `+` ko bhi dekho: wo doosre `u` aur `*` dono ko bahar dhakelta hai, kyunki dono ka level bada hai, aur tabhi `100` ka intezaar karta hai.

> **Note:** Do pops ka kram maayne rakhta hai. Pehla pop **right** operand hai, doosra **left**. `10-4` ke liye stack `[10, 4]` hai, to `right = 4`, `left = 10`, aur `left - right = 6`. Inhe badal do to har subtraction ka sign ulta ho jaata hai.

**Kya `*` ke saamne unary ka level maayne rakhta hai?** Ganit me `-2*3` ko `(-2)*3` ya `-(2*3)` padh sakte hain. Dono `-6` hain, aur ye modulo `10^9 + 7` me bhi sach rehta hai, kyunki `(-a) * b ≡ -(a * b)`. To `u` ka level 3 `*` ke liye nahi hai. Ye `+` aur `-` ke liye hai: `-2+3` ko `(-2)+3 = 1` hona chahiye, `-(2+3) = -5` nahi. 1 se upar koi bhi level chalega; 3 tasveer ko saral rakhta hai ("unary sabse kas ke").

**Ye sahi kyun hai?** Do `(` nishaanon ke beech `ops` stack ke baare me socho. Har baar jab hum binary operator push karte hain, usse theek pehle humne uske upar ke same ya bade level wale saare operators hata diye. To do `(` nishaanon ke beech binary levels neeche se upar strictly badhte hain (unke upar `u` entries apne operand ka intezaar karti hain). Ek operator stack par theek tab tak rehta hai jab tak uska right side badh sakta hai: ek `+` tab tak rukta hai jab tak `*` uske right term ko badhaate rahein, ek `*` sirf tab tak rukta hai jab tak level 2 ya kam wala agla operator na aaye. Jab reduce hota hai, uski do values theek uske khatam hue left aur right sides hoti hain. Ye wahi kram hai jo ek dhyaan se kaam karne wala insaan kaagaz par use karta hai.

**Ye `O(n)` kyun hai?** Har character ek baar padha jaata hai. Har operator ek baar push aur ek baar reduce hota hai. Har number ek baar push aur zyada se zyada ek baar pop hota hai. To kul kaam line ki lambai ke anupaat me hai, 60000 nested brackets ke saath bhi: stacks bas lambe hote hain, aur wo heap par rehte hain, call stack par nahi.

#### Ek galat mod: "unary minus ko `0-` bana do"

Ek mashhoor shortcut hai har unary `-` ko `0-` likhna aur phir sirf binary operators wala aam evaluator use karna. `-5` (`0-5`) aur `-2+3` (`0-2+3 = 1`) ke liye ye theek lagta hai. Ab `2*-3` try karo:

```text
2*-3   ->   2*0-3   ->   (2*0) - 3   ->   -3      (correct: -6)
5--3   ->   5-0-3   ->   (5-0) - 3   ->   2       (correct: 8)
```

Joda gaya `0-` binary minus ka neecha level rakhta hai, to `*` `-3` ki jagah `0` pakad leta hai. **Seekh: unary minus ek alag operator hai jiska apna, ooncha level hai. Stack par use apna symbol (`u`) do.**

#### Ek galat mod: "sirf strictly bade levels pop karo"

`>=` ki jagah `>` ke saath, `10-4-3` ka doosra `-` pehle wale ko reduce nahi karta. Dono rukte hain, aur ant me top se reduce hote hain: pehle `4-3 = 1`, phir `10-1 = 9`. **Seekh: same level ka matlab left se right, to barabar wala aaye tab purana operator khatam hona chahiye.**

#### Ek galat mod: negative remainders

Python me `(3 - 5) % MOD` `1000000005` hai. C++, Java, C aur JavaScript me ye `-2` hai, kyunki `%` left side ka sign rakhta hai. Stack par ek negative value phir aage ke steps me phailti hai, aur print hua jawab negative ho sakta hai. Ilaaj hai `((left - right) % MOD + MOD) % MOD`, aur unary minus ke liye `(MOD - right) % MOD`.

#### Ek galat mod: `int` products

`10^9 + 7` se chhoti do values ka guna lagbhag `10^18` tak jaata hai. Ye 32-bit `int` me nahi aata. C++ aur C me `long long` aur Java me `long` lo. JavaScript me `Number` sirf `2^53 ≈ 9 · 10^15` tak exact hai, isliye reference `BigInt` se guna karta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya unary ka test "`-` jab `expect_operand` true ho" hai? Haan. Aur `expect_operand` number ke baad **aur `)` ke baad** `false` hota hai.
- Kya push hote waqt unary `u` kuch pop nahi karta? Haan, wo prefix operator hai.
- Kya reduce loop ki shart "top `(` nahi hai aur top ka level `>=` naye operator ka level" hai? Haan.
- Kya `right` `left` se pehle pop hota hai? Haan.
- Kya har value `0..MOD-1` me rakhi gayi hai, koi negative remainder bacha nahi? Haan.
- Kya kahin bhi recursion nahi hai? Haan: do stacks aur ek loop. Java aur C versions to lesson ki tarah saade arrays ko `top` index ke saath stack ki tarah use karte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: precedence table, flag, aur `>=`.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Har frame ek reduce hai, ya ek line ka ant, to tum dekh sakte ho ki operators sahi kram me `ops` stack se nikalte hain.

[[visual:munim-ledger-dry-run]]

### Time complexity kya hai?

Har character ek baar padha jaata hai, har operator ek baar push aur pop hota hai, aur har value zyada se zyada ek baar push aur pop hoti hai. To Time complexity `n` lambai ki line ke liye `O(n)` hai, aur saari lines milakar `O(N)`, jahan `N ≤ 200000`.

### Space complexity kya hai?

Dono stacks me har character ke liye zyada se zyada ek entry hoti hai, to `O(n)` extra memory. `-(1+(2*-(3...)))` jaisi gehri line ke liye `ops` das hazaaron entries tak badhta hai, jo heap par theek hai.

### Dilchasp observations

- Flag `expect_operand` ek chhoti si **state machine** hai: do states, "number aana chahiye" aur "operator ya `)` aana chahiye". Is samasya ka validator input check karne ke liye yahi do states use karta hai.
- Prime ke modulo me unary minus aur `*` ka kram nahi badalta: `(-a)*b ≡ -(a*b)`. To sirf `+` aur `-` ke saamne uska level maayne rakhta hai.
- Innermost-bracket tareeka aur do-stack tareeka same reductions same kram me karte hain. Stack bas yaad rakhta hai ki sab kahan hai, isliye kuch dobara scan nahi hota.
- Ye shunting-yard ka idea hai: operators stack par tab tak rukte hain jab tak koi kam ya barabar level wala unhe bahar na dhakele.

### Aam galtiyan

- Har `-` ko binary maanna: `2*-3` crash hota hai ya khaali stack se pop karta hai.
- Unary `-` ko `0-` likhna: `*` ke baad aur doosre `-` ke baad galat.
- `>=` ki jagah `>`: `10-4-3` `9` ban jaata hai.
- `right` se pehle `left` pop karna: har subtraction ka sign ulta.
- `)` ke baad `expect_operand = false` bhoolna: `(1)-2` me `-` tab unary maana jaata hai.
- C++, Java, C ya JavaScript me negative remainder chhod dena.
- Do values ke guna ke liye `int` use karna.
- 60000 nested brackets par recursive parser: stack overflow.

### Hamare tests kaun se edge cases check karte hain

Akele numbers (`0`, `7`, `999999999`), jawab `0` aur `1000000006`, `10-4-3` jaisi chains, unary minus shuru me, `(` ke baad, `*` ke baad, `-` ke baad aur `--7` jaisi chains me, 9-digit products, 60000 gehre nested brackets, agal-bagal 40000 bracket pairs (ye do innermost-bracket tareeke ko bahut dheema bana dete hain), aur ek saath 10000 chhoti lines.

### Ek gehri line, stacks ki nazar se

Hamare sabse gehre test ka aakaar `-(1+(2*-(3-(4))))` lo, aur padhte waqt sirf `ops` stack dekho:

```text
after -(        [u, (]
after 1+(       [u, (, +, (]
after 2*-(      [u, (, +, (, *, u, (]
after 3-(       [u, (, +, (, *, u, (, -, (]
after 4)        [u, (, +, (, *, u, (, -]        -> the bracket (4) is just the value 4
after )         [u, (, +, (, *, u]             -> reduce -: 3 - 4, then pop (
...
```

Har naya level do ya teen entries jodta hai, aur pehla `)` aane tak kuch reduce nahi hota. 60000 levels ke saath stack apne sabse ooncha hone par lagbhag 150000 entries rakhta hai. Ye heap ki kuch megabytes memory hai, chinta ki koi baat nahi. Recursive parser ko utne hi **call frames** chahiye honge, aur har call frame ek stack entry se kaafi bada hota hai aur chhote call stack me baithta hai. Ye lesson ka "recursion → explicit stack" idea hai: rukne wala kaam wahi hai, bas use rakhne ki jagah badalti hai.

### Evaluator se postfix tak

Agar compute karne ki jagah hum har operator ko reduce hone ke pal **print** karein, aur har number ko padhte hi print karein, to line ka postfix roop milta hai. `2+3*4` ke liye prints `2 3 4 * +` hain, `10-4-3` ke liye `10 4 - 3 -`. To do-stack evaluator asal me do steps jude hue hain: "infix se postfix" (`ops` stack) aur "postfix evaluate karo" (`nums` stack), jo lesson ka pehla evaluator hai. Ye dekhne se pops ka kram kam jaadu lagta hai: postfix evaluator bhi isi wajah se right operand pehle pop karta hai.

### Tests kaise bane

Har test line ek chhota program banata hai jo `expect_operand` wali hi do states par chalta hai: jab number aana chahiye, wo ek number, `(` ya unary `-` likhta hai; jab operator aana chahiye, wo `+`, `-`, `*` ya `)` likhta hai. Alag modes lambi flat chains banate hain (`>` wali galti pakadne ke liye), `*` aur `-` ke baad bahut se unary signs (`0-` wala rewrite pakadne ke liye), bahut se `*` ke saath 9-digit numbers (`int` products aur negative remainders pakadne ke liye), 60000 levels gehri ek bracket chain, aur agal-bagal 40000 chhote bracket pairs. Aakhri do par innermost-bracket rewrite ka time khatam ho jaata hai, jabki do-stack tareeka kuch laakh steps par rehta hai.

### Khud jaancho

Code tabs dobara dekhne se pehle, inhe do stacks se nikaalo. Har character ke baad stacks likho.

```text
7-2*3-1        ->  0
-(-(4))        ->  4
3*(2-5)*-1     ->  9
```

Pehle me, `*` pehle `-` ke upar rukta hai, aur doosra `-` dono ko bahar dhakelta hai. Doosre me, do `u` entries do `(` ke neeche rukti hain, aur har `)` apni value neeche saunpta hai. Teesre me, aakhir ka `-1` stack par `1000000006` banta hai, aur aakhri guna `-9 · -1 = 9` hai.

### Interview follow-ups

- "Division jodo." Integer division me negative values aur rounding ke niyam ka dhyaan chahiye; modulo arithmetic me modular inverse chahiye hoga. Poochho unhe kaunsa chahiye.
- "`^` (power) jodo, jo right se left chalta hai." Use level 4 do aur `^` push karte waqt sirf **strictly** bade levels pop karo: `2^3^2 = 2^9`.
- "Evaluate karne ki jagah postfix me badlo." Wahi walk karo, par jahan reduce karte wahan operator print karo. Numbers padhte hi print hote hain.
- "Tokens ke beech spaces allow karo." `if` chain se pehle space chhod do; aur kuch nahi badalta, kyunki flag tokens ko track karta hai, characters ko nahi.
- "Kai lines same variables share karti hain, jaise `x*3-y`." Naam se value ka ek map rakho; naam ko number ki tarah padho aur `nums` par push karo.
- "Do stacks ke bina evaluate karo." Sirf `+ - *` ke liye signed terms ka ek stack chal sakta hai: `+v` ya `-v` push karo, aur `*` ke liye top ko guna karo. Tab brackets ke liye aise stacks ka stack chahiye, isliye do-stack roop sahi likhna zyada aasaan hai.
- "Pehla syntax error batao." `expect_operand` state use karo: jo character state me fit na ho, wahi error hai.

**Reflection ek naye idea ko purane se jodta hai: lesson ka bracket-matching stack aur yahan ka operator stack ek hi auzaar hain. Ek `(` apne `)` ka intezaar karta hai, aur ek operator apne right side ka; dono ulte kram me khatam hote hain, isliye dono stack par rehte hain.**
