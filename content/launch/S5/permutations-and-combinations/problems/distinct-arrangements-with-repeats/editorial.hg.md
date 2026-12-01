## Samasya

**Meena ke paas letter tiles hain, aur kuch tiles par same letter hai. Uski saari tiles use karne waala har alag word dictionary order me print karo, aur phir alag words ki ginti. Ise sorted tiles par ek recursive function `buildArrangements(a, used, cur, out)` se likho.**

```text
Input        Output
aab          aab
             aba
             baa
             3
```

Teen tiles `a a b` ko ek line me `3! = 6` tareekon se rakha ja sakta hai. Par dono `a` tiles ek jaisi dikhti hain, to wo 6 lines sirf 3 alag words banati hain. Har word hum ek baar print karte hain, dictionary order me, aur phir ginti 3.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me sabse pehle poochho "kya do barabar letters ek hi cheez hain ya do alag cheezein?" Yahan tiles alag objects hain, par print hum unse bane **words** karte hain. Wahi ek line poori samasya tay karti hai.

Statement ko uske **key parts** me todte hain:

- Hum har baar **saari** tiles use karte hain. Ek word me theek `n` letters hote hain.
- Same letter waali do tiles **aapas me badli ja sakti hain**: unhe swap karne se **wahi** word banta hai.
- Har **alag** word hum **ek baar** print karte hain.
- Words **dictionary order** me hain.
- Aakhri line alag words ki **ginti** hai.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
void buildArrangements(const string& a, vector<bool>& used, string& cur, vector<string>& out) {
    // base case: cur has all n letters: save it
    // loop i over the tiles: which tile goes into the next seat?
    //   a used tile cannot go again
    //   an equal tile whose left copy is still free would repeat words: skip it
    //   mark, push a[i], recurse, pop, unmark
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**`cur` ko free tiles se poora karne ka har alag tareeka save karo, dictionary order me.**" Pehli call `buildArrangements(a, all false, "", out)` hai.

### Input ke baare me sawaal

- Kya letters repeat ho sakte hain? **Haan.** Yahi samasya ka dil hai.
- Kya word sorted hai? **Nahi.** Tiles hum khud sort karte hain.
- Kya har letter same ho sakta hai? **Haan.** Tab ek hi word hai.
- Word kitna lamba hai? **Zyada se zyada 9.** To `n!` zyada se zyada 362,880 hai.
- Kya output bahut bada ho sakta hai? **Nahi.** Statement vaada karta hai ki zyada se zyada 70000 alag words hain.

### Output ke baare me sawaal

- Kya barabar words ek baar print hote hain? **Haan**, ek baar.
- Kya input word khud hamesha list me hota hai? **Haan**: wo saari tiles use karta hai.
- Kya ginti `n!` hai? **Sirf** tab jab saare letters alag hon. Repeats ke saath ye chhoti hai.
- Pehli line kya hai? **Sorted word**, sabse chhoti arrangement.
- Aakhri word kya hai? **Ulta kiya hua sorted word**, sabse badi arrangement.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ke words haath se likho, phir poochho ki program har word theek ek baar kaise bana sakta hai.

```text
s = aab   ->  aab / aba / baa / count 3
```

**Kyun ye example?** Ye pehla sample hai aur repeat waala sabse chhota case. Tiles ke 6 order hain par words sirf 3. Har word theek 2 orders se banta hai: ek jisme pehli `a` tile left me hai, aur ek jisme doosri `a` tile left me hai.

```text
s = toot  ->  sorted oott  ->  oott / otot / otto / toot / toto / ttoo / count 6
```

**Kyun ye example?** Do letters repeat hote hain, har ek do baar. Har word tiles ke `2! · 2! = 4` orders se banta hai, to ginti `4! / 4 = 6` hai. Input sorted nahi hai, jo yaad dilata hai ki pehle sort karo.

```text
s = aaaaaa  ->  aaaaaa / count 1
```

**Kyun ye example?** Saari tiles barabar hain. `6! = 720` order hain, aur har ek wahi word hai. Achha method use ek baar dhoondhe aur baaki 719 me na bhatke.

Kuch observations:

- Alag words ki ginti **multinomial** `n! / (c1! · c2! · …)` hai, jahan `c1, c2, …` batate hain ki har letter kitni baar aata hai. `n!` tiles ke orders ginta hai; har word `c1! · c2! · …` baar gina jaata hai, barabar tiles ko aapas me pherne ke har tareeke ke liye ek baar.
- Word is se tay hota hai ki har seat me **kaunsa letter** baitha hai. Us letter ki **kaunsi copy** wahan baithi, isse farak nahi padta.
- To agar hum copies ke liye ek niyam tay kar dein, jaise "**barabar tiles word me hamesha left se right aati hain**", to har word ko banane ka theek ek tareeka bachta hai.
- Sort karne ke baad barabar tiles **saath-saath** baithti hain, to "mujhse theek pehle waali copy" seedha `a[i − 1]` hai.

### Brute force

Sabse seedha idea: tiles ke saare `n!` order banao, har ek ko word banao, aur words ko ek **set** me daalo. Set har word ki ek copy rakhta hai, to repeats mil jaate hain. Phir set sort karke print karo.

```python
from itertools import permutations

words = sorted(set("".join(p) for p in permutations(s)))
for w in words:
    print(w)
print(len(words))
```

Ye sahi hai. `n ≤ 9` ke saath ye time me chal bhi jaata hai: `9! = 362,880` orders. Par socho ye `aaaaaaaaa` ke saath kya karta hai: 362,880 lines banata hai, har ek word `aaaaaaaaa`, aur phir 362,879 phenk deta hai. Ye poora set memory me bhi rakhta hai aur aakhir me sort maangta hai. Is samasya ka asli sabak hai ki **repeat kabhi banao hi mat**, to chalo wo seekhte hain.

Speed par ek baat: in limits par koi bhi method fail hone layak dheema nahi ho sakta, kyunki output khud 70000 lines tak simit hai. Tests **sahi hone** ke baare me hain: repeats, khoye words, kram aur ginti. Jo method hum banayenge wo tab bhi kaam karta rehta hai jab words print nahi balki use hote hain, jaise kisi badi search ke andar.

### Optimal

Lesson waali `used[]` array ke saath seedhi permutation search se shuru karo. Har level **agli seat** bharta hai. Loop us seat me har free tile try karta hai:

```python
def build(cur):
    if len(cur) == n:
        save(cur)
        return
    for i in range(n):
        if used[i]:
            continue
        used[i] = True
        cur.append(a[i])
        build(cur)
        cur.pop()
        used[i] = False
```

`a a b` par (dono `a` tiles ko `a0` aur `a1` kaho) is tree me 6 leaves hain:

```text
                         [ ]
           a0 /           | a1            \ b
          [a]            [a]              [b]
       a1 / \ b       a0 / \ b         a0 / \ a1
     [aa]  [ab]     [aa]  [ab]       [ba]  [ba]
      |b    |a1      |b    |a0        |a1   |a0
    aab    aba     aab    aba        baa   baa
```

Har word **do baar** aata hai. Dekho repeats kahan shuru hote hain: upar, `a0` aur `a1` dono seat 0 me try hote hain, aur unke neeche ke do subtrees ek doosre ki parchhai hain. Neeche right me, `b` ke neeche, `a0` aur `a1` dono seat 1 me try hote hain. Repeat **tab paida hota hai jab do barabar tiles ek hi seat me try hoti hain**.

To hum ek niyam jodte hain: **barabar tiles word me left se right aani chahiye.** Tile `a1` tabhi rakhi ja sakti hai jab `a0` pehle se word me ho. Code me, sorted tiles ke saath:

```python
if i > 0 and a[i] == a[i - 1] and not used[i - 1]:
    continue
```

Ise shabdon me padho: "agar mujhse theek pehle waali tile par same letter hai aur wo abhi **free** hai, to mujhe abhi ijaazat nahi; mera left judwa pehle jaayega".

Ye **har word theek ek baar** kyun deta hai? Koi bhi word lo, jaise `aba`. Word me letter `a` do baar aata hai: seat 0 aur seat 2 me. Niyam maan kar use banane ka theek ek tareeka hai: word ka pehla `a` tile `a0` use karta hai, doosra `a` tile `a1`. Koi aur choice `a1` ko `a0` se pehle rakhti hai, jo niyam mana karta hai. To har word ka tree me **ek** allowed raasta hai: kabhi zero nahi, kabhi do nahi.

Check ko `used[i − 1]` kyun chahiye? Kyunki sirf "mujhse pehle waali tile ke barabar" skip ki wajah nahi hai. Jab `a0` pehle se word me hai, to `a1` `a` ki **agli copy** hai, aur use ijaazat milni chahiye: isi tarah `aab` ko uska doosra `a` milta hai. Sirf jab `a0` abhi free ho, tab `a1` ko rakhna line todna hai.

Words bina aakhri sort ke **dictionary order** me kyun hain? Ek seat dekho. Niyam se, kisi letter ki jo copies use ho chuki hain wo hamesha apne run ki sabse left waali hoti hain. To kisi letter ki free copies me se sirf **pehli** free copy check paas karti hai; baad ki har free copy ka left judwa free hai aur wo skip hoti hai. Matlab is seat me har **alag** letter **ek baar** try hota hai, aur kyunki tiles sorted hain aur `i` badhta hai, letters **badhte** kram me try hote hain. Is seat me chhote letter waala har word bade letter waale kisi bhi word se pehle poora hota hai. Ise seat dar seat lagao: yahi dictionary order hai.

Ye raha poora function, plan ke chaar hisson ke saath:

- **Vaada.** `build(used, cur)` `cur` ko free tiles se poora karne ka har alag tareeka save karta hai, dictionary order me.
- **Base case.** `cur` me `n` letters hain: ye ek word hai. Save karo aur return karo.
- **Bharosa.** Har allowed tile ke liye: use mark karo, uska letter push karo, `build` par bharosa karo ki wo `cur + a[i]` se shuru hone waala har word poora karega, phir pop aur unmark karo.
- **Skip.** Used tile skip hoti hai. Jis barabar tile ka left judwa free hai, wo skip hoti hai.

```python
def build_arrangements(a, used, cur, out):
    if len(cur) == len(a):
        out.append("".join(cur))
        return
    for i in range(len(a)):
        if used[i]:
            continue
        if i > 0 and a[i] == a[i - 1] and not used[i - 1]:
            continue
        used[i] = True
        cur.append(a[i])
        build_arrangements(a, used, cur, out)
        cur.pop()
        used[i] = False
```

Chalo pehle sample par haath se chalate hain, sorted `a = a a b` (tiles 0, 1, 2), saari tiles free aur `cur = []` se shuru. Ye raha poora tree jo ye dekhta hai:

```text
build  cur = []
├── i=0 (a): build  cur = [a]          used = T F F
│   ├── i=0: used, continue
│   ├── i=1 (a): a[1] == a[0] but tile 0 is used: allowed
│   │   build  cur = [a, a]             used = T T F
│   │   └── i=2 (b): build  cur = [a, a, b]   full: save "aab"
│   └── i=2 (b): build  cur = [a, b]    used = T F T
│       └── i=1 (a): tile 0 is used: allowed
│           build  cur = [a, b, a]      full: save "aba"
├── i=1 (a): a[1] == a[0] and tile 0 is free: skip
└── i=2 (b): build  cur = [b]           used = F F T
    ├── i=0 (a): build  cur = [b, a]    used = T F T
    │   └── i=1 (a): tile 0 is used: allowed
    │       build  cur = [b, a, a]      full: save "baa"
    └── i=1 (a): a[1] == a[0] and tile 0 is free: skip
```

Ab frames kadam dar kadam:

1. Pehli call ko seat 0 bharni hai. `i = 0`: tile 0 free hai aur uska koi left judwa nahi. Mark karo, `a` push karo, call karo.
2. Seat 1. `i = 0` used hai. `i = 1`: iska letter tile 0 ke barabar hai, par tile 0 **used** hai, to tile 1 `a` ki agli copy hai. Allowed. Mark, push, call.
3. Seat 2. Sirf tile 2 free hai. `b` push karo, call karo. `cur` bhar gaya: `aab` save karo. Return; caller `b` pop karta hai aur tile 2 unmark karta hai.
4. Seat 2 me wapas: aur tiles nahi. Return; doosra `a` pop, tile 1 unmark.
5. Seat 1 me wapas: `i = 2`, `b` push, call. Seat 2: tile 1 free hai, aur tile 0 used hai, to ye allowed hai. `aba` save karo.
6. Seat 0 par wapas. `i = 1`: tile 1 tile 0 ke barabar hai, aur tile 0 ab phir se **free** hai. Skip. Tile 1 ko pehle rakhne se `aab` aur `aba` doosri baar bante.
7. `i = 2`: `b` push. Seat 1 me tile 0 jaati hai, phir seat 2 me tile 1: `baa` save karo. Seat 1 me wapas, `i = 1`: tile 0 phir free hai, to skip.

Output `aab`, `aba`, `baa` hai, aur ginti 3. Search ne **9 calls** kiye. Bina skip ki seedhi search 16 calls karti hai aur 6 words save karti hai.

> **Note:** Step 2 aur step 6 ko milao. Dono tile 0 ke theek baad tile 1 dekhte hain, dono same letter ke saath. Step 2 me tile 0 **word me** hai, to tile 1 nayi copy hai aur use ijaazat milni chahiye. Step 6 me tile 0 **free** hai, to tile 1 apne judwe se aage koodegi aur use skip hona chahiye. Check ka `used[i − 1]` hissa theek yahi farak hai.

Doosre sample ke liye, `toot` sort hokar `o o t t`, wahi niyam `oott`, `otot`, `otto`, `toot`, `toto`, `ttoo` dete hain: **19** calls me 6 words. Seedhi search 65 calls aur 24 leaves banati hai. `aaaaaa` ke liye farak bahut bada hai: hamari search sirf **7** calls karti hai, seedha ek raaste par neeche chalti hai, jabki seedhi search wahi word 720 baar print karne ke liye 1957 calls karti hai.

`o o t t` (tiles 0 se 3) ke upar ke do levels ko paas se dekhte hain, kyunki wo skip ko ek saath do alag letters par kaam karte dikhate hain:

```text
seat 0:  i=0 (o) allowed    i=1 (o) skip: tile 0 free    i=2 (t) allowed    i=3 (t) skip: tile 2 free
after o, seat 1:  i=1 (o) allowed: tile 0 used    i=2 (t) allowed    i=3 (t) skip: tile 2 free
after t, seat 1:  i=0 (o) allowed    i=1 (o) skip: tile 0 free    i=3 (t) allowed: tile 2 used
```

Seat 0 me sirf do tiles paas hoti hain: pehla `o` aur pehla `t`. Ye har **alag letter** ke liye ek try hai, jo theek wahi hai jo hum chahte hain: word `o` se ya `t` se shuru hota hai, aur kuch nahi. `o` ke baad, seat 1 ke paas phir do alag letters try karne ko hain, `o` aur `t`, aur phir har ek ke liye theek ek tile paas hoti hai. `t` ke baad bhi yahi. To tree me upar 2 bachche hain, agle level par 2, aur aise hi, jab tak koi letter khatam na ho. `o` ke neeche ki leaves gino: baaki `o t t` ke `3! / 2! = 3` words hain; `t` ke neeche baaki `o o t` ke bhi 3. Milkar 6.

Isse ginti sahi hone ko dekhne ka doosra tareeka bhi milta hai. Maan lo `W(c)` letter counts `c` ke liye words ki ginti hai. Pehli seat har alag letter `x` ek baar leti hai, aur baaki word ek `x` kam waale counts par ek word hai. To `W(c)` alag letters `x` par `W(c − x)` ka jod hai. Ye theek hamare recursion ka aakaar hai: har alag letter ke liye ek branch. `o o t t` ke liye: `W(oott) = W(ott) + W(oot) = 3 + 3 = 6`.

Stack kitna gehra jaata hai? Har seat ke liye ek frame, plus save karne waala frame: zyada se zyada `n + 1 = 10` frames, har ek me sirf `i` aur kuch references. Ye har language ke liye bahut chhota hai, to yahan kisi khaas stack setting ki zaroorat nahi.

Ginti bhi check karte hain. Code me formula ki zaroorat nahi: ginti bas save hue words ki ginti hai. Par formula ek achha sanity check hai: `aab` ka `3! / 2! = 3`, `toot` ka `4! / (2! · 2!) = 6`, `banana` ka `6! / (3! · 2! · 1!) = 60`.

**Ek ajeeb judwa niyam.** Kuch log check ko `not used[i − 1]` ki jagah `used[i − 1]` se likhte hain:

```python
if i > 0 and a[i] == a[i - 1] and used[i - 1]:
    continue
```

Hairaani ki baat, ye bhi **sahi** hai. Ye ulta kram lagata hai: barabar tiles ko **right se left** aana padta hai. Har word ka phir bhi theek ek allowed raasta hai. Par ye kaafi **dheema** hai. Is niyam ke saath search aaram se `a0` ko seat 0 me rakh deti hai jab `a1` free hai, aur bahut neeche jaakar hi pata chalta hai ki `a1` ab kabhi rakhi nahi ja sakti, kyunki uska left judwa pehle se used hai. Un mare hue branches ki keemat time hai: `aaaaaa` ke liye ye 7 ki jagah 210 calls karta hai. `not used[i − 1]` ko pasand karo: ye galat branch ko uske bilkul pehle kadam par rok deta hai.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: koi skip nahi.** Code sort karta hai aur `used[]` use karta hai, par duplicate check nahi hai. `aab` ke liye ye `aab` do baar, `aba` do baar aur `baa` do baar print karta hai, aur ginti 6. **Sabak: `used[]` ek tile ko do baar use hone se rokta hai; ye do barabar tiles ko same word banane se nahi rokta. Ye do alag samasyaein hain.**

**Galat mod 2: `used` poochhe bina skip.**

```python
if i > 0 and a[i] == a[i - 1]:
    continue
```

Ye saaf dikhta hai, aur repeats hata bhi deta hai. Par ye step 2 me bhi tile 1 skip kar deta hai, jab tile 0 pehle se word me hai. To doosra `a` **kabhi** rakha nahi ja sakta. `aab` ke liye, har poore word ko uski zaroorat thi, to kuch bhi save nahi hota, aur ginti 0. **Sabak: duplicate tabhi duplicate hai jab uska judwa abhi free ho. Condition likhne se pehle use shabdon me bolo.**

**Galat mod 3: swap method.** Lesson ne permutations banane ka doosra tareeka dikhaya tha: tile `i` ko seat `pos` me swap karo, `pos + 1` par recurse karo, wapas swap karo. Har seat me ek chhote "seen" set ke saath, jo wahan pehle try ho chuke letter ko skip kare, ye har alag word theek ek baar print karta hai:

```cpp
set<char> seen;
for (int i = pos; i < n; i++) {
    if (seen.count(s[i])) continue;
    seen.insert(s[i]);
    swap(s[pos], s[i]);
    permuteBySwap(s, pos + 1, out);
    swap(s[pos], s[i]);
}
```

Par `abc` ke liye ye `abc acb bac bca cba cab` print karta hai: `swap(s[0], s[2])` ke baad tail `b a` hai, `a b` nahi, to `cba`, `cab` se pehle aata hai. **Sabak: swap method bachi hui tiles ka kram badal deta hai, isliye dictionary order nahi deta. Jab kram maayne rakhe, sorted tiles par `used[]` use karo.**

**Galat mod 4: `n!` se ginti.** Words sahi hain, par aakhri line `n!` print karti hai kyunki "`n` tiles `n!` tareekon se rakhi ja sakti hain". `aab` ke liye ye 6 print karta hai. **Sabak: `n!` tiles ke orders ginta hai. Repeats ke saath har letter ke liye `c!` se bhaag do, ya bas print ki hui lines gino.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya pehli call se pehle tiles **sort** karte hain? Haan.
- Kya base case "`cur` me `n` letters" hai, aur kya save ke baad **return** karta hai? Haan.
- Kya loop har baar `i = 0` se shuru hota hai (kisi `start` se nahi)? Haan: permutation koi bhi free tile kisi bhi seat me rakh sakta hai.
- Kya used tile sabse pehle skip hoti hai? Haan.
- Kya duplicate check `i > 0 && a[i] == a[i − 1] && !used[i − 1]` hai? Haan, `!` ke saath.
- Call ke baad kya hum **pop** aur **unmark** karte hain? Haan, har mark ka unmark hai.
- Kya words ke baad ginti print karte hain? Haan.

Kuch language notes. C++ me `used`, `cur` aur `out` reference se jaate hain, to poori search ek hi `cur` string share karti hai aur us par letters push aur pop karti hai; `out.push_back(cur)` word copy karta hai, jo hum chahte hain. Java me `cur` ek `StringBuilder` hai; hum `cur.setLength(cur.length() - 1)` se pop karte hain aur har poora word seedha output `StringBuilder` me jodte hain, aakhri line ke liye ek counter ke saath. C me `cur` ek `char` array hai jiski lambai `len` ki tarah neeche jaati hai, to call return hote hi "pop" apne aap ho jaata hai; hum sirf `used[i]` reset karte hain. Hum `stdout` ko ek bada buffer bhi dete hain, kyunki 70000 tak lines print hoti hain. Python aur JavaScript me `cur` ek list hai, aur base case par hum use string me join karte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam dar kadam dekhte hain: word bharne par har save, aur har us barabar tile ka skip jiska left judwa abhi free hai.

[[visual:arrangements-dry-run]]

### Time complexity kya hai?

Hamari search ki har call kisi word ka ek **alag prefix** hai: pehli kuch seats ke letters. Har alag prefix kam se kam ek word tak poora ho sakta hai, to har lambai ke liye unki ginti zyada se zyada `W` hai, jahan `W` alag words ki ginti hai. Isse zyada se zyada `(n + 1) · W` calls bante hain, aur har call `n` tiles par loop karti hai. To time complexity `O(n² · W)` hai. Practice me jab saare letters alag hon to ye `e · W` calls (har word par lagbhag 2.7) ke kareeb hai, aur jab letters bahut repeat hon to kaafi kam. `W ≤ 70000` aur `n ≤ 9` ke saath ye zyada se zyada kuch million kadam hain.

### Space complexity kya hai?

Stack zyada se zyada `n + 1` frames gehra hai, aur `used` aur `cur` me `n` entries hain: `O(n)`. Output `n` letters ke `W` words hai. Brute force ke ulat, hum kabhi saare `n!` orders ka set nahi rakhte.

### Dilchasp observations

- Ginti multinomial `n! / (c1! · c2! · …)` hai. Hamari search ise saabit karti hai: har word ek raasta hai, aur seedhi search ke paas har word ke `c1! · c2! · …` raaste the.
- Skip ka niyam wahi idea hai jo duplicates waale subsets me tha, doosri taraf se dekha hua. Wahan hum **ek hi level** par barabar value skip karte the (`i > start`). Yahan koi `start` nahi, to hum `used` array se poochhte hain: "kya mera judwa pehle se rakha ja chuka hai?"
- Sort karna do kaam karta hai: judwon ko saath-saath rakhta hai, taaki `a[i − 1]` judwa ho, aur loop se letters badhte kram me try karwata hai, taaki output muft me sorted ho.
- Pehla word sorted string hai aur aakhri ulti sorted string. Is chapter ki agli problems, `k`-vi arrangement aur rank, baakiyon ko banaye bina is list ke kisi bhi word par seedha kood jaati hain.
- Submit karne se pehle ek jaldi self-test: apna code `aab`, `abc` aur `aaa` par chalao. Tumhe 3, 6 aur 1 words dikhne chahiye. Agar `aab` 6 deta hai, to skip gayab hai. Agar 0 deta hai, to skip `used` ko nazarandaaz karta hai. Agar `abc` `cba` ko `cab` se pehle print karta hai, to tumne swaps use kiye. Ye teen chhote inputs upar ke har galat mod ko pakad lete hain.
- Asli seema yahan output ka size hai. Nau alag letters 362,880 words denge, lagbhag 3.6 MB text, jo koi judge nahi lega. Isliye statement words ki ginti par cap lagata hai, aur isliye search ko kisi extra speed trick ki zaroorat nahi.

### Aam galtiyan

- Koi duplicate check nahi, to words repeat hote hain.
- `!used[i − 1]` ke bina `a[i] == a[i − 1]` likhna, to repeat letter waale words kho jaate hain.
- Sort karna bhool jaana, to judwe saath-saath nahi hote aur check unhe chook jaata hai.
- Call ke baad `used[i]` unmark karna bhool jaana, to baad ki branches sochti hain ki tile li ja chuki hai.
- Jab dictionary order chahiye tab swap method use karna.
- Ginti ki jagah `n!` print karna.
- Java me `cur.toString()` ki jagah khud `StringBuilder` ko list me save karna: har save hua word baad me badal jaata hai.

### Hamare tests kaunse edge cases check karte hain

Ek tile; do barabar tiles; galat kram me do alag tiles; nau barabar tiles (ek word); aath alag tiles (40320 words); teen groups me nau tiles; aath barabar tiles aur ek akeli; `abc`, jahan swap method galat kram print karta hai; teen barabar tiles aur ek akeli; unsorted kram me do jode; ghatte kram me input; `banana`; aur `abcdefggg`, sabse bada output, 60480 words.

### Interview follow-ups

- "Sirf **ginti** print karo." Factorials ke saath multinomial formula use karo; koi search nahi.
- "Arrangements **ghatte** kram me print karo." `i` ko `n − 1` se 0 tak loop karo; wahi skip niyam kaam karta hai agar judwa `a[i + 1]` ho.
- "Sirf wo words print karo jahan do barabar letters **padosi** na hon." Search rakho, aur tile rakhne se pehle check karo ki uska letter `cur` ke aakhri letter se alag hai. Ye pruning hai: ye galat branch ko turant rokta hai.
- "Diye gaye word ke baad ka **agla** word sab list kiye bina dhoondho." Ye is chapter ka next-permutation idea hai, aur ye repeats bhi sambhalta hai agar tum scans me `>=` aur `<=` use karo.
- "Tiles **numbers** hain, letters nahi." Kuch nahi badalta: sort karo aur `==` se compare karo.

**Reflection ek naye idea ko purane se jodta hai: repeat tab paida hota hai jab do barabar choices ek hi jagah try hoti hain; subsets me humne use `i > start` se roka, permutations me "mera judwa pehle jaayega" se rokte hain, aur dono sirf isliye kaam karte hain kyunki sort judwon ko saath-saath rakh deta hai.**
