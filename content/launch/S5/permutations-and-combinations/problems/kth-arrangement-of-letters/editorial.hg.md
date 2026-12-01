## Samasya

**Har sawaal me hume alag-alag letters ka ek word aur ek number `k` milta hai. Un letters ki dictionary order me `k`-vi arrangement print karo, 1 se ginti karke. Ise sorted unused letters par ek recursive function `kthArrangement(pool, k, fact)` se likho.**

```text
Input        Output
3            bca
abc 4        cba
cab 6        z
z 1
```

`a b c` ki arrangements dictionary order me `abc, acb, bac, bca, cab, cba` hain. 4th `bca` hai. Word `cab` me wahi teen letters hain, to uski 6th arrangement aakhri waali hai, `cba`. Ek akele letter ki ek hi arrangement hoti hai.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me do sawaal ek saath poochho: "kya `k` 0 se gina jaata hai ya 1 se?" aur "`k` kitna bada ho sakta hai?". Pehla formula me ek `− 1` tay karta hai. Doosra solution ke har number ka type tay karta hai.

Statement ko uske **key parts** me todte hain:

- Letters saare **alag** hain. Sirf letters ka **set** maayne rakhta hai, input me unka kram nahi.
- Jo list hum sochte hain usme saari `n!` arrangements hain, **dictionary order** me.
- Ginti **1** se shuru hoti hai: `k = 1` sorted word hai, `k = n!` ulta sorted word.
- `k` `20!` jitna bada ho sakta hai, lagbhag `2.4 · 10^18`. Ye signed 64-bit integer me fit hota hai, jo lagbhag `9.2 · 10^18` tak jaata hai.
- `10^4` tak sawaal hain, to har ek tez hona chahiye.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
string kthArrangement(string pool, long long k, const vector<long long>& fact) {
    // base case: no letters left: return ""
    // m letters left: each first letter starts a block of (m - 1)! words
    // idx = which block holds word k
    // return pool[idx] + the right word of the other letters
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**`pool` ke letters ki arrangements me se word number `k` lautao.**" Pehli call `kthArrangement(sorted(s), k, fact)` hai.

### Input ke baare me sawaal

- Kya input me letters sorted hain? **Nahi.** Hum unhe khud sort karte hain.
- Kya ek word ke andar koi letter repeat ho sakta hai? **Nahi.** Ek word ke saare letters alag hain.
- Kya `k` `n!` se bada ho sakta hai? **Nahi.** Ye hamesha 1 aur `n!` ke beech hai.
- Kya `k` ek `int` me fit hota hai? **Nahi.** C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt` lo.
- Kitne sawaal? **`10^4` tak**, har ek me 20 tak letters.

### Output ke baare me sawaal

- Har sawaal ke liye ek line? **Haan.**
- Kya word me saare letters hain? **Haan**, har ek theek ek baar.
- Kya `k = 1` ka jawab sorted word hai? **Haan.**
- Kya do sawaalon ka same jawab ho sakta hai? **Haan**: `abc 4` aur `bca 4` dono `bca` dete hain.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ka jawab haath se nikaalo, phir poochho ki program sab list kiye bina use kaise dhoondh sakta hai.

```text
abcd, k = 9   ->  bcad
```

**Kyun ye example?** Chaar letters ki 24 arrangements hain, haath se likhne layak kam, par pattern dekhne layak kaafi. Unhe pehle letter ke hisaab se chaar columns me likho:

```text
 a...        b...        c...        d...
 1 abcd      7 bacd     13 cabd     19 dabc
 2 abdc      8 badc     14 cadb     20 dacb
 3 acbd      9 bcad     15 cbad     21 dbac
 4 acdb     10 bcda     16 cbda     22 dbca
 5 adbc     11 bdac     17 cdab     23 dcab
 6 adcb     12 bdca     18 cdba     24 dcba
```

Har column me `3! = 6` words hain: pehla letter tay hone ke baad baaki teen `3!` tareekon se rakhe ja sakte hain. Word 9 doosre column me hai, to `b` se shuru hota hai. Us column ke andar ye 3rd word hai, aur column bas `a c d` ki arrangements hai jinke aage `b` laga hai. To hume `a c d` ki 3rd arrangement chahiye, jo `cad` hai. Jawab: `bcad`.

```text
abc, k = 4   ->  bca
```

**Kyun ye example?** Ye pehla sample hai aur har frame trace karne layak chhota. `2! = 2` ke blocks: words 1 aur 2 `a` se shuru hote hain, words 3 aur 4 `b` se. Word 4 apne block ka **aakhri** word hai, ek border case jahan off-by-one agle block me khisak jaata.

```text
abcdefgh, k = 20000   ->  dhfebagc
```

**Kyun ye example?** Ye doosra sample hai: haath se aaram se list karne ke liye bahut bada (40320 words), to hume block niyam par bharosa karna padta hai. Aur ye dikhata hai ki har level par blocks chhote hote jaate hain: `7! = 5040`, phir `6! = 720`, phir `5! = 120`, aur aise hi.

Kuch observations:

- `m` letters ke saath arrangements `m` **blocks** me bant jaati hain, har ek me `(m − 1)!` words, har pehle letter ke liye ek block, aur blocks sorted letters ke kram me aate hain.
- Block ke andar words **baaki** letters ki arrangements hain, unke apne dictionary order me. Ye **wahi samasya** hai, ek letter chhoti.
- Word `k` waala block number `(k − 1) / (m − 1)!` hai, blocks ko 0 se gin kar. `− 1` 1-based `k` ko 0-based position me badalta hai, taaki block ka aakhri word agle block me na gire.
- Block ke andar position `k − idx · (m − 1)!` hai, phir se 1-based.

### Brute force

Sabse seedha idea: sorted word se shuru karo, jo word 1 hai, aur `k − 1` baar agli arrangement par jao. C++ me ye `next_permutation` par ek loop hai; Python me sorted letters ka `itertools.permutations` arrangements dictionary order me deta hai, aur hum `k`-vi tak skip kar sakte hain.

```cpp
sort(s.begin(), s.end());
for (long long step = 1; step < k; step++) next_permutation(s.begin(), s.end());
```

Ye sahi hai, aur `n ≤ 8` ke liye theek hai: zyada se zyada 40320 kadam. Par `k` `2.4 · 10^18` ho sakta hai. Ek second me ek arab kadam ke saath bhi ek sawaal ke liye ye lagbhag 77 saal hai. Hume chalne ki jagah jawab par **koodna** hai.

### Optimal

Upar ki table ke columns hi poora idea hain. Chalo ise recursion ki tarah bolte hain.

- **Vaada.** `kth(pool, k)` `pool` ke sorted letters ki arrangements me se word number `k` lautata hai.
- **Base case.** `pool` khaali hai. Kisi letter ki nahi waali theek ek arrangement hai: khaali word. `""` lautao.
- **Block chuno.** `m` letters ke saath, `block = (m − 1)!` aur `idx = (k − 1) / block`. Pehla letter `pool[idx]` hai.
- **Bharosa.** Jawab `pool[idx]` hai jiske baad baaki letters ka word number `k − idx · block` aata hai. `pool[idx]` hatao, baaki ko sorted kram me rakh kar, aur use dhoondhne ke liye `kth` par bharosa karo.

```python
def kth_arrangement(pool, k, fact):
    m = len(pool)
    if m == 0:
        return ""
    block = fact[m - 1]
    idx = (k - 1) // block
    first = pool[idx]
    rest = pool[:idx] + pool[idx + 1:]
    return first + kth_arrangement(rest, k - idx * block, fact)
```

Ye sahi kyun hai? Dictionary order me words pehle unke pehle letter se sort hote hain. `pool[0]` se shuru hone waale saare words pehle aate hain, phir `pool[1]` waale saare, aur aise hi. Har group me theek `(m − 1)!` words hain. To words `1 … block` group 0 me hain, words `block + 1 … 2 · block` group 1 me, aur word `k` group `(k − 1) / block` me. Group ke andar saare words ka pehla letter same hai, to unke beech dictionary order baaki word se tay hota hai: group theek baaki letters ki arrangements ki sorted list hai, aage ek letter ke saath. Recursion unme se sahi wala dhoondhta hai. Base case sahi hai kyunki khaali pool ka theek ek word hai, aur use milne waala akela `k` 1 hai.

Chalo pehle sample ke pehle sawaal par haath se chalate hain, `pool = a b c`, `k = 4`:

```text
kth([a, b, c], 4)   m = 3, block = 2! = 2, idx = (4 - 1) / 2 = 1  -> 'b'
  kth([a, c], 4 - 1*2 = 2)   m = 2, block = 1! = 1, idx = (2 - 1) / 1 = 1  -> 'c'
    kth([a], 2 - 1*1 = 1)    m = 1, block = 0! = 1, idx = 0  -> 'a'
      kth([], 1)             base case: ""
    returns "a"
  returns "ca"
returns "bca"
```

Ab frames kadam dar kadam:

1. `kth([a, b, c], 4)`: teen letters, 2 ke blocks. Words 1 aur 2 `a` se shuru hote hain, words 3 aur 4 `b` se. `(4 − 1) / 2 = 1`, to block 1: letter `b`. Block 1 ke andar, word 4 word `4 − 2 = 2` hai.
2. `kth([a, c], 2)`: do letters, 1 ke blocks. `(2 − 1) / 1 = 1`: letter `c`. Andar, word `2 − 1 = 1`.
3. `kth([a], 1)`: ek letter, `0! = 1` ka block. `idx = 0`: letter `a`. Andar, word 1.
4. `kth([], 1)`: base case `""` lautata hai.
5. Wapas upar aate hue, har frame apna letter aage lagata hai: `"a"`, phir `"ca"`, phir `"bca"`.

Doosra sawaal, `cab` aur `k = 6`, sort hokar `a b c` banta hai aur aise chalta hai: `(6 − 1) / 2 = 2` se `c` aur `k = 2`; phir `(2 − 1) / 1 = 1` se `b` aur `k = 1`; phir `a`. Jawab `cba`, aakhri word, jaisa hona chahiye.

> **Note:** `k = 4` ko `− 1` ke bina try karo: `4 / 2 = 2` `c` chunta hai, galat block. Word 4 block 1 ka **aakhri** word hai, aur `4 / 2` use block 2 me dhakel deta hai. `− 1` hi borders ko sahi rakhta hai. 0-based ginti, `k − 1`, ke saath block `i` positions `i · block … i · block + block − 1` rakhta hai, aur seedha bhaag block dhoondh leta hai.

Ab doosra sample, `abcdefgh` aur `k = 20000`, jahan har level par blocks chhote hote hain:

```text
pool          m  block  k      idx = (k - 1) / block   letter   new k
abcdefgh      8  5040   20000  3                       d        20000 - 15120 = 4880
abcefgh       7  720    4880   6                       h        4880 - 4320 = 560
abcefg        6  120    560    4                       f        560 - 480 = 80
abceg         5  24     80     3                       e        80 - 72 = 8
abcg          4  6      8      1                       b        8 - 6 = 2
acg           3  2      2      0                       a        2
cg            2  1      2      1                       g        1
c             1  1      1      0                       c        1
```

Jawab `dhfebagc` hai, expected output. Row 2 dekho: `d` hatne ke baad pool `a b c e f g h` hai, aur `idx = 6` `h` hai, **jo bacha hai uska** 7th letter, original word ka nahi. Isi wajah se pool ko chuna hua letter khona chahiye aur sorted rehna chahiye.

Pehla example, `abcd` aur `k = 9`, bhi frame dar frame karte hain, aur stack ko neeche jaate aur wapas upar aate dekhte hain. Har line ek frame hai; right ka arrow batata hai ki frame kya lautata hai.

```text
frame 1: kth([a, b, c, d], 9)  block 6, idx (9 - 1) / 6 = 1, letter b, next k 9 - 6 = 3   -> "bcad"
frame 2: kth([a, c, d], 3)     block 2, idx (3 - 1) / 2 = 1, letter c, next k 3 - 2 = 1   -> "cad"
frame 3: kth([a, d], 1)        block 1, idx (1 - 1) / 1 = 0, letter a, next k 1          -> "ad"
frame 4: kth([d], 1)           block 1, idx 0, letter d, next k 1                        -> "d"
frame 5: kth([], 1)            base case                                                 -> ""
```

**Neeche** jaate hue, har frame ek letter tay karta hai aur agle frame ko ek chhota sawaal deta hai. **Upar** aate hue, ab kuch tay nahi hota: har frame bas apna letter wapas mile word ke aage chipkata hai. 24 words ki table se milao: frame 1 ne column `b` chuna, jisme words 7 se 12 hain; frame 2 ne us column ke andar words `bc..` chune, jo words 9 aur 10 hain; frame 3 ne un dono me se pehla chuna. Har frame sambhav positions ki **range chhoti karta hai**, `m` guna, jab tak ek word na bache.

Ye range chhoti karne ka nazariya apne code ko jaanchne ka achha tareeka hai. Har frame par jawab word `block` lagaataar positions ki kisi range me hona chahiye, aur range me original `k` hona chahiye. Frame 1 me range 7 se 12 hai; frame 2 me 9 se 10; frame 3 me 9 se 9. Agar kabhi tum aisi range nikaalo jisme `k` nahi hai, to tumhare bhaag me off-by-one hai.

Samples ke alawa is solution ko **test** kaise karein? Chhote words ke liye brute force ek perfect checker hai: 6 letters tak ke har word aur 1 se `n!` tak **har** `k` ke liye dono jawab milao. Ye sirf `1 + 2 + 6 + 24 + 120 + 720 = 873` sawaal hain, aur ye har block border try karta hai. Ek doosra, bahut mazboot test brute force ke bina hi hai: 20 letters ke liye `k = 1`, `k = 20!` aur `19!` ke paas kuch `k` poochho. Jawab sorted word, ulta word, aur `a` ya `b` se shuru hone waale words hone chahiye jinka baaki lagbhag sorted ya lagbhag ulta ho. Agar inme se koi galat dikhe, to factorials overflow ho gaye hain.

Saari `idx` values ek saath dekhne ka ek sundar tareeka hai. `k − 1` ko **factorial number system** me likho: `20000 − 1 = 19999 = 3 · 7! + 6 · 6! + 4 · 5! + 3 · 4! + 1 · 3! + 0 · 2! + 1 · 1! + 0 · 0!`. Digits `3 6 4 3 1 0 1 0` theek `idx` column hain. Jagah `j` ka har digit zyada se zyada `j` hai, jaise ek normal decimal digit zyada se zyada 9 hota hai. To `k`-vi arrangement aur `k − 1` ke factorial digits ek hi cheez ko do tareeke se likhna hai. Aur sabse bada `k`, `n!`, `k − 1 = n! − 1` deta hai, jiske digits `n − 1, n − 2, …, 1, 0` hain: hamesha bacha hua aakhri letter, jo ulta sorted word hai.

Recursion kitna gehra hai? Har letter ke liye ek frame plus base case: zyada se zyada 21 frames. Ye har language me bahut chhota hai, to kisi stack setting ki zaroorat nahi.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: `− 1` bhool jaana.** `idx = k // block` ke saath code `k` ko aise maanta hai jaise wo 0 se gina gaya ho. `abc, 4` ke liye ye block 2, `c`, phir `a`, phir `b` chunta hai: `cab`, jo word 5 hai. `abc, 6` ke liye `6 // 2 = 3`, aur `pool[3]` hai hi nahi: program crash karta hai ya kachra print karta hai. **Sabak: jab samasya 1 se ginti kare aur tumhare blocks 0 se, to ek baar badlo, `k − 1` se, wahin jahan bhaag karte ho.**

**Galat mod 2: `int` factorials.**

```java
int[] fact = new int[21];
for (int i = 1; i <= 20; i++) fact[i] = fact[i - 1] * i;
```

`12! = 479001600` abhi bhi `int` me fit hota hai, par `13! = 6227020800` nahi, aur ye chupchaap ghoom kar `1932053504` ban jaata hai. Aur `17!` to negative bhi aata hai. 13 ya zyada letters ke saath blocks ka size galat hai, aur `idx` pool ke bahar gir sakta hai, to Java exception phenkta hai. **Sabak: sabse badi value pehle nikaalo. `20!` lagbhag `2.4 · 10^18` hai; ise Java me `long` aur C++ aur C me `long long` chahiye, aur JavaScript me `2^53` ke upar `double` bhi exact nahi, isliye hum `BigInt` lete hain.**

**Galat mod 3: letter ko tez tareeke se hatana.** `pool[idx]` hatane ke liye koi aakhri letter ko uski jagah rakh deta hai aur aakhir chhod deta hai, ek aam O(1) trick:

```cpp
pool[idx] = pool[m - 1];
pool.pop_back();
```

`abcd, 9` ke liye pehla kadam `b` chunta hai aur `a d c` chhodta hai: ab sorted nahi. Agla kadam sorted baaki ka 2nd letter, `c`, chahta hai, par `d` paata hai, aur jawab `bcad` ki jagah `bdac` ban jaata hai. **Sabak: block niyam sorted kram ki position use karta hai. Hatane me kram bana rehna chahiye: `erase`, `substring`, `slice`, ya `memmove`.**

**Galat mod 4: `k − 1` baar kadam chalna.** Ye brute force hai: sahi aur bekaar. `k = 2 · 10^18` waale sawaal par ye dashakon tak chalega. **Sabak: jab input me koi number `10^18` ho sakta hai, to us tak ginne waala har loop galat hai, chahe har kadam kitna bhi tez ho.**

**Galat mod 5: naya `k` `k % block` ki tarah.** Ye bhaag ka natural saathi lagta hai, aur zyaadatar sahi hai. Par block ke aakhri word par ye toot jaata hai. `abc, 4` ke liye: `4 % 2 = 0`, aur agle frame se `a c` ka word 0 maanga jaata hai, jo hai hi nahi. `k − 1` ke saath jodi kaam karti hai: `(k − 1) / block` block hai, aur `(k − 1) % block` uske andar ki **0-based** position, to agla `k` `(k − 1) % block + 1` hai. Ye theek `k − idx · block` hai. **Sabak: har variable ke liye ek ginti system rakho. Ya to 0-based position poore neeche tak le jao (aur base case 0 maanta hai), ya 1-based `k` (aur base case 1 maanta hai). Ek formula ke andar dono milana hi bugs ka ghar hai.**

Bahut log 0-based version zyada pasand karte hain, kyunki tab bilkul pehli call ke alawa kahin `− 1` nahi chahiye:

```python
def kth0(pool, pos, fact):
    if not pool:
        return ""
    block = fact[len(pool) - 1]
    idx, pos = divmod(pos, block)
    return pool[idx] + kth0(pool[:idx] + pool[idx + 1:], pos, fact)

answer = kth0(sorted(s), k - 1, fact)
```

Dono theek hain. Zaroori baat ye hai ki ek baar tay karo aur usi par tike raho.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya pehli call se pehle har word ke letters **sort** karte hain? Haan.
- Kya factorials ek baar banaye gaye hain, `fact[0] = 1` se `fact[20]` tak, 64-bit me? Haan.
- Kya base case khaali pool hai, jo khaali word lautata hai? Haan.
- Kya ye `idx = (k − 1) / block` hai, `− 1` ke saath? Haan.
- Kya naya `k` `k − idx · block` ke barabar hai, abhi bhi 1-based? Haan.
- Kya letter hatane par pool sorted rehta hai? Haan.
- Kya `k` 64-bit number ki tarah padha jaata hai (JavaScript me `BigInt`)? Haan.
- Kya har sawaal ke liye ek line print karte hain, aur letter dar letter print karne ki jagah pehle poora output banate hain? Haan: `10^4` sawaalon ke saath ek bada write kaafi tez hai.

Kuch language notes. C++ me `pool` **by value** jaata hai, to har frame ko apni copy milti hai aur `erase` caller ko nahi chhedta; 20 letters ke saath copies sasti hain. Dhyan do ki `idx * block` ek `long long` product hai kyunki `block` `long long` hai. Java me hum baaki ko `pool.substring(0, idx) + pool.substring(idx + 1)` se banate hain aur `k` ko `in.nextLong()` se padhte hain. C me hum jawab letter dar letter `res` me likhte hain aur letter `memmove` se hatate hain, jo tail ko ek jagah left khiska kar kram bachata hai; recursion agli seat ke liye `res + 1` bhejta hai. JavaScript me `k` aur factorials `BigInt`s hain (`1n`, `BigInt(i)`), aur hum sirf chhote `idx` ko `Number(...)` se normal number me badalte hain. Python me integers kabhi overflow nahi hote, to akela jaal `− 1` hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam dar kadam dekhte hain: har frame wo block chunta hai jisme word `k` hai, aur base case khaali word lautata hai taaki letters kram se upar aayein.

[[visual:kth-arrangement-dry-run]]

### Time complexity kya hai?

Har sawaal `n + 1` calls karta hai. Har call ek bhaag karti hai aur zyada se zyada `n` letters ke pool se ek letter hatati hai, jiski keemat `O(n)` hai. To ek sawaal ki keemat `O(n²)` hai, `n = 20` ke liye zyada se zyada lagbhag 400 kadam, aur saare `10^4` sawaal milkar kuch million kadam lete hain. Time complexity `O(t · n²)` hai, jabki kadam chalne me har sawaal `O(k · n)` hai, jo `10^19` kadam ho sakta hai.

### Space complexity kya hai?

Stack zyada se zyada `n + 1 = 21` frames hai, aur har frame zyada se zyada `n` letters ka pool rakhta hai: simple version me `O(n²)`, aur `O(n)` agar pool share karke wahin badla jaaye, jaise C code me. Factorial table me 21 numbers hain.

### Dilchasp observations

- `k`-vi arrangement bhes badla hua factorial number system hai: base `(m − 1)!, …, 1!, 0!` me `k − 1` ke digits hi block indices hain.
- Wahi block idea bina list kiye kai sawaalon ka jawab deta hai: `k`-va word kaunsa hai, diye gaye word ka rank kya hai (agli problem, bilkul ulta), kisi prefix se kitne words shuru hote hain (`(n − len)!`).
- Pehla letter sirf har `(n − 1)!` words par badalta hai, aakhri letters har kadam par. Isliye word list ek odometer jaisi dikhti hai, jisme sabse left ka pahiya sabse dheere ghoomta hai.
- Sirf base case jaanta hai ki word poora hua; baaki har frame wapas aaye hue ke aage ek letter jodta hai. Ye "wapas upar aate hue banao" waala recursion hai, jaise `first + rest` lautana.
- Agar letters repeat ho sakte, to blocks ke size alag hote (`(m − 1)!` ki jagah multinomials), aur tum alag letters par chalte, block sizes ghatate hue jab tak `k` fit na ho.
- Jawab sirf **sorted** letters aur `k` par tika hai. To same letters ke set aur same `k` waale do sawaal hamesha same word paate hain, letters chahe kisi bhi kram me aaye hon. Hamare tests ise use karte hain: kuch letters ulte ya shuffle karke dete hain.
- Contests me kaam aane waala size check: `10! = 3628800` sabse bada factorial hai jise brute force jaldi chal sakta hai, aur `20!` sabse bada jo signed 64 bits me fit hota hai (`21!` lagbhag `5.1 · 10^19` hai, bahut bada). Jab `n ≤ 20` ke saath bahut bada `k` dikhe, turant factorial blocks socho.

### Aam galtiyan

- Bhaag me `k − 1` ki jagah `k` use karna.
- Factorials `int` me, ya `k` ko `int` ki tarah padhna.
- JavaScript me normal numbers use karna: `20!` `double` ki tarah exact nahi.
- Input word ke letters pehle sort na karna.
- Chuna hua letter aise hatana jo sorted kram tod de.
- Naya `k` `k % block` lena: block ke aakhri word ke liye ye `block` ki jagah 0 deta hai. Surakshit roop `k − idx · block` hai.
- Block size ki tarah `fact[m − 1]` ki jagah `fact[m]` nikaalna.

### Hamare tests kaunse edge cases check karte hain

Ek letter; do letters dono tarah; kai `n` ke liye `k = 1` aur `k = n!`; blocks ke borders, `m · (n − 1)!` aur `m · (n − 1)! + 1`; galat kram me ya ulte diye letters; 13 letters ke saath `k = 13!` aur `k = 12! + 1`, jahan `int` overflow hota hai; 20 letters ke saath `k = 20!`, `k = 19!` aur `k = 19! + 1`; `k = 10^18` aur `2 · 10^18`, jahan kadam chalna bekaar hai; aur `10^4` sawaalon waali files, har sawaal me 20 letters.

### Interview follow-ups

- "Ek word diya hai, uska **rank** `k` dhoondho." Process ulta karo: har position par gino ki kitne chhote letters abhi unused hain aur block size se guna karo. Ye is chapter ki agli problem hai.
- "Letters **repeat ho sakte hain**." Tab har alag pehle letter ke liye blocks ka size `(m − 1)! / (c1! · c2! · …)` hai; alag letters par chalo aur ghatao.
- "`n = 100` items ki `k`-vi arrangement dhoondho." `100!` 64 bits me fit nahi hota. Par tum factorials ko kisi bhi sambhav `k` se upar ki value par rok sakte ho (jaise `2 · 10^18`), kyunki `k` se bada block hamesha `idx = 0` ka matlab hai.
- "`k`-vi se `(k + 9)`-vi arrangements print karo." Blocks se `k`-vi dhoondho, phir next permutation se 9 kadam chalo.
- "Bina recursion ke karo." Wahi loop: har position ke liye bhaag, chuno, hatao, ghatao.
- "**Same** 20 letters par `10^5` sawaalon ka jawab do." Har sawaal par kuch nahi badalta, par tum factorial table aur sorted letters ek baar rakh sakte ho. Agar letters `10^5` tak lambe hote, to array ke beech se hatana bahut mehnga padta, aur tumhe aisa structure chahiye hota jo `idx`-va unused letter jaldi dhoondhe aur hataye (Fenwick tree, course me aage).
- "Kya book me word `w` word `v` se pehle hai?" Koi search nahi chahiye: bas dono words ko strings ki tarah compare karo. Dictionary order string order hai.

**Reflection ek naye idea ko purane se jodta hai: jaise kisi number ke digits batate hain ki wo kaunse sau, kaunse das aur kaunse ek me hai, waise hi `k − 1` ke factorial digits batate hain ki arrangement kaunse block, kaunse sub-block aur kaunse word me hai, to hume words list karne ki kabhi zaroorat hi nahi.**
