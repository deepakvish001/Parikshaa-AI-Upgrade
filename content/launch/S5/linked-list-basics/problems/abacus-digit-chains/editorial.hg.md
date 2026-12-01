## Samasya

**Do numbers digits ki linked lists me rakhe hain, units digit pehle. Unke jod ke digits wali ek nayi list banao, wo bhi units digit pehle, aur use print karo. Ek number me `10^5` tak digits ho sakte hain.**

```text
Input              Output
1                  3 0 0 0 0 1
5 3
6 7 4 9 9
7 2 5
```

Lists numbers 99476 aur 527 hain. Unka jod 100003 hai, jo list `3 0 0 0 0 1` hai: dono me se kisi bhi number se ek digit lambi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me pehla sawaal hai "units digit kis sire par hai?" Yahan wo **head** hai. Yahi ek baat poora tarika tay karti hai: hum aage chalte hue jod sakte hain, bilkul kaagaz par daayein se jodne ki tarah.

Chalo statement ko uske **key hisson** me todte hain:

- Har number **digits ki ek list** hai, aur head **units** digit hai.
- Hum kaagaz ki tarah jodte hain: column-dar-column, ek column se agle me **carry** ke saath.
- Dono lists ki **lambai alag** ho sakti hai. Gaayab digit `0` gina jaata hai.
- Aakhri column **carry bahar** de sakta hai, jo jod me ek aur digit jodta hai.
- Jawab ek **nayi list** hai, units digit se aage banayi hui.
- `10^5` tak digits: `int`, `long long` ya `long` ke liye bahut zyada.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int addLists(int a, int b) {
    // walk a and b together; each step is one column
    // append each sum digit to a new list; remember the carry
    // return the head of the new list
}
```

Har line abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do heads) aur bahar kya aata hai (ek naya head). Inputs ke digits sirf padhe jaate hain, kabhi badle nahi jaate.

### Input ke baare me sawaal

- Kya number `0` ho sakta hai? **Haan.** Wo ek digit wali list `0` hai.
- Kya lambaiyan alag ho sakti hain? **Haan**, bahut zyada: ek number me `10^5` digits aur doosre me ek digit ho sakta hai.
- Kya pehla number chhota wala ho sakta hai? **Haan.** Code ko ye maan kar nahi chalna chahiye ki kaun lamba hai.
- Kya leading zeros hain? **Nahi**, sirf number `0` ko chhod kar.
- Kitna bada? **`10^4` jod tak, poore input me zyada se zyada `2 · 10^5` digits.**

### Output ke baare me sawaal

- Kis kram me print karna hai? **List ke kram me**: units digit pehle, input jaisa hi.
- Jod me kitne digits hain? Lambe number ki lambai, **ya ek zyada** agar aakhri column carry de.
- Kya jod me leading zero ho sakta hai? **Nahi.** Bina leading zero wale do numbers ke jod me kabhi nahi aata.

> **Note:** Output ka kram list ka kram hai, wo kram nahi jisme tum number padhte ho. Agar tum `100003` print karo, to jawab galat hai; expected line `3 0 0 0 0 1` hai.

### Kya store karein

Hume teen lists chahiye: do numbers aur jod. Ek **array pool** sabko rakh sakta hai: node `k` me digit `val[k]` aur link `nxt[k]` hai, aur `-1` ka matlab "koi node nahi". Jod ke liye hum ek **dummy head** aur ek **tail** use karte hain, taaki har naya digit `O(1)` me jude. Asli nodes ke saath har digit `d` aur `next` wala ek chhota `Node` hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har list units digit pehle likhi hai.

```text
1 2 3  +  4        ->  5 2 3
```

**Kyun ye example?** Lists ki lambai alag hai, aur koi carry nahi. Pehle column ke baad doosri list khatam ho jaati hai, aur pehli list ke digits bas chalte rehte hain: `2` aur `3`.

```text
9 9  +  1          ->  0 0 1
```

**Kyun ye example?** Carry pehle column me shuru hota hai, lambe number ke **baaki** hisse se guzarta hai (`9 + 1 = 10`), aur end me ek naye digit ki tarah bahar aata hai. Jo code lambi list ke baaki hisse ko jaisa hai waisa copy karta hai wo `0 9 1` print karta hai.

```text
5  +  5            ->  0 1
```

**Kyun ye example?** Dono lists saath khatam hoti hain, par carry abhi bhi `1` hai. Jo code dono lists khatam hone par ruk jaata hai wo sirf `0` print karta hai.

Haath se chalane ke liye hum pehla sample lenge. Usme pehle column me carry hai, ek carry jo chaar aur columns se guzarta hai, ek chhoti doosri list, aur ek aakhri carry.

Kuch observations:

- Heads units digits hain, to aage ki walk columns ko theek usi kram me dekhti hai jo school ke jod ko chahiye.
- Har column ko sirf teen cheezein chahiye: `a` ka digit (ya `0`), `b` ka digit (ya `0`) aur carry. Carry hamesha `0` ya `1` hai, kyunki `9 + 9 + 1 = 19`.
- Naya digit `s % 10` hai aur naya carry `s / 10`.
- Jawab usi kram me banta hai jisme hum chalte hain, to hum har baar **end** me jodte hain, jiske liye tail pointer chahiye.

### Brute force

Sabse seedha idea hai dono lists ko numbers me badlo, jodo, aur jod ko wapas list me badlo. `long long` ke saath ye turant toot-ta hai: 20 digits pehle hi `9.2 · 10^18` paar kar jaate hain. Python me integers jitne chaho utne bade ho sakte hain, to ye lalchaata hai:

```python
a = int("".join(reversed(digits_a)))
b = int("".join(reversed(digits_b)))
print(" ".join(reversed(str(a + b))))
```

Ye sahi hai, aur chhote tests ke liye hum ise **checker** ki tarah use karte hain. Par isme teen dikkatein hain. Pehli, isko big-number support chahiye, jo C, C++ aur Java ke `long` me nahi hai. Doosri, `10^5` digits ki string ko integer me aur wapas badalna dheema hai, digits ki sankhya me lagbhag quadratic. Teesri, Python 3.11 aur naye versions 4300 digits ke upar ye conversions **mana** kar dete hain jab tak tum `sys.set_int_max_str_digits` se limit na hatao, to lambe test par ye brute force seedha crash hota hai. Aur sabse badi baat, ye exercise ka matlab hi chhod deta hai: list pehle se **hi** number hai, digit-dar-digit.

### Optimal

To hum wahi karte hain jo kaagaz par karte hain. `a` aur `b` par saath chalo. Har column me dono digits aur carry jodo, ek digit likho, aur baaki aage le jao.

Ye raha boxes aur arrows ke saath ek column. `a` ek `7` par khada hai, `b` ek `2` par, aur carry `1` hai:

```text
a:      [6] -> [7] -> [4] -> ...        a points at 7
b:      [7] -> [2] -> [5] -> -1         b points at 2
sum:    dummy -> [3]                    tail at 3, carry = 1
        s = 1 + 7 + 2 = 10  ->  append 0, carry = 1
sum:    dummy -> [3] -> [0]             tail at 0
```

Loop tab tak chalta hai jab tak **kisi bhi** list me digit bacha ho. Jab ek list khatam ho jaati hai, uska digit `0` gina jaata hai aur uska pointer `-1` par rehta hai. Jab dono khatam ho jaati hain, ek aakhri check aakhri carry ko naye digit ki tarah jodta hai.

```python
def add_lists(a, b):
    dummy = new_node(0)
    tail = dummy
    carry = 0
    while a != -1 or b != -1:
        s = carry
        if a != -1:
            s += val[a]
            a = nxt[a]
        if b != -1:
            s += val[b]
            b = nxt[b]
        carry = s // 10
        k = new_node(s % 10)
        nxt[tail] = k
        tail = k
    if carry > 0:
        k = new_node(carry)
        nxt[tail] = k
        tail = k
    return nxt[dummy]
```

Loop ki shart me `or` dekho. `and` ke saath loop chhoti list ke end par ruk jaata, aur lambi list ke baaki hisse ke liye ek doosra loop chahiye hota, aur usme carry le jaana yaad rakhna padta. `or` ke saath ek hi loop sab kar deta hai.

Chalo pehla sample haath se chalaate hain: `6 7 4 9 9` plus `7 2 5`.

```text
column  digit of a  digit of b  carry in  s   new digit  carry out  sum so far
1       6           7           0         13  3          1          3
2       7           2           1         10  0          1          3 0
3       4           5           1         10  0          1          3 0 0
4       9           (0)         1         10  0          1          3 0 0 0
5       9           (0)         1         10  0          1          3 0 0 0 0
end     -           -           1         -   1          -          3 0 0 0 0 1
```

List `b` column 3 ke baad khatam hoti hai, to columns 4 aur 5 me uska digit `0` hai. Carry un dono columns se guzarta hai, aur column 5 ke baad loop `carry = 1` ke saath rukta hai, jo aakhri digit banta hai. Jawab `3 0 0 0 0 1` mel khaata hai.

Ab doosra sample. `0 + 0`: ek column, `s = 0`, digit `0`, koi carry nahi: `0`. `5 + 5`: ek column, `s = 10`, digit `0`, carry `1`, phir aakhri carry `1` jodta hai: `0 1`. `1 2 3 + 4`: pehla column `5` deta hai; phir `b` khatam ho chuki hai, to agle columns `2 + 0` aur `3 + 0` hain: `5 2 3`. Har case unhi lines se guzarta hai.

Asli nodes ke saath loop lagbhag shabd-dar-shabd waisa hi padhta hai. C++ me ye `while (a || b)` hai, digit `if (a) { s += a->d; a = a->next; }` ki tarah padha jaata hai, aur jodna `tail->next = new Node(s % 10); tail = tail->next;` hai. Java me `a != -1` ki jagah `a != null` aata hai, aur dummy ek `new Node(0)` hai jiska `next` jawab hai. Hamare reference ka array pool bas un sab nodes ko do arrays me rakhne ka ek tareeka hai, taaki `2 · 10^5` chhote objects banana har language me sasta rahe. Dono tarah, har node ek baar banta hai aur ek baar judta hai, aur input lists sirf padhi jaati hain.

> **Note:** Dummy head yahan chupchaap kaam kar raha hai. Uske bina jod ke pehle digit ko apna `if` chahiye hota ("kya jawab wali list abhi khaali hai?"). Uske saath har digit, pehla aur aakhri carry bhi, ek hi tarah juda hai: `nxt[tail] = k; tail = k`.

Ye hamesha sahi kyun hai? Har column ke baad ye sach rakho: **"jod wali list ab tak ke columns ke liye `a + b` ke sabse neeche ke digits rakhti hai, aur `carry` wo hai jo wo columns agle ko dete hain."** Shuru me koi column nahi hua aur carry `0` hai: sach. Har column us column ke theek digits aur aane wala carry jodta hai, `s % 10` likhta hai, aur `s / 10` aage deta hai: ab bhi sach. Jab dono lists khatam, `a` aur `b` ka har uncha digit `0` hai, to jod me sirf carry bachta hai, jise hum jodte hain agar wo `0` nahi.

Ab teen galat mod jo dekhne laayak hain.

**Galat mod 1: aakhri carry bhool jaana.** Loop perfect hai, par uske baad kuch nahi chalta. `5 + 5` `0` print karta hai, aur pehla sample `3 0 0 0 0`. **Seekh: jab ek loop step se step kuch aage le jaata hai, to poochho ki loop khatam hone par haath me abhi kya bacha hai.**

**Galat mod 2: baaki hissa bina carry copy karna.**

```cpp
while (a != -1 && b != -1) { ... }      // both lists
int rest = a != -1 ? a : b;
while (rest != -1) {
    append(val[rest]);                   // carry not added
    rest = nxt[rest];
}
```

`9 9 + 1` par pehla column carry `1` ke saath `0` deta hai, phir baaki `9` `9` ki tarah copy hota hai, aur bacha carry end me juda: `0 9 1`. Ye number 190 hai, 100 nahi. **Seekh: carry chhote number ke end par nahi rukta. Ya to use baaki hisse me jodo, ya `or` ke saath ek loop use karo taaki ye sawaal uthe hi nahi.**

**Galat mod 3: lists ko `long` me badalna.** Java ka `long` lagbhag 19 digits rakhta hai. 20 digits ka number chupchaap overflow hota hai, aur "jod" kachra hai. Saare chhote tests pass hote hain, jo is bug ko khatarnaak banata hai. **Seekh: jab statement `10^5` digits kahe, to number ab number type nahi raha; wo list hai, aur list hi sahi auzaar hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya loop tab tak chalta hai jab tak `a` **ya** `b` me digit ho? Haan.
- Kya khatam list `0` gini jaati hai, uske end ke aage padhe bina? Haan, har digit sirf `if (a != -1)` ke andar padha jaata hai.
- Kya naya digit `s % 10` aur naya carry `s / 10` hai? Haan.
- Loop ke baad kya bacha carry joda jaata hai? Haan.
- Kya jawab dummy head aur tail use karta hai, aur kya hum dummy ka next lautate hain? Haan.
- Kya pool dono numbers, jod aur dummies ke liye kaafi bada hai? Haan, `2^19` slots.
- Kya hum list ke kram me, units digit pehle, print karte hain? Haan.

[[code-tabs]]

C version digits padhte hue hi har list bana deta hai, to use temporary arrays nahi chahiye; C++, Java aur JavaScript versions pehle digits padhte hain aur phir banate hain. Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par chalte dekhte hain: har frame ek column hai, aur aakhri frame aakhri carry.

[[visual:digits-dry-run]]

### Time complexity kya hai?

Loop har column ke liye ek baar chalta hai, aur columns ki ginti lambi list ki lambai hai. Har column tay maatra me kaam karta hai: do padhna, ek jod, ek naya node aur ek jodna. To time complexity jod ke liye `O(max(p, r))` hai, aur input lists banane ke saath `O(p + r)`. Poore input par ye `O(2 · 10^5)` hai. Big-integer brute force ko dheeme conversions chahiye, `L` digits ke liye lagbhag `O(L^2)`.

### Space complexity kya hai?

Jawab wali list me zyada se zyada `max(p, r) + 1` nodes hain, aur wo memory khud output hai. Uske alawa hum kuch variables (`s`, `carry`, `tail`) use karte hain, to extra space `O(1)` hai.

### Dilchasp observations

- Carry kabhi `1` se zyada nahi hota. Sabse bada column `9 + 9 + 1 = 19` hai, to `2` ka carry bug ka pakka sanket hoga.
- Jod me ya to `max(p, r)` ya `max(p, r) + 1` digits hain. Wo theek tab ek lamba hai jab aakhri carry `1` ho.
- Units digit pehle rakhna hi ise aasaan banata hai. Agar lists sabse bade digit se shuru hoti, to pehle unhe ulatna padta, ya recursion ya stack use karna padta, kyunki carry units se upar ki taraf behta hai.
- Input lists kabhi nahi badalti. Agar memory tang hoti, to tum jod ke digits lambi list ke apne nodes me likh sakte the aur sirf aakhri carry ke liye ek node jodte.
- Ek column kisi doosre column ko carry ke alawa nahi dekhta. Wahi ek number jod ki poori "yaaddasht" hai, isi wajah se ek pass kaafi hai.
- Wahi loop kisi bhi base me chalta hai: `10` ko `2` karo aur lists binary numbers jodti hain.
- Big-number libraries numbers aise hi rakhti hain: ek bade base me "digits" ke arrays ki tarah, sabse neeche ka hissa pehle, usi carry loop ke saath.

### Aam galtiyan

- Aakhri column ke baad carry chhod dena.
- Chhoti list ke end par ruk jaana.
- Lambi list ka baaki hissa carry jode bina copy karna.
- Built-in integer me badalna, jo 19 digits ke baad overflow hota hai.
- Jod ko padhne ke kram me (bada digit pehle) print karna, list ke kram ki jagah.
- `a` ke `-1` hone ke baad `val[a]` padhna (C me ye array ke bahar padhta hai).

### Brute force se milaan

Big-integer brute force (digit limit hata kar) chhote tests ke liye accha saathi hai. Bahut saare `9` wale jode banao taaki carry door tak chale, aise jode jinme ek number bahut chhota ho, barabar lambai ke aise jode jinke sabse bade digits jud kar `10` ya zyada ho, aur aise jode jinme ek number `0` ho. "Aakhri carry" wale bug ko aakhri column se carry chahiye, "baaki bina carry" wale bug ko lambe number ke baaki hisse me carry, aur `long` wale bug ko 20 ya zyada digits ka number. Hamare tests teeno rakhte hain, saath me `10^5` digits ke akele jod bhi.

### Hamare tests kin edge cases ko jaanchte hain

`0 + 0`, `0` plus ek digit, `9 + 9`, `9 + 1`, chhah `9`s se guzarta carry, pehla number chhota, numbers ke andar zeros, 20 digits ka number, aakhri carry wale hazaaron chhote jod, ek `10^5`-digit number plus ek 1 se 3 digit ka number, aur do `10^5`-digit numbers (sabse lamba output, `100001` digits).

### Interview follow-ups

- "Lists **sabse bade** digit se shuru hoti hain." Dono lists ulto, yahan ki tarah jodo, aur jawab ulto. Ya digits ko do stacks par daalo aur pop karo, jo columns ko units se dekhta hai.
- "Jodne ki jagah ghataao." Carry ki jagah **borrow** ke saath wahi walk, aur end me jawab se leading zeros hatana.
- "Ek digit `m` se guna karo." Ek list, ek walk: `s = val * m + carry`, digit `s % 10`, carry `s / 10`; carry ab `8` tak ho sakta hai.

**Seekh: jab number units digit pehle wali list ho, to school ka jod carry ke saath ek aage ki walk hai: tab tak loop chalao jab tak kisi bhi list me digit ho, har naya digit tail par jodo, aur aakhri carry kabhi mat bhoolo.**
