## Samasya

**Har line ek bag hai jo `(w ...)` ki tarah likha hai: ek khulta bracket, bag ka weight, uske andar ke bags, aur ek band bracket. Depth `d` par weight `w` ka bag `w × d` deta hai, bahar ka bag depth 1 par hai. Har line ka kul pay print karo.**

```text
Input              Output
1                  18
(3(4)(2(1)))
```

Bahar ka bag `3` depth 1 par hai aur 3 deta hai. Bags `4` aur `2` depth 2 par hain aur 8 aur 4 dete hain. `2` ke andar ka bag `1` depth 3 par hai aur 3 deta hai. Kul 3 + 8 + 4 + 3 = 18 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jo bhi samasya ek text format padhti hai, usme teen cheezein poochho: "ek number kitna lamba ho sakta hai?", "kitna gehra nest ho sakta hai?" aur "jawab kitna bada ho sakta hai?" Is samasya me teeno ek jaal hain.

Chalo statement ko uske **key hisson** me todte hain:

- Ek line **theek ek bag** hai. Uske andar kitne bhi bags ho sakte hain, aur unke andar aur bags.
- Ek bag hai: `(`, phir **weight**, phir **zero ya zyada andar ke bags**, phir `)`.
- Weight 1 se 1000 tak ka poora number hai. Usme **4 digits tak** ho sakte hain. Ye zaroori hai: hum use ek character ki tarah nahi padh sakte.
- Bahar ka bag **depth 1** par hai, 0 par nahi.
- Ek bag **apna weight guna apni depth** deta hai. Andar ke bags apna khud dete hain; bag ka weight uske parent me nahi judta.
- Jawab `2147483647` paar kar sakta hai, to use **64-bit** integer chahiye.
- `parseBag` **recursive** hona chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long parseBag(const string& s, int& pos, int depth) {
    // s[pos] is "(": skip it, read the weight
    // while the next character is "(": read one inner bag, one level deeper
    // skip ")", return the pay of this bag and everything inside it
}
```

Har line abhi nahi pata. Par ye pata hai ki function ek khulte bracket par shuru hota hai, theek ek bag padhta hai, `pos` ko us bag ke theek baad le jaata hai, aur uska pay lautata hai.

### Input ke baare me sawaal

- Kya bag ke andar koi bag na ho, aisa ho sakta hai? **Haan**, jaise `(1000)`. Tab pay sirf `w × d` hai.
- Kya bag ke andar kai bags agal-bagal ho sakte hain? **Haan**, jaise `(2(1)(1)(1))`.
- Kya spaces hain? **Nahi.** Har line ek shabd hai, to hum use ek string ki tarah padh sakte hain.
- Input kitna lamba hai? **Kul milakar zyada se zyada `5 · 10^5` characters.**
- Bags kitne gehre nest ho sakte hain? **Zyada se zyada 2000.**
- Kya weight 0 ho sakta hai ya shuru me zero ho sakte hain? **Nahi**: 1 se 1000 tak, aam tareeke se likha.

### Output ke baare me sawaal

- Pay kitna bada ho sakta hai? Chalo sabse bure case ka andaaza lagate hain. `5 · 10^5` characters kharch karne ka sabse bhaari tareeka hai 2000 gehri ek chain, aur phir jitne `(1000)` bags aa sakein, sab depth 2000 par. Har `(1000)` 6 characters leta hai, to lagbhag 83000 bags, har ek `1000 × 2000 = 2 · 10^6` deta hai. Ye lagbhag `1.7 · 10^11` hai, `2147483647` se bahut upar.
- Ek line ke liye kya print karte hain? **Ek number.**

> **Note:** Sabse bada weight 1000 hai aur sabse badi depth 2000, aur dono `int` me aa jaate hain. Unka gunanphal, 2 million, bhi aa jaata hai. Jo nahi aata wo hazaaron bags ka **jod** hai. Hamesha total ke baare me poochho, sirf hisson ke baare me nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
(1000)              1000 × 1                       ->  1000
```

**Kyun ye example?** Ye sabse chhota tarah ka bag hai: andar koi bag nahi, ek akeli call. Isme sabse bada weight bhi hai, 4 digits ka, to turant dikhta hai ki weight ek number hai, character nahi.

```text
(10(20(30))(5))     10 × 1 + 20 × 2 + 30 × 3 + 5 × 2    ->  150
```

**Kyun ye example?** Isme do digit ke weights hain, teen gehri ek chain, aur ek doosri shaakha jo wapas depth 2 par aati hai. `30` band hone ke baad agla bag `5` phir se depth 2 par hai, 4 par nahi. Bag band hone par depth ko wapas upar aana chahiye.

```text
(3(4)(2(1)))        3 × 1 + 4 × 2 + 2 × 2 + 1 × 3       ->  18
```

**Kyun ye example?** Ye pehla sample hai. Ye haath se chalane jitna chhota hai, aur isme andar ki dono tarah ki banawat hai: bina andar ke bag wala bag (`4`) aur andar ke bag wala bag (`2`). Haath se chalane aur dry run ke liye hum yahi lenge.

Kuch observations:

- String ek **tree** hai jo seedha likha hai. Har bag ek node hai; uske seedhe andar ke bags uske bachche hain. `(3(4)(2(1)))` wo tree hai jiski jad 3 hai, bachche 4 aur 2, aur 2 ke neeche 1.
- Ek bag ka kul pay = **uska apna pay** + **har andar ke bag ka kul pay**. Ye ek recursive paribhasha hai, "group ke leaves = uske hisson ke leaves" jaisi hi shakal.
- Ek bag ki depth **uske aas-paas wale bag ki depth se ek zyada** hai. To depth **neeche** behti hai (bahar ke bag se andar ke bags tak), jabki pay **upar** behta hai (andar ke bags se bahar ke bag tak).

### Brute force

Ek bahut seedha idea hai jise recursion nahi chahiye. String par baayein se daayein chalo aur ek counter `depth` rakho:

- `(` par counter 1 badhta hai, aur uske theek baad ka number us depth par ek bag ka weight hai: `weight × depth` jodo;
- `)` par counter 1 ghatta hai.

```python
depth = 0
total = 0
i = 0
while i < len(s):
    if s[i] == "(":
        depth += 1
        i += 1
        j = i
        while s[j].isdigit():
            j += 1
        total += int(s[i:j]) * depth
        i = j
    else:
        depth -= 1
        i += 1
```

Ye sahi hai, aur yahi hamara `brute.py` hai. Ye kaam kyun karta hai? Kyunki ek bag ke pay ko uske andar ke bags se depth ke alawa **kuch nahi** chahiye, aur depth bas us jagah khule brackets ki ginti hai. Counter ek daba hua call stack hai: ye yaad rakhta hai ki hum kitne bags ke andar hain, par kaunse, ye nahi.

Yahi iski kamzori bhi hai. Sawaal thoda badlo: "har bag ka pay uska weight guna uske **andar** ke bags ki ginti hai", ya "sab kuch milakar sabse bhaari bag print karo". Ab bag ka jawab is par tika hai ki uske andar ke bags kya lautate hain, aur ek counter kaafi nahi. Recursive parser dono tarah ke sawaal ek hi shakal se sambhalta hai. To chalo wo shakal us samasya par seekhte hain jahan hum use seedhe counter se jaanch sakte hain.

### Optimal

Chalo **leap of faith** lete hain. Hum ek function likhte hain ek vaade ke saath:

> `parseBag(s, pos, depth)` us ek bag ko padhta hai jo `s[pos]` (ek khulta bracket) par di gayi depth par shuru hota hai. Ye us bag aur uske andar ki har cheez ka kul pay, aur uske band bracket ke theek baad ki position lautata hai.

Maan lo ye vaada har andar ke bag ke liye sach hai. To ek bag padhna aasan hai:

1. `pos` par `(` chhodo.
2. Weight ke digits padho: jab tak character digit hai, `weight = weight * 10 + digit`.
3. `pay = weight * depth` se shuru karo.
4. Jab tak agla character `(` hai, wo ek andar ke bag ki shuruaat hai. `parseBag(s, pos, depth + 1)` bulao: hamare vaade se ye wo poora andar ka bag padhta hai, uska pay deta hai, aur batata hai ki wo kahan khatam hua. Pay jodo aur wahan se aage chalo.
5. Ab character `)` hai. Use chhodo aur pay aur nayi position lautao.

- **Base case:** bina andar ke bags wala bag. Kadam 4 ka loop zero baar chalta hai, to function turant lautta hai. Alag `if` nahi hai; base case hai "weight ke baad ka agla character `)` hai".
- **Recursive case:** weight ke baad ka har `(` ek level gehri call ko saunpa jaata hai.

```python
def parse_bag(s, pos, depth):
    pos += 1
    weight = 0
    while s[pos].isdigit():
        weight = weight * 10 + (ord(s[pos]) - 48)
        pos += 1
    pay = weight * depth
    while s[pos] == "(":
        inner, pos = parse_bag(s, pos, depth + 1)
        pay += inner
    return pay, pos + 1
```

C++ me hum `pos` ko reference se bhejte hain, to andar ki call caller ki position ko seedhe aage badhati hai; Java aur C me `pos` ek shared variable hai. Python aur JavaScript me function pay ke saath nayi position bhi lautata hai. Teeno ek hi idea hain: **andar ki call ke baad caller ko theek wahin se aage chalna hai jahan andar ka bag khatam hua**.

> **Note:** Do dishaayein dekho. `depth + 1` argument ki tarah **neeche** jaata hai: andar ka bag apne parent se seekhta hai ki wo kitna gehra hai. `pay` return value ki tarah **upar** jaata hai: parent apne andar ke bags se seekhta hai ki wo kitna dete hain. Zyadatar recursive hal me theek yahi joda hota hai: call ko upar se kya chahiye, aur wo kya wapas deti hai.

#### Pehle sample ka recursion tree

Har node `parseBag` ki ek call hai. Ye bag ka weight, uski depth, aur call kya lautati hai, dikhata hai.

```text
                 bag 3, depth 1
                 returns 3 + 8 + 7 = 18
                /                     \
     bag 4, depth 2              bag 2, depth 2
     returns 8                   returns 4 + 3 = 7
                                       |
                                 bag 1, depth 3
                                 returns 3
```

Chaar bags, chaar calls. Calls ka tree **hi** bags ka tree hai: parser bas brackets ke peeche chalta hai.

#### Stack frames, kadam-kadam

String `(3(4)(2(1)))` me 12 characters hain, index 0 se 11 tak:

```text
index:  0 1 2 3 4 5 6 7 8 9 10 11
char:   ( 3 ( 4 ) ( 2 ( 1 ) )  )
```

Yahan run hai jaisa call stack use dekhta hai. Indentation call ki gehraai hai.

```text
parseBag(pos 0, depth 1)  weight 3, pay 3; s[2] is "(", calls parseBag(pos 2, depth 2)
  parseBag(pos 2, depth 2)  weight 4, pay 8; s[4] is ")", returns (8, 5)
parseBag(depth 1)  pay 3 + 8 = 11, pos 5; s[5] is "(", calls parseBag(pos 5, depth 2)
  parseBag(pos 5, depth 2)  weight 2, pay 4; s[7] is "(", calls parseBag(pos 7, depth 3)
    parseBag(pos 7, depth 3)  weight 1, pay 3; s[9] is ")", returns (3, 10)
  parseBag(depth 2)  pay 4 + 3 = 7, pos 10; s[10] is ")", returns (7, 11)
parseBag(depth 1)  pay 11 + 7 = 18, pos 11; s[11] is ")", returns (18, 12)
```

Aakhri call position 12 lautati hai, jo string ki lambai hai: parser ne har character theek ek baar padha. Ye ek achha self-check hai. Sabse gehre pal me stack par 3 frames hain, line ki nesting depth.

#### Depth apne aap wapas aati hai

Chalo doosra example jaanchte hain, `(10(20(30))(5))`, jahan ek laparwah counter galti kar sakta hai. `10` ki call depth 1 par chalti hai. Wo `(` dekhti hai aur bag `20` ko depth 2 par bulati hai, jo bag `30` ko depth 3 par bulata hai. Bag `30` apna `)` padhta hai aur 90 lautata hai; bag `20` apna `)` padhta hai aur 40 + 90 = 130 lautata hai. Ab hum `10` ke frame me wapas hain, aur us frame me `depth` abhi bhi 1 hai. Agla `(` bag `5` shuru karta hai, aur call ko `depth + 1 = 2` milta hai, bilkul sahi.

Humne kabhi nahi likha "`)` par depth 1 ghatti hai". Har frame apni `depth` rakhta hai, aur kisi frame me lautne par uski depth bhi saath laut aati hai. Jawab 10 + 130 + 10 = 150 hai.

> **Note:** Ye recursion ka chupchaap tohfa hai: local variables muft me save aur restore hote hain. Brute force ko har `)` par depth haath se waapas karni padti hai; parser ye bhool hi nahi sakta, kyunki purani value kabhi badli hi nahi.

#### Har character ek baar kyun padha jaata hai

Har character theek ek bag ka hai: uska apna `(`, uske apne digits, uska apna `)`. Us bag ki call wahi characters padhti hai aur kuch nahi; har andar ke bag ke characters wo andar ki call ko saunp deti hai. To poori line par calls milkar har character ek baar padhti hain. Time = calls × har call ka kaam, jahan call ka kaam uske apne brackets aur digits plus har andar ke bag ke liye ek loop kadam hai. Jodne par ye line ki lambai hai.

#### Ye kitna gehra jaata hai, aur agar aur gehra jaata to?

Stack har khule bag ke liye ek frame rakhta hai, to yahan zyada se zyada 2000 frames. Ye har jagah surakshit hai: C++ aur C ke paas lagbhag 8 MB stack hai, lagbhag `10^5` chhote frames ke liye kaafi; Java ka default stack lagbhag `10^4` rakhta hai; Python default me 1000 deta hai, to reference `sys.setrecursionlimit` se seema badhata hai.

Agar samasya `10^6` gehri nesting deti, to hume ek plan chahiye hota. Java me aam hal hai kaam ko bade stack wale thread me chalana: `new Thread(null, () -> solve(), "main", 1 << 27)`, phir `start()` aur `join()`. Chautha argument us thread ke liye `2^27` bytes, 128 MB, stack maangta hai. Python me hum `threading.stack_size` set karke thread me chalate, ya iterative likhte. C++ me hum lagbhag `10^5` frames se zyada par bharosa nahi kar sakte, to brute force wala iterative counter surakshit jawab hota. Recursion likhne se pehle gehraai jaanna kaam ka hissa hai.

#### Galat raaste jo dekhne chahiye

Pehla galat raasta shuruaati depth hai:

```python
pay, end = parse_bag(s, 0, 0)    # wrong: the outer bag is at depth 1
```

Tab har bag ek level kam deta hai. Pehle sample ke liye ye 18 ki jagah 3 × 0 + 4 × 1 + 2 × 1 + 1 × 2 = 8 print karta hai. **Seekh: jab recursion ek level saath le jaata hai, to statement ke apne example se jaancho ki pehli call ko kaunsa level milta hai.**

Doosra hai weight ko ek character ki tarah padhna, `weight = s[pos] - '0'`. `(12)` ke liye ye 1 ko weight leta hai aur phir `2` ko band bracket maan leta hai. Wahan se parser string ke saath kadam se bahar ho jaata hai. 10 ya zyada weight wala har test tootta hai, jo lagbhag har test hai.

Teesra type hai. `int` pay ke saath bhaari bags wali gehri line `2147483647` paar karti hai aur ek galat number me ghoom jaati hai, aksar negative. Parse sahi hai; sirf jod galat hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya pehli call **depth 1** ke saath hoti hai? Haan.
- Kya andar ki call ko **depth + 1** milta hai? Haan.
- Kya weight **uske saare digits par ek loop** se padha jaata hai? Haan.
- Har andar ki call ke baad kya hum **wahin se aage chalte hain jahan wo khatam hui**? Haan: position lautayi jaati hai, ya reference se bheji jaati hai.
- Kya hum aakhir me `)` chhodte hain? Haan, aur sabse upar ki call line ki lambai par khatam hoti hai.
- Kya pay **64-bit** number hai? Haan: C++ aur C me `long long`, Java me `long`. Python ke integers kabhi overflow nahi hote, aur JavaScript ke numbers `2^53` tak exact hain, jo kaafi hai.
- Kya gehraai surakshit hai? Zyada se zyada 2000 frames.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Pointer string par aage badhta hai; har bag pehle apne liye deta hai, phir apne andar ke bags ka lautaya hua jodta hai, aur band hota hai.

[[visual:bag-dry-run]]

### Time complexity kya hai?

Har character ek baar padha jaata hai, to lambai `L` ki line ke liye Time complexity `O(L)` hai, aur poore input ke liye `O(5 · 10^5)`.

### Space complexity kya hai?

Call stack har khule bag ke liye ek frame rakhta hai: `D ≤ 2000` ke saath `O(D)`. Line khud `O(L)` leti hai.

### Dilchasp observations

- String ek tree hai jo **preorder** me likha hai: bag ka weight uske andar ki har cheez se pehle aata hai. Isiliye parser weight padhte hi bag ka pay de sakta hai.
- Yahan brute force ka depth counter aur parser ka call stack ek hi jaankari rakhte hain: kitne bags khule hain. Counter sirf isliye kaafi hai ki kisi bag ko apne andar ke bags se wapas jawab nahi chahiye.
- Parser ki shakal, "apni shuruaat padho, har hissa ek call ko saunpo, apna ant padho", har recursive descent parser ki shakal hai, calculators se compilers tak.

### Aam galtiyan

- Bahar ke bag ko depth 0 se shuru karna.
- Ek character ka weight padhna, to `10` `1` ban jaata hai.
- Pay ko `int` me rakhna.
- Andar ki call ki khatam position se aage na chalna, to wahi andar ka bag baar-baar padha jaata hai.
- `)` chhodna bhool jaana, to caller use dekhta hai aur bahut jaldi ruk jaata hai.

### Edge cases jo hamare tests jaanchte hain

Akela bag `(1)`, akela bag `(1000)`, 1, 2, 3 aur 4 digits ke weights, agal-bagal kai bags, theek 2000 gehri ek chain, 100 chhoti lines, lagbhag `5 · 10^5` characters ki ek line, aur bhaari lines jinka pay `2147483647` paar karta hai (lagbhag `1.7 · 10^11` tak).

### Interview follow-ups

- "Har bahar ke bag ka kul weight uske andar ki cheezon ke saath print karo." Pay ki jagah weight ka jod lautao; shakal wahi rehti hai.
- "Sabse gehra bag dhoondho." Dekhi gayi sabse badi depth lautao, ya ek chalta hua maximum rakho.
- "Jaancho ki line ek sahi bag hai." Parser me checks jodo: har `(` ke baad ek digit, aur har bag ke ant me ek `)`.
- "Nesting `10^6` gehri ho sakti hai." Counter par jao, ya Java me upar bataya bade stack wala thread lo.

**Reflection naye idea ko purane se jodta hai: counter se brackets milana wo hai jo humne pehle kiya; recursive parser uski jagah har khule bracket ke liye ek frame rakhta hai, jo thoda stack leta hai par har bag ko apne aas-paas wale bag ko jawab wapas dene deta hai.**
