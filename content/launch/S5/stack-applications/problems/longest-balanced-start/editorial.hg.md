## Samasya

**Ek string me chaar kind ke brackets hain: `()`, `[]`, `{}` aur `<>`. Uske sabse lambe balanced prefix ki lambai nikaalo.**

```text
Input        Output
2            4
([]){<}>     0
))
```

`([]){<}>` me pehle 4 characters `([])` balanced hain. Phir `{<}` me do brackets khulte hain aur teesra galat wala band karta hai. `))` me bilkul pehla character aisa closer hai jiske liye kuch khula nahi, to sirf khaali prefix balanced hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan zaroori sawaal ye hain: "kya khaali prefix ginti me aata hai?" (haan, to jawab kabhi 0 se neeche nahi), "agar poori string balanced ho to?" (jawab uski lambai hai), aur "kya nesting bahut gehri ho sakti hai?" (haan, to recursion nahi).

Chalo statement ko uske **key hisson** me todte hain:

- Brackets ke **chaar kind** hain. Closer ko **apne hi kind** ka opener milna chahiye.
- Pairs ko **nest** hona chahiye, kabhi cross nahi. `([)]` me har kind ki ginti sahi hai, par wo balanced nahi hai.
- Hum sirf **prefixes** dekhte hain: kisi `L` ke liye pehle `L` characters.
- Prefix tabhi balanced hai jab wo **poora** ho: uske andar ka har opener uske andar hi band bhi ho.
- Hume **sabse lamba** aisa prefix chahiye.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int longestBalancedPrefix(const string& s) {
    // read s from the left with a stack of open brackets
    // remember the last place where everything was closed
    // stop at the first mistake
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek string padhta hai, ek lambai lautata hai, aur iske beech me openers ka ek stack baithega.

### Input ke baare me sawaal

- Kaunse characters aa sakte hain? **Sirf** aath bracket characters.
- Kya string closer se shuru ho sakti hai? **Haan.** Tab jawab 0 hai.
- Ek string kitni lambi ho sakti hai? **`5 · 10^5` tak**, aur saari strings ka total bhi.
- Kya nesting gehri ho sakti hai? **Haan**, lagaatar `2.5 · 10^5` openers aur phir unke closers.

### Output ke baare me sawaal

- Jawab lambai hai ya khud prefix? **Lambai.**
- Kya jawab odd ho sakta hai? **Nahi.** Har balanced string me jitne openers utne closers, to uski lambai even hai.
- Kya jawab hamesha hai? **Haan.** Khaali prefix balanced hai, to 0 hamesha mumkin hai.

### Prefix balanced kab hai?

Chalo ise ek aise test ki tarah kehte hain jo padhte-padhte chal sake. Prefix ko stack ke saath padho: openers push karo; closer ke liye top par same kind hona chahiye, aur phir hum pop karte hain. Prefix theek tab balanced hai jab:

1. uska koi closer **fail** nahi hua (khaali stack ya top par galat kind), aur
2. uske end par stack **khaali** hai.

Ye chapter wala normal bracket check hai. Is samasya ka naya hissa ye hai ki hum ye sawaal **har** prefix ke liye ek saath poochhte hain.

> **Note:** Rule 2 wo hai jo log bhool jaate hain. `(()` me koi closer fail nahi hota, par ek `(` abhi bhi khula hai, isliye wo balanced nahi hai. Prefix string ke beech me khatam hota hai, isliye zyadatar prefixes kuch na kuch khula chhodte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
()()()(   ->  6
```

**Kyun ye example?** Stack teen baar khaali hota hai: 2, 4 aur 6 characters ke baad. Har baar ab tak ka prefix balanced hai, aur sabse baad wala jeetta hai. Aakhri `(` khula rehta hai, to 7 balanced nahi hai.

```text
]()   ->  0
```

**Kyun ye example?** Pehla character hi galti hai: `]` ke paas band karne ko kuch khula nahi. Uske baad, agar hum aage badhte to `()` stack ko khaali kar deta. Par har non-empty prefix me ye kharab `]` hai, to koi bhi balanced nahi. Jo niyam kharab closer ko "chhod deta" hai wo yahan 3 deta hai, jo galat hai.

```text
([)]   ->  0
```

**Kyun ye example?** Har kind ka ek opener aur ek closer hai, sahi ginti me. Har kind ki ginti karke ye samasya nahi dikhti. Sirf **order** ise dikhata hai: `)` tab aata hai jab `[` sabse naya khula bracket hai.

Haath se chalane ke liye hum pehla sample lenge: isme ek poora balanced hissa hai, phir galat kind, aur ek doosri string jo turant fail hoti hai.

Kuch observations:

- Closer sirf sabse naye khule bracket ko band kar sakta hai. Ye **LIFO** hai, to openers ka stack sahi tool hai.
- Agar index `i` wale closer ke theek baad stack khaali hai, aur ab tak kuch fail nahi hua, to pehle `i + 1` characters balanced hain.
- Jab koi closer **fail** hota hai, har lamba prefix us closer ko rakhta hai. Uski galti kabhi nahi jaati, kyunki baad ke characters pehle aaye hue ko nahi badal sakte. To pehle failure ke baad **koi lamba prefix balanced nahi ho sakta**, aur hum ruk sakte hain.
- Kyunki hum left se padhte hain aur pehle failure par rukte hain, stack ke **aakhri** baar khaali hone se **sabse lamba** balanced prefix milta hai.

### Brute force

Sabse seedha idea samasya ke shabdon ke peeche chalta hai. Har lambai `L` ko `n` se 1 tak aazmao, `s[0 … L-1]` par poora bracket check chalao, aur pehla `L` lautao jo pass ho. Agar koi pass na ho, to 0 lautao.

```python
L = len(s)
while L > 0 and not balanced(s[:L]):
    L -= 1
```

Ye sahi hai. Par har check `n` characters tak padhta hai, aur `n` checks ho sakte hain. Aisi string jiska jawab 0 hai, jaise `(` ke baad `499999` aur brackets jo use kabhi band nahi karte, uske liye ye lagbhag `n^2 / 2 ≈ 1.25 · 10^11` steps hain. Bahut zyada dheema.

Kya barbaad ho raha hai? `s[:L]` ka check aur `s[:L-1]` ka check wahi pehle `L - 1` characters padhte hain aur wahi stack banate hain. Har check chhote wale ka saara kaam dohraata hai.

### Optimal

Check **ek baar** karo, left se, aur har character ke baad sawaal poochho "kya ab tak ka prefix balanced hai?". `i + 1` characters ke baad ka stack bilkul wahi hai jo brute force `s[:i+1]` ke liye banata, to ek pass saare prefixes ka jawab de deta hai.

- **Opener**: use push karo.
- **Closer**: agar stack khaali hai, ya top uska apna kind nahi hai, to **ruk jao**. Warna pop karo, aur agar stack ab khaali hai, to `best = i + 1` karo.
- End par `best` lautao.

```python
MATCH = {")": "(", "]": "[", "}": "{", ">": "<"}


def longest_balanced_prefix(s):
    st = []
    best = 0
    for i, c in enumerate(s):
        if c not in MATCH:
            st.append(c)
        else:
            if not st or st[-1] != MATCH[c]:
                break
            st.pop()
            if not st:
                best = i + 1
    return best
```

Chalo pehli string `([]){<}>` ko haath se chalate hain, index 0 se. Stack neeche se upar banaya hai.

```text
i  c   action                      stack       best
0  (   opener, push                (           0
1  [   opener, push                ( [         0
2  ]   top is [, same kind, pop    (           0
3  )   top is (, same kind, pop    (empty)     4
4  {   opener, push                {           4
5  <   opener, push                { <         4
6  }   top is <, wrong kind, STOP              4
```

Jawab 4 hai. Index 7 kabhi padha hi nahi jaata, aur zaroorat bhi nahi: lambai 8 ke prefix me index 6 ka kharab `}` hai.

Doosri string `))`:

```text
i  c   action                        stack     best
0  )   stack is empty, STOP          (empty)   0
```

Jawab 0 hai.

Ab doosra sample, `{}<>[(])`:

```text
i  c   action                      stack       best
0  {   push                        {           0
1  }   pop                         (empty)     2
2  <   push                        <           2
3  >   pop                         (empty)     4
4  [   push                        [           4
5  (   push                        [ (         4
6  ]   top is (, wrong kind, STOP              4
```

Yahan stack do baar khaali hua, aur baad wala jeetta hai.

#### Pehle failure par rukna sahi kyun hai

Maan lo `j` pehle fail hone wale closer ka index hai. Lambai `L > j` ka koi bhi prefix lo. Usme characters `0 … j` hain. Jab us prefix ka check index `j` tak pahunchta hai, uska stack hamare jaisa hi hai (pehle wahi characters aaye), to wahi closer us check me bhi fail hota hai. To wo prefix balanced nahi hai. Lambai `L ≤ j` ka har prefix hamara pass pehle hi jaanch chuka hai. Kuch nahi chhootta.

#### Teen aur cases, trace kiye hue

Chalo plan ko teen chhoti strings par jaanchte hain jo har ek uska ek hissa test karti hain. Hum sirf wahi pal likhte hain jo maayne rakhte hain.

```text
<[]>(}      after index 3 the stack is empty: best = 4
            index 4 pushes (, index 5 meets ( with }: STOP     answer 4
```

Yahan failure **galat kind** ka hai, aur usse pehle ka balanced hissa bacha rehta hai.

```text
<<>>[       after index 3 the stack is empty: best = 4
            index 4 pushes an opener, and the string ends      answer 4
```

Yahan kuch bhi fail nahi hota. String bas ek intezaar karte opener ke saath khatam ho jaati hai. Loop normal tarah khatam hota hai, aur `best` me abhi bhi wo aakhri pal hai jab stack khaali tha. Hume alag se "kya end me stack khaali hai?" check nahi chahiye, kyunki `best` sirf tab set hota hai jab wo khaali **hai**.

```text
[<>]][]     after index 3 the stack is empty: best = 4
            index 4 is ] with an empty stack: STOP             answer 4
```

Yahan failure **aisa closer hai jiske liye kuch khula nahi**. Uske baad ka `[]` akele me balanced hota, par wo kabhi balanced **prefix** ka hissa nahi ban sakta.

To bracket string ke galat hone ke teeno tareeke (galat kind, kuch khula nahi, end me bache openers) ek hi chhote loop se sambhalte hain: pehle do `break` se, teesra is niyam se ki `best` sirf khaali stack par badalta hai.

> **Note:** Ye har stack samasya ke liye achhi aadat hai: input ke galat hone ke har tareeke ki list banao, aur apne code ki us line par ungli rakho jo har ek ko sambhalti hai. Agar line par ungli nahi rakh sakte, to tumhare paas bug hai ya koi case chhoot gaya hai.

### Galat mod jo dekhne layak hain

**Stack ki jagah counters.** Har kind ka ek counter: opener par 1 jodo, uske closer par 1 ghatao, agar 0 se neeche jaaye to fail, aur jab chaaron counters 0 hon to prefix ko balanced maano. `([)]` par counters `(1,0)`, `(1,1)`, `(0,1)`, `(0,0)` chalte hain: koi failure nahi, aur end par sab zero, to jawab 4. **Seekh: counters yaad rakhte hain ki kitne brackets khule hain, par ye nahi ki sabse naya kaunsa hai. Ek se zyada kind ke saath sirf stack order rakhta hai.**

**Kharab closer ko chhod dena.** "Jo closer match nahi karta wo bas shor hai: use chhodo aur aage badho." `]()` lo. `]` chhodne par stack khaali rehta hai, phir `(` push hota hai aur `)` use pop karta hai, stack phir khaali hai, aur jawab 3 aata hai. Par prefix `]()` aise closer se shuru hota hai jiske liye kuch khula nahi, to wo balanced nahi hai; sahi jawab 0 hai. `{)}<>` me bhi yahi hota hai: `)` chhodne se `}` `{` ko band kar deta hai, aur jawab 0 ki jagah 5 ho jaata hai. **Seekh: prefix ke andar ki galti har lambe prefix ko bigaad deti hai. Wahin ruko.**

**Empty check se pehle top dekhna.** C++ me khaali stack par `st.back()` ya `st.top()` **undefined behaviour** hai: program crash ho sakta hai, ya kachra padh kar chalta hua lag sakta hai. Java me khaali deque par `ArrayDeque.peek()` `null` lautata hai, aur `char top = st.peek();` us `null` ko unbox karke `NullPointerException` phenkta hai. String `))` dono ko jagaati hai. **Seekh: har closer pehle `empty()` check kare, phir top dekhe.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya closer top dekhne se **pehle** **khaali** stack check karta hai? Haan.
- Kya hum top ko **same kind** ke opener se milate hain, ek chhoti table ya function se? Haan.
- Kya hum pehle failure par **rukte** hain, use chhodte nahi? Haan.
- Kya hum `best = i + 1` sirf tab karte hain jab pop stack ko **khaali** chhode? Haan.
- Kya hum `best` lautate hain, jo **0** se shuru hota hai? Haan.
- Kya hum recursion se bachte hain? Haan. Stack ek `vector`, array ya list me rehta hai, to `2.5 · 10^5` levels ki nesting theek hai.

C++ aur Java me stack `char` ka ek saadha array hai ek index ke saath; Python aur JavaScript me ye list hai. C me strings `5 · 10^5 + 5` characters ke ek buffer me padhi jaati hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha, aur string ke fail hone ke tareekon ki list banane me.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain: stack bharta hai, 4 characters ke baad khaali hota hai, phir bharta hai, aur galat kind khoj rok deta hai.

[[visual:balanced-start-dry-run]]

### Time complexity kya hai?

Har character zyada se zyada ek baar padha jaata hai, aur har opener ek baar push aur zyada se zyada ek baar pop hota hai. To ek string ka kharcha `O(n)` hai. Saari strings par Time complexity `O(N)` hai, jahan `N ≤ 5 · 10^5` kul lambai hai.

### Space complexity kya hai?

Stack string ka har opener rakh sakta hai, jaise `((((…`, to ek string ke liye `O(n)`.

### Dilchasp observations

- Jawab hamesha **even** hota hai: balanced string har opener ko ek closer se jodti hai.
- Jawab wo **aakhri** index hai jahan stack khaali hua, plus ek. Pehle failure se pehle, stack theek un balanced "blocks" ke end par khaali hota hai jinse string shuru hoti hai.
- String ko aise baanta ja sakta hai: balanced blocks ki ek line, phir wo pehli jagah jahan galti hoti hai (fail hone wala closer, ya aisa opener jo kabhi band nahi hota). Hamara jawab blocks ki us line ki lambai hai.
- **Ek** kind ke bracket ke saath ek counter kaafi hota, kyunki sabse naya khula bracket hamesha usi kind ka hota hai. Doosra kind hi stack ko zaroori banata hai.

- Stack ko openers ke alawa kuch rakhne ki zaroorat nahi. Closer kabhi push nahi hota: wo ya to apne saathi ko pop karta hai ya khoj khatam karta hai.
- Hum har opener ka character rakhne ki jagah uska **index** rakh sakte hain, aur character `s` me dekh sakte hain. Kharcha utna hi hai aur ye un follow-ups me kaam aata hai jo poochhte hain ki bina match wala opener **kahan** hai, jaise editor me use underline karne ke liye.
- Jawab pehle failure ke baad ki kisi cheez par nirbhar nahi. Jo program pehle poori string padhta hai aur phir scan karta hai wo bhi sahi hai, bas wo aisa kaam karta hai jiski zaroorat nahi.

### Aam galtiyan

- Har kind ke counters: `([)]` pass ho jaata hai.
- Fail hone wale closer par rukne ki jagah use chhod dena.
- `best` ko sirf stack khaali hone par nahi, balki **har** pop ke baad record karna: `(()` me index 2 ka pop 3 dega, par pehla `(` abhi bhi khula hai, to jawab 0 hai.
- Khaali stack ka top padhna: C++ me undefined behaviour, Java me `NullPointerException`.
- Recursive checker: gehri nesting call stack ko overflow kar deti hai.

### Tests har galat idea ko kaise pakadte hain

- **Counters** wala idea crossings par fail hota hai: `cross` tests kuch balanced blocks ke baad `([)]` jaisa block rakhte hain, jahan counters chalte rehte hain aur lamba prefix bata dete hain.
- **Skip** wala idea tab fail hota hai jab galti ke baad balanced text aata hai: `cut` tests jaan-boojh kar fault ke baad balanced blocks rakhte hain, to stack baad me phir khaali hota hai aur skip karne wala code galat `best` record karta hai.
- **Null peek** wala idea har us closer par fail hota hai jiske liye kuch khula nahi, jo doosre sample me pehle se hai.
- **Dheema** brute force lambi strings par fail hota hai: `5 · 10^5` characters ki ek string jiska jawab shuru ke paas ho, use lagbhag `10^11` steps chahiye.

### Hamare tests kaunse edge cases jaanchte hain

Akela opener, akela closer, sabse chhota pair `<>`, crossing `([)]`, galti ke baad balanced pairs, end me khula opener, balanced hisse ke baad extra closer, chaaron kind nested, `2.5 · 10^5` gehri nesting, `5 · 10^5` characters ki poori balanced string, aur `10^4` chhoti strings.

### Interview follow-ups

- "Batao ki string balanced **kyun** nahi hai." Fail hone ke teen tareeke wahi hain jo hamare loop me hain: khaali stack wala closer, top par galat kind wala closer, aur end me bache openers.
- "Kahin bhi sabse lambi balanced **substring** dhoondho, sirf prefix nahi." Ye mushkil hai. Ek kind ke saath **indices** ka stack rakho aur har failure ke baad ek marker push karo; kai kinds ke saath bhi yahi idea chalta hai par dhyan chahiye.
- "Baaki saare characters, jaise letters aur digits, ignore karo." Ek aur case jodo: jo character na opener hai na closer wo chhod diya jaata hai aur kuch nahi badalta.
- "Ek hi string ke baare me kai sawaalon ka jawab do: kya lambai `L` ka prefix balanced hai?" Ek pass ke dauraan, pehle failure se pehle har us index par nishaan lagao jahan stack khaali hua. Tab `O(n)` kaam ke baad har sawaal bas ek lookup hai, `O(1)`.

**Reflection: brute force har prefix ke baare me wahi sawaal poochhta tha aur har baar wahi stack dobara banata tha. Ek baar padh kar har character ke baad sawaal poochhne se `n` checks ek ban jaate hain, aur hum ruk sakte hain iska saboot bas ye seedhi baat hai ki prefix ke andar ki galti har lambe prefix ke andar bhi rehti hai.**
