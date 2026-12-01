## Samasya

**Shabd `s` ko aise tukdon me kaato ki har tukda dono taraf se same padha jaaye (mirror tukde), aur aisi har cutting print karo, "chhota tukda pehle" wale kram me. Ise `cutWays(s)` ke roop me likho.**

```text
Input    Output
aab      2
         a a b
         aa b
```

`a`, `a`, `b` akele akshar hain, isliye mirror tukde hain. `aa` bhi mirror tukda hai. `ab` aur `aab` nahi hain, isliye koi aur cutting nahi banti.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal zaroori hain: "tareeke print karne hain ya sirf ginne hain?" aur "kis kram me?". Kram ka niyam tay karta hai ki loops kaise chalenge.

Chalo statement ko uske **key hisson** me todte hain:

- Input **ek shabd** hai, zyada se zyada 12 chhote aksharon ka.
- Ek cutting **har akshar ek baar, kram se** use karti hai. Hum koi akshar na chhodte hain na hilaate hain.
- Har tukda **mirror tukda** (palindrome) hona chahiye.
- Hum **saari** cuttings print karte hain, sirf ek nahi, aur pehle **ginti**.
- Kram: tukda-tukda milao; pehle fark par, **chhota tukda jeetta hai**.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<string> cutWays(const string& s) {
    // returns every cutting, as pieces joined by single spaces,
    // already in the asked order
}
```

Andar ka hissa abhi nahi pata. Par input (ek shabd), output (lines ki list) aur kaam ki kism pata hai: hume choices **try** karni hain aur achhi wali rakhni hain.

### Input ke baare me sawaal

- Kya shabd me ek akshar ho sakta hai? **Haan.** Tab jawab 1 tareeka hai: wahi akshar.
- Kya akshar dohra sakte hain? **Haan**, aur dohraav hi lambe mirror tukde banata hai.
- Kya shabd lamba hai? **Nahi**, zyada se zyada 12 akshar.

### Output ke baare me sawaal

- Kya zero tareeke ho sakte hain? **Nahi.** Har akshar ke baad kaatna hamesha chalta hai, kyunki akela akshar mirror tukda hai.
- Sabse zyada kitne tareeke? **2048.** 12 same aksharon wala shabd, jaise `aaaaaaaaaaaa`, apne 11 gaps me se kisi par bhi kata ja sakta hai ya nahi, aur har tukda phir bhi same aksharon ka hi rehta hai. Ye `2^11 = 2048` tareeke hain.
- Tab output kitna bada? 2048 lines, har ek zyada se zyada 23 characters: chhota.

### Tukdon ke baare me sawaal

- Kya tukda ek akshar ka ho sakta hai? **Haan**, hamesha mirror tukda.
- Kya tukda poora shabd ho sakta hai? **Haan**, agar poora shabd palindrome hai (`abba`).
- Kya do tukde overlap kar sakte hain ya beech me gap chhod sakte hain? **Nahi.** Har akshar theek ek tukde me hai.
- Same kram me same tukdon wali do cuttings ek hi gini jaati hain? **Haan**, cutting is se tay hoti hai ki cut kahan lage.

> **Note:** "Zyada se zyada 12 akshar" hi clue hai. Ye batata hai ki samasya chahti hai hum choices try karein, kyunki jawabon ki ginti bhi exponential ho sakti hai. Jab output me hi `2^(n-1)` lines ho sakti hain, koi bhi tareeka usse tez nahi ho sakta; lakshya bas itna hai ki uske upar samay barbaad na ho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a      ->  1 way:  a
```

**Kyun ye example?** Ye sabse chhota input hai. Ye dikhata hai ki ginti kabhi 0 nahi hoti.

```text
abba   ->  3 ways:  a b b a  |  a bb a  |  abba
```

**Kyun ye example?** Isme ek lamba mirror tukda (`abba`) hai aur andar ek chhota (`bb`). Ye kram bhi dikhata hai: `a` se shuru hone wala har tareeka `abba` se shuru hone wale tareeke se pehle aata hai.

```text
abca   ->  1 way:  a b c a
```

**Kyun ye example?** `abca` same akshar se shuru aur khatam hota hai par mirror tukda **nahi** hai. Jo check sirf do kinaare dekhta hai wo ise galti se maan lega aur ek doosra tareeka print karega.

Haath se chalane ke liye hum pehla sample `aab` lenge: isme do tareeke hain aur ek tukda (`ab`) jise mana karna padta hai.

Kuch observations:

- **Pehla tukda** hamesha index 0 se shuru hota hai. Wo kahin khatam hota hai: 0, 1, 2, ... par. Har us end ke liye jo mirror tukda deta hai, shabd ka baaki hissa **usi samasya ki chhoti copy** hai.
- To poora kaam ye hai: pehla tukda chuno, phir baaki hal karo. Ye recursion hai.
- Kram ka niyam pehle tukde ki baat karta hai, phir doosre ki, aur aage. Agar hum pehle tukde ki lambai chhote se bade try karein, to chhote pehle tukde wale saare tareeke pehle niklenge. Unke andar, doosre tukde ke liye bhi yahi sach hai. To **chhote tukde pehle try karne se theek wahi kram milta hai** jo poocha gaya, bina sort kiye.

### Kaunsa tool aur kyun

Statement kehta hai "har tareeka", aur shabd bahut chhota hai (12 akshar). Is chapter ke clue map ke hisaab se ye **recursion aur backtracking** hai: ek choice lo, uske baad sab kuch explore karo, use undo karo, agli choice try karo. Pruning apne aap hoti hai: jaise hi koi tukda mirror tukda nahi nikalta, hum us par aur gehre jaate hi nahi. Koi stack, heap ya sorting ki trick nahi chahiye, kyunki jawab khud exponential hai. Hamara kaam bas itna hai ki un branches par samay na lage jo kisi jawab tak nahi le jaati.

### Brute force

Sabse seedha idea: do aksharon ke beech ka har gap ya to kata hai ya nahi. `n` aksharon ke shabd me `n - 1` gaps hain, to `2^(n-1)` cuttings hain. Gaps ke liye ek bitmask lo.

```python
for mask in range(1 << (n - 1)):
    build the pieces from the mask
    if every piece == piece reversed: keep it
sort the kept cuttings by their piece lengths
```

Chalo `aab` par haath se jaanchte hain. 2 gaps hain, to 4 masks:

```text
mask 00 -> aab        aab is not a mirror piece: drop
mask 01 -> a | ab     ab is not a mirror piece: drop
mask 10 -> aa | b     keep, lengths (2, 1)
mask 11 -> a | a | b  keep, lengths (1, 1, 1)
```

Lambaiyon ki list se sort karne par `(1, 1, 1)`, `(2, 1)` se pehle aata hai, to `a a b` pehle aata hai. Lambaiyan milana kyun kaam karta hai? Ek hi shabd ki do cuttings jo apne pehle `k` tukdon par same hain, wo is par bhi same hain ki tukda `k + 1` kahan se shuru hota hai. To pehle fark par "chhota tukda" aur pehle fark par "chhoti lambai" ek hi baat hai.

`n = 12` ke liye ye 2048 masks hain, har ek lagbhag 12 steps me jaancha jaata hai. Yahan ye tez hai aur sahi hai. Hum ise `brute.py` ke roop me rakhte hain taaki asli hal ko test kar sakein. Par isme do kamzoriyan hain jo is samasya ke bade roop me maayne rakhti hain: ye **har** cutting banata hai chahe pehla tukda hi kharab ho, aur kram ke liye ant me ek **sort** chahiye.

### Optimal

Chalo backtracking use karte hain. Hum ek list `pieces` rakhte hain jisme ab tak chune gaye tukde hain. Wo `s[0..start-1]` ko dhakte hain.

- **Base case:** `start == len(s)`. Saare akshar use ho gaye. `pieces` ko spaces se jod kar save karo.
- **Choices:** `end` ke liye `start` se `len(s) - 1` tak, agla tukda `s[start..end]` hai. Agar wo mirror tukda hai: use jodo, `place(end + 1)` bulao, phir use **wapas hatao**.

```python
def place(s, start, pieces, ways):
    if start == len(s):
        ways.append(" ".join(pieces))
        return
    for end in range(start, len(s)):
        if is_mirror(s, start, end):
            pieces.append(s[start:end + 1])
            place(s, end + 1, pieces, ways)
            pieces.pop()
```

Mirror check do pointers se hota hai jo beech ki taraf chalte hain:

```python
def is_mirror(s, lo, hi):
    while lo < hi:
        if s[lo] != s[hi]:
            return False
        lo += 1
        hi -= 1
    return True
```

Chalo ise `aab` par haath se chalate hain aur calls banate hain:

```text
place(0) pieces=[]
  end=0: "a" ok -> pieces=[a]
    place(1)
      end=1: "a" ok -> pieces=[a, a]
        place(2)
          end=2: "b" ok -> pieces=[a, a, b]
            place(3): start == 3, save "a a b"
          pop -> [a, a]
      pop -> [a]
      end=2: "ab" not a mirror, skip
  pop -> []
  end=1: "aa" ok -> pieces=[aa]
    place(2)
      end=2: "b" ok -> pieces=[aa, b]
        place(3): save "aa b"
      pop -> [aa]
  pop -> []
  end=2: "aab" not a mirror, skip
```

Do tareeke, sahi kram me save hue, bina sort ke. Ye bhi dekho ki kya **nahi** hua: `ab` mana hone ke baad, code ne `a | ab` se shuru hone wali kisi cheez ko dekha hi nahi. Brute force `a | ab` ko poora banata hai aur tab jaakar phenkta hai.

Chalo doosra sample `abba` thoda chhote me chalate hain. Sirf safal tukde dikhaye gaye hain:

```text
place(0): a        -> place(1): b  -> place(2): b  -> place(3): a  -> save "a b b a"
                                   -> place(2): "ba" no
                      place(1): bb -> place(3): a  -> save "a bb a"
                      place(1): "bba" no
place(0): "ab" no, "abb" no
place(0): abba     -> place(4): save "abba"
```

Teen tareeke, sample ke kram me. Mana kiye gaye tukde (`ba`, `bba`, `ab`, `abb`) har ek ka kharcha bas ek check hai, usse zyada kuch nahi.

Poora recursion tree ek baar dekhna madad karta hai, shabd `aaa` ke liye. Same aksharon ka har tukda mirror tukda hai, to kuch bhi mana nahi hota, aur tree 3 aksharon ka sabse bada roop dikhata hai:

```text
place(0)
├── a   -> place(1)
│          ├── a   -> place(2)
│          │          └── a  -> place(3) save "a a a"
│          └── aa  -> place(3) save "a aa"
├── aa  -> place(2)
│          └── a   -> place(3) save "aa a"
└── aaa -> place(3) save "aaa"
```

Chaar leaves, `2^(3-1) = 4` tareeke. Leaves upar se neeche padho: `a a a`, `a aa`, `aa a`, `aaa`. Har branching node par chhota tukda upar hai, to leaves poochhe gaye kram me nikalti hain. `aab` ke liye wahi tree apna neeche ka aadha hissa kho deta hai: `ab` aur `aab` mana hote hain, aur sirf do leaves bachti hain. Frames gino: sabse gehri chain `place(0)`, `place(1)`, `place(2)`, `place(3)` hai, to yahan kisi bhi input ke liye zyada se zyada `n + 1 = 13` frames.

> **Note:** Call ke baad wala `pop` hi **undo** step hai. Iske bina, jab hum `aa` try karte, `pieces` me ab bhi `a, a, b` hota, aur doosra tareeka `a a b aa b` print hota. Har backtracking samasya me ye line hoti hai; ise bhoolna is poore topic ki sabse aam galti hai.

Ek galat mod jo dekhne layak hai: "sahi kram me print karne ke liye sabse lamba tukda pehle try karo, kyunki poora shabd sabse achhi cutting hai". Ise `aab` par chalao: loop `aab` (nahi), `aa` (haan, phir `b`), phir `a` try karta hai. Wo `aa b` pehle aur `a a b` baad me save karta hai. Wahi tareeke, ulta kram, galat jawab. **Seekh: loop ka kram hi output ka kram hai. Kram ka niyam padho, phir loop ko usse milao.**

"Chhota pehle" bilkul sahi kyun hai, sirf is example par nahi? Do alag cuttings `A` aur `B` lo, aur tukda `k` wo pehla tukda ho jahan wo alag hain. Us jagah tak dono ne same choices li, to us waqt dono ek hi call `place(start)` ke andar hain. Wo call ends ko badhte kram me try karti hai, to chhote tukde `k` wali branch lambe wali se pehle poori chalti hai. Pehli branch me save hua sab kuch doosri me save hue sab se pehle save hota hai. Yahi kram ka niyam hai, shabd-dar-shabd.

Doosra galat mod: "mirror tukda same akshar se shuru aur khatam hota hai, to `s[start] == s[end]` jaancho". Ye zaroori hai par kaafi nahi: `abca` paas ho jaata hai. **Seekh: kisi check ko us case par test karo jo aasan test paas kare aur asli test fail kare.**

Teesra galat mod tab aata hai jab log jawab save karte hain:

```python
if start == len(s):
    ways.append(pieces)
    return
```

Ye har baar **wahi list object** save karta hai. Baad ke `pop` calls use khaali kar dete hain, to ant me har save kiya tareeka wahi khaali list hai. `" ".join(pieces)` (ya `pieces[:]`) save karne se ek copy rakhi jaati hai jise baad ke badlav chhoo nahi sakte. **Seekh: backtracking me working list saari branches me sajhi hoti hai; jo bhi rakhna hai wo copy honi chahiye.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya loop `end` ko `start` se **upar ki taraf** try karta hai? Haan: chhote tukde pehle.
- Kya **har** recursive call ke baad `pop` hai? Haan.
- Kya base case ek **copy** (joda hua string) save karta hai, list khud nahi? Haan. List object save karne se saare save kiye tareeke ek saath badal jaate.
- Kya mirror check aksharon ke **saare** jode milata hai? Haan.
- Kya depth surakshit hai? Zyada se zyada 13 frames.

[[code-tabs]]

C wala version har tukde ka sirf end index ek array me rakhta hai aur base case par output ka text banata hai. Idea wahi hai.

Languages ke beech chhote fark:

- C++ me `s.substr(start, len)` har baar naya string banata hai. Zyada se zyada 12 aksharon ke saath ye kuch nahi. Bade roop me `(start, end)` jode rakho aur text tabhi banao jab tareeka save karo.
- Java me `String.join(" ", pieces)` hamare liye copy banata hai. `pieces.remove(pieces.size() - 1)` **index** se hatata hai; `Integer` ki list me `remove(x)` value se hata deta, ye Java ka purana jaal hai.
- JavaScript aur Python me code lagbhag plan jaisa hi hai.

## Jaancho aur seekho

Chalo pehle sample `aab` par code ko step by step dekhte hain: har frame ya to ek aur mirror tukda leta hai ya shabd ke ant tak pahunch kar ek tareeka save karta hai.

[[visual:banner-cuts-dry-run]]

### Time complexity kya hai?

Recursion tree me har poori cutting ke liye ek leaf hai aur zyada se zyada `2^(n-1)` leaves hain. Har node zyada se zyada `n` ends try karta hai aur har mirror check zyada se zyada `n` steps leta hai. Ek dheeli seema `O(2^(n-1) · n^2)` hai; `n ≤ 12` ke saath ye das lakh steps se bahut neeche hai. Output me hi `2^(n-1)` tak lines hain, har ek lagbhag `n` lambi, to worst case me koi tareeka `O(2^(n-1) · n)` ko nahi hara sakta. Hamare hal ki Time complexity usse bas `n` guna ke andar hai.

### Space complexity kya hai?

Stack me zyada se zyada `n + 1` frames aur `pieces` me zyada se zyada `n` tukde, to output ke alawa `O(n)`. Save kiye tareeke `O(2^(n-1) · n)` characters lete hain, jo waise bhi us jawab ka size hai jo hume print karna hai.

Numbers par ek jaldi sanity check: `aaaaaaaaaaaa` ke liye tree me 2048 leaves hain aur kul 4096 se kam andar ki calls, kyunki har andar ki call ka kam se kam ek bachcha hai. Mirror checks gin kar bhi ye kuch das hazaar steps hain. Program har language me palak jhapakte khatam hota hai.

### Dilchasp observations

- Pruning muft hai: kharab tukda gehre jaane se pehle hi mana ho jaata hai, to tree me sirf achhi adhoori cuttings hoti hain. Brute force kharab cuttings ko ant tak banata hai aur phenk deta hai.
- Tareekon ki ginti dohraav par nirbhar hai. Saare akshar alag: 1 tareeka. Saare akshar same: `2^(n-1)` tareeke.
- Kram ka niyam loop ke swabhavik kram se mel kha gaya. Ye aam hai: jab jawab ki list kisi kram me chahiye, pehle poochho ki kaunsa loop kram use muft me deta hai.
- Yahan kuch ginti hain, jo achhe jaldi wale tests banti hain:

```text
word           ways
a              1
abcdefghijkl   1
aab            2
abba           3
racecar        4
aaaa           8
aaaaaaaaaaaa   2048
```

### Brute force se milan

Chhote shabd bugs pakadne ki sabse achhi jagah hain. Aksharon `a` aur `b` par 3 se 8 lambai ke random shabd banao (do akshar bahut mirror tukde dete hain), `brute.py` aur backtracking dono chalao, aur outputs line-by-line milao. Do akshar isliye zaroori hain: 26 aksharon par 2 ya zyada lambai ka lagbhag har tukda mana ho jaata hai, aur lambe tukde wali branch ka bug kabhi dikhega hi nahi. Hamare random tests isi wajah se 1 se 5 aksharon ki alphabet use karte hain.

### Aam galtiyan

- Call ke baad `pop` nahi: baad ke tareekon me bache hue tukde.
- Sirf pehla aur aakhri akshar jaanchna: `abca` maan liya jaata hai.
- Lamba tukda pehle: sahi tareeke, galat kram.
- Copy ki jagah list object save karna: har save kiya tareeka ant me same (ya khaali) ho jaata hai.
- Tareeke print karna par ginti wali line bhool jaana.

### Hamare tests ke edge cases

Ek akshar, do same akshar, 12 same akshar (2048 tareeke), 12 alag akshar (1 tareeka), `abca` jaise blocks jo sirf-kinaare wale check ko bewakoof banate hain, palindrome ke andar palindrome jaise `racecar` aur `noonnoon`, aur 2 se 5 aksharon par random shabd.

### Interview ke follow-up sawaal

- "Sirf tareeke gino, `n` 2000 tak." Tab print karna namumkin hai, par ginti ek DP hai: `ways[i]` = mirror tukdon `s[j..i-1]` par `ways[j]` ka jod. Backtracking ka tree ek table ban jaata hai. Code me:

```python
cnt = [0] * (n + 1)
cnt[0] = 1
for i in range(1, n + 1):
    for j in range(i):
        if pal[j][i - 1]:
            cnt[i] += cnt[j]
```

`cnt[n]` jawab hai, `pal` taiyaar hone ke baad `O(n^2)` me.
- "Sabse kam tukde dhoondho." Ye bhi end index par DP hai, ya ek search jo branch ko tabhi rok de jab wo ab tak ke best se zyada tukde use kare.
- "Mirror check tez karo." Saare jodon ke liye `pal[i][j]` pehle se nikalo: `s[i] == s[j]` aur `pal[i+1][j-1]`.
- "Har tukde me kam se kam 2 akshar hon." Tab kuch shabdon ki koi cutting hi nahi (`ab`), aur ginti 0 ho sakti hai: loop `end = start + 1` se shuru karo aur kuch save na ho to 0 print karo.
- "Kram me sirf `k`-va tareeka print karo." Daayen se ki gayi counting DP (har suffix ka `cnt`) ke saath, tum choices par chal kar poori branches chhod sakte ho jinki ginti `k` se kam hai, unhe list kiye bina. Ye wahi "subtree ko uske size se chhodo" wala idea hai jo `k`-va arrangement dhoondhne me aata hai.

**Seekh: backtracking matlab "chuno, explore karo, undo karo". Undo wali line sajhi list ko imaandaar rakhti hai, aur loop ka kram output ka kram tay karta hai, to dono ko kuch bhi chalane se pehle ek check chahiye.**
