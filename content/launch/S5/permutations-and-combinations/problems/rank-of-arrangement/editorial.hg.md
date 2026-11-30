## Samasya

**Har code ke liye, jo alag-alag letters ka ek word hai, uski position print karo, uske letters ki saari arrangements ki dictionary-order list me, 1 se ginti karke. Ise ek recursive function `rankOf(word, from, fact)` se likho jo seat dar seat ginta hai ki kitne words usse pehle aate hain.**

```text
Input        Output
3            4
bca          6
cba          1
z
```

`a b c` ki arrangements dictionary order me `abc, acb, bac, bca, cab, cba` hain. To `bca` position 4 par hai aur `cba` position 6 par, aakhri. Ek letter ka word hamesha position 1 par hai.

## Samasya samjho

Seedhe code par mat koodo. Agar hum pehle samasya ko ek system se samajh lein, to baad me galtiyan kam hoti hain.

> **Note:** Interview me samasya ko aise wapas bolo: "is word se **pehle** aane waale words gino, phir 1 jodo". Ye line kaam ko do hisson me baant deti hai: ek ginti ka hissa, aur ek `+ 1` jise bhoolna nahi hai.

Statement ko uske **key parts** me todte hain:

- Ek word ke saare letters **alag** hain.
- List un letters ki **saari** `n!` arrangements hai, **dictionary order** me.
- Jawab **1 se gini position** hai: sorted word 1 hai, ulta sorted word `n!`.
- Jawab `20!` tak ho sakta hai, lagbhag `2.4 · 10^18`: ise **64 bits** chahiye.
- `10^4` tak codes, har ek 20 tak letters ka.

Koi bhi logic se pehle, us function ka dhaancha likhte hain jise hum bharenge:

```cpp
long long rankOf(const string& word, int from, const vector<long long>& fact) {
    // base case: nothing left of the word: return 1
    // m letters left; count the later letters smaller than word[from]
    // each one starts a block of (m - 1)! words that come before
    // return that count * (m - 1)! + rankOf(word, from + 1, fact)
}
```

Abhi har line nahi pata. Par iska vaada pata hai: "**`word[from..]` ki position uske apne letters ki arrangements me lautao.**" Pehli call `rankOf(word, 0, fact)` hai.

### Input ke baare me sawaal

- Kya letters sorted hain? **Nahi**, wo kisi bhi kram me ho sakte hain; unka kram hi **sawaal** hai.
- Kya letters repeat ho sakte hain? **Nahi.**
- Kya word me ek letter ho sakta hai? **Haan.** Uska rank 1 hai.
- Zyada se zyada kitne letters? **20.**
- Kitne codes? **`10^4` tak.**
- Kya ek test ke do codes letters share karte hain? **Kar sakte hain**, par har code ko **apne** letters ki arrangements me, alag se, rank kiya jaata hai.

### Output ke baare me sawaal

- Kya jawab `int` me fit hota hai? **Nahi.** `13!` hi nahi hota.
- Sorted word ka rank 0 hai ya 1? **1.**
- Kya ulte sorted word ka rank `n!` hai? **Haan.**
- Har code ke liye ek line? **Haan.**

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Har ek ka jawab haath se nikaalo, phir poochho ki program words list kiye bina use kaise dhoondh sakta hai.

```text
bcad   ->  9
```

**Kyun ye example?** Chaar letters 24 words dete hain, list karne layak kam. Ye rahe wo, pehle letter ke hisaab se chaar columns me:

```text
 a...        b...        c...        d...
 1 abcd      7 bacd     13 cabd     19 dabc
 2 abdc      8 badc     14 cadb     20 dacb
 3 acbd      9 bcad     15 cbad     21 dbac
 4 acdb     10 bcda     16 cbda     22 dbca
 5 adbc     11 bdac     17 cdab     23 dcab
 6 adcb     12 bdca     18 cdba     24 dcba
```

`bcad` `b` se shuru hota hai. `a` column ka har word usse pehle aata hai: ye `3! = 6` words hain. `b` column ke andar word ka baaki hissa `cad` hai, aur words `acd, adc, cad, …` chalte hain. `cad` `c` se shuru hota hai; chhota unused letter `a` usse pehle `2! = 2` words deta hai (`bacd`, `badc`). `bc..` ke andar baaki `ad` hai, jo apne do words me pehla hai. To `bcad` se pehle `6 + 2 + 0 = 8` words aate hain, aur uski position `8 + 1 = 9` hai.

```text
bca  ->  4,   cba  ->  6
```

**Kyun ye example?** Ye pehla sample hai, har frame trace karne layak chhota, aur isme beech ka word aur aakhri word dono hain. `cba` ke liye dono baaki letters `c` se chhote hain: `2 · 2! = 4`; phir `b` ke baad ek chhota letter hai: `1 · 1! = 1`; phir kuch nahi. `4 + 1 + 0 = 5` words pehle aate hain, position 6.

```text
dhfebagc  ->  20000
```

**Kyun ye example?** Ye doosra sample hai. Ye wahi word hai jo humne `k`-vi arrangement waali problem me `k = 20000` se **banaya** tha. Ise rank karne par 20000 wapas milna chahiye. Isse ye ek perfect check banta hai: dono problems ek doosre ko ulat deti hain.

Kuch observations:

- Dictionary order me word `v` `w` se **pehle** theek tab aata hai jab, pehli alag seat par, `v` ke paas chhota letter ho.
- To `w` se pehle ke words ko **us pehli seat** `i` ke hisaab se groups me baanta ja sakta hai: wo seats `0 … i − 1` par `w` se milte hain, aur seat `i` par `w[i]` se chhota letter rakhte hain. `i` ke baad ki seats free hain.
- Seat `i` par abhi unused letters theek `w` ke seat `i` ke **baad** waale letters hain (plus khud `w[i]`). To chhote letter ke choices seat `i` ke baad ke wo letters hain jo `w[i]` se chhote hain.
- Aisa har choice `n − 1 − i` letters ko aazaadi se rakhne ke liye chhodta hai: `(n − 1 − i)!` words.

### Brute force

Sabse seedha idea: sorted word se shuru karo, jiski position 1 hai, aur agli arrangement par kadam chalo jab tak hamara code na aa jaaye, kadam ginte hue.

```cpp
string s = w;
sort(s.begin(), s.end());
long long pos = 1;
while (s != w) {
    next_permutation(s.begin(), s.end());
    pos++;
}
```

Ye sahi hai, aur 8 letters ke liye zyada se zyada 40320 kadam leta hai. Par ulte 20-letter word ke liye ise `20! − 1` kadam chahiye, lagbhag `2.4 · 10^18`. Ek second me ek arab kadam par ye 77 saal hai. Hume code se pehle ke words **ginne** hain, unke paas se **chalna** nahi.

### Optimal

Observations pehle se ek formula dete hain. Chalo ise recursion ki tarah likhte hain, taaki har frame ek seat sambhale:

- **Vaada.** `rank(w)` `w` ki position uske apne letters ki arrangements me lautata hai, 1 se ginti karke.
- **Base case.** `w` khaali hai. Khaali word bina letters ki 1st (aur akeli) arrangement hai: **1** lautao. `+ 1` yahin rehta hai.
- **Ek seat gino.** Maan lo `m = |w|` aur `smaller` = `w[1..]` ke wo letters jo `w[0]` se chhote hain, unki ginti. Unme se har ek, seat 0 me rakhne par, `(m − 1)!` words ka block shuru karta hai, sab `w` se pehle. To seat 0 ki wajah se `smaller · (m − 1)!` words `w` se pehle aate hain.
- **Bharosa.** `w` se pehle ke baaki saare words `w[0]` se shuru hote hain aur phir unka baaki hissa `w[1..]` se pehle aata hai. Wo theek `rank(w[1..]) − 1` hain. To `rank(w) = smaller · (m − 1)! + rank(w[1..])`.

```python
def rank_of(word, fact):
    m = len(word)
    if m == 0:
        return 1
    smaller = 0
    for c in word[1:]:
        if c < word[0]:
            smaller += 1
    below = smaller * fact[m - 1]
    return below + rank_of(word[1:], fact)
```

Bharose waale kadam ko ek baar aur dekho, kyunki `− 1` aur `+ 1` aasaani se gadbad ho jaate hain. `rank(w[1..])` ek **position** hai, to baaki ke `rank(w[1..]) − 1` words `w[1..]` se pehle aate hain. `w` se pehle ke words hain: chhote pehle letters waale `smaller · (m − 1)!` words, plus same pehle letter waale wo `rank(w[1..]) − 1` words. Ye `w` se pehle `smaller · (m − 1)! + rank(w[1..]) − 1` words hain, to `w` ki position ek zyada hai: `smaller · (m − 1)! + rank(w[1..])`. `− 1` aur `+ 1` kat jaate hain, aur formula saaf rehta hai.

`w` se pehle ka **har** word gina kyun jaata hai, aur **ek baar** kyun? `w` se pehle aane waala koi bhi word `v` lo. Ek pehli seat `i` hai jahan `v` aur `w` alag hain, aur wahan `v[i] < w[i]`. To `v` theek ek group me aata hai: seat `i` aur letter `v[i]` ka group. Recursion me wo group seat `i` ke frame me, `smaller · (m − 1)!` ke andar, gina jaata hai, aur kisi aur frame me nahi: seat `i` se pehle ke frames sirf wo words ginte hain jinka letter **unki apni seat** par alag hai, aur `v` wahan `w` se milta hai. Seat `i` ke baad ke frames sirf wo words ginte hain jo seat `i` par `w` se milte hain, aur `v` nahi milta. To frames `w` se pehle ke words ko alag-alag groups me baant dete hain, aur jod har word ko ek baar ginta hai.

Har group ka size `(m − 1)!` kyun hai? Jab pehli `i` seats `w` ki copy hain aur seat `i` me ek chuna hua chhota letter hai, to bache hue `m − 1` letters (baaki unused) bachi hui seats me kisi bhi kram me ja sakte hain, aur aisa har kram ek alag word deta hai jo phir bhi `w` se pehle hai, kyunki pehle farak ne pehle hi faisla kar diya.

Chalo pehle sample ke pehle code, `bca`, par haath se chalate hain:

```text
rank("bca")   m = 3, later letters c, a: smaller than b: a  -> smaller 1, below 1 * 2! = 2
  rank("ca")  m = 2, later letter a: smaller than c       -> smaller 1, below 1 * 1! = 1
    rank("a") m = 1, no later letters                     -> smaller 0, below 0
      rank("")  base case                                 -> 1
    returns 0 + 1 = 1
  returns 1 + 1 = 2
returns 2 + 2 = 4
```

Ab frames kadam dar kadam:

1. `rank("bca")`: `b` ke baad ke letters `c` aur `a` hain. Sirf `a` chhota hai. `a` se shuru hone waale words `2! = 2` words ka ek block banate hain (`abc`, `acb`), aur dono `bca` se pehle aate hain. `below = 2`.
2. `rank("ca")`: `c` ke baad `a` aata hai, jo chhota hai. `1! = 1` word ka ek block (`ac`) `ca` se pehle aata hai. `below = 1`.
3. `rank("a")`: baad me koi letter nahi, kuch chhota nahi. `below = 0`.
4. `rank("")`: base case 1 lautata hai.
5. Wapas upar aate hue: `0 + 1 = 1` (`a` ke words me `a` 1st hai), phir `1 + 1 = 2` (`ac, ca` me `ca` 2nd hai), phir `2 + 2 = 4` (`bca` 4th hai). Yahi expected jawab hai.

Doosra code, `cba`: `smaller = 2` (`b` aur `a`), `below = 2 · 2! = 4`; phir `ba` me `smaller = 1`, `below = 1`; phir `a` 0 deta hai; plus 1. Total `4 + 1 + 0 + 1 = 6`, aakhri position, jaisa ulte word ke liye hona chahiye.

> **Note:** Har seat par hum seat ke **baad** ke chhote letters ginte hain, word ke saare chhote letters nahi. Seat se pehle ka letter pehle se used hai: use is seat me dobara nahi rakha ja sakta. `cab` me, jab hum `b` (aakhri seat) dekhte hain, letter `a` chhota hai, par wo `b` se **pehle** baitha hai, to wo nahi ginta. Yahan sahi aur galat jawab ka poora farak yahi hai.

Ye raha doosra sample, `dhfebagc`, seat dar seat. `smaller` column un block indices se milna chahiye jo humne pichhli problem me `k = 20000` se ye word banate waqt paaye the:

```text
seat  letter  later smaller letters   smaller  block (m-1)!  below
0     d       a b c                   3        5040          15120
1     h       f e b a g c             6        720           4320
2     f       e b a c                 4        120           480
3     e       b a c                   3        24            72
4     b       a                       1        6             6
5     a       -                       0        2             0
6     g       c                       1        1             1
7     c       -                       0        1             0
                                                       sum   20000 - 1 = 19999
```

Jod code se pehle ke 19999 words hai, aur base case 1 jodta hai: rank 20000. Aur `smaller` column, `3 6 4 3 1 0 1 0`, theek `k`-vi arrangement waali problem ke block indices ki list hai. Ye sanyog nahi: "kitne unused letters mere chune letter se chhote hain" wahi hai jo "maine unused sorted letters me kaunsi position chuni".

4-letter code `dacb` ka stack bhi dekhte hain, values ko wapas upar aate dekhne ke liye:

```text
frame 1: rank("dacb")  smaller 3 (a, c, b), below 3 * 3! = 18   -> 18 + 2 = 20
frame 2: rank("acb")   smaller 0,           below 0            -> 0 + 2 = 2
frame 3: rank("cb")    smaller 1 (b),       below 1 * 1! = 1   -> 1 + 1 = 2
frame 4: rank("b")     smaller 0,           below 0            -> 0 + 1 = 1
frame 5: rank("")      base case                               -> 1
```

24 words ki table bhi maanti hai: `dacb` word 20 hai. **Neeche** jaate hue har frame ek seat ginta hai. **Upar** aate hue har frame apni ginti baaki ki position me jodta hai. Ye `k`-vi arrangement ki parchhai hai: wahan har frame letter dhoondhne ke liye `k` ko **bhaag** deta tha; yahan har frame `k` dobara banane ke liye ginti ko block size se **guna** karta hai.

Recursion kitna gehra hai? Har letter ke liye ek frame plus base: zyada se zyada 21 frames, har language me bahut chhota.

Ise test kaise karein? Teen saste checks ko brute force nahi chahiye. Sorted word ko 1 dena chahiye. Ulte word ko `n!` dena chahiye. Aur kisi bhi word ke liye, `k`-vi arrangement ka rank `k` wapas dena chahiye: agar tumhare paas pichhli problem ka hal hai, to dono ko random `k` par chalao aur milao. 7 letters tak ke words ke liye brute force **har** arrangement bhi check kar sakta hai, jo kul milakar sirf 5913 words hain.

Rank ka zyaadatar hissa kahan se aata hai? Doosre sample ki table phir dekho: 19999 words me se seat 0 15120 deti hai, seat 1 4320, aur seats 4 se 7 milkar sirf 7. Block sizes itni tezi se ghatte hain ki word ka rank lagbhag poori tarah uske pehle kuch letters se tay hota hai. Isse ek kaam ka check milta hai: agar do words ka pehla letter same hai, to unke ranks me `(n − 1)!` se kam ka farak hai; agar pehle letters alag hain, to chhote pehle letter waale ka rank chhota hai, aage kuch bhi ho. Isse tum bina computer ke kisi bhi jawab ka sanity-check kar sakte ho.

13 letters ke liye numbers pehle hi `int` se bahar hain. `bacdefghijklm` lo: `b` ke baad ek letter chhota hai, to `below = 1 · 12! = 479001600`, jo abhi fit hota hai; baaki sorted hai aur 0 jodta hai; rank `479001601` hai. Par `mlkjihgfedcba`, ulte word, ke liye rank `13! = 6227020800` hai, aur akeli pehli seat `12 · 12! = 5748019200` jodti hai, `2^31 − 1 = 2147483647` se zyada. `int` waala program yahan galat, aksar negative, number print karta hai. Hamare tests me dono words hain.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: saare chhote letters ginna.** Ye likhna lubhaata hai "har seat ke liye word ke wo letters gino jo isse chhote hain":

```python
smaller = sum(1 for c in word if c < word[i])
```

`cab` ke liye ye 5 ki jagah `2 · 2! + 0 + 1 · 1! + 1 = 6` deta hai: aakhri seat par ye `a` ko phir ginta hai, jabki `a` seat 1 me pehle hi use ho chuka. **Sabak: seat par choices abhi unused letters hain, aur wo theek seat ke baad ke letters hain. Sirf right ki taraf gino.**

**Galat mod 2: base par 0 lautana.** Tab function code se **pehle** ke words ginta hai aur 0-based position lautata hai: sorted word ko 0 milta hai, `bca` ko 3. Har jawab ek kam hai. **Sabak: tay karo ki function kya lautata hai, ginti ya position, aur base case ko uske hisaab se rakho. Khaali word se pehle ke words ki ginti 0 hai; uski position 1.**

**Galat mod 3: har jagah `int`.**

```java
int[] fact = new int[21];
```

`12! = 479001600` `int` me fit hota hai, `13!` nahi; wo ghoom kar `1932053504` ban jaata hai, aur 13 letters se rank kachra hai. **Sabak: sabse bada sambhav jawab pehle nikaalo. `20!` ko `long` (Java), `long long` (C++, C) ya `BigInt` (JavaScript) chahiye.**

**Galat mod 4: next permutation se chalna.** Ye brute force hai: sahi aur bade ranks ke liye bahut dheema. **Sabak: jab jawab `10^18` ho sakta hai, program ko use nikaalna hai, us tak ginna nahi.**

**Galat mod 5: galat block size.** Kuch log seat `i` ke liye `fact[n − 1 − i]` ki jagah `fact[n − i]` likhte hain, sochte hue "`n − i` letters bache hain". Par unme se ek letter khud **seat me** hai; uske peechhe sirf `n − 1 − i` letters rakhne ke liye free hain. `bca` ke liye ye `1 · 3! + 1 · 2! + 1 = 9` deta hai, jo 3 letters ke liye sahi position bhi nahi. **Sabak: block hai "is seat ke peechhe jo bacha hai use rakho", aur usme khud seat shaamil nahi. Jab jawab `n!` se bada ho, block size me off by one hai.**

Isi formula ka ek **loop** version bhi hai, jo kuch logon ko padhne me aasaan lagta hai. Ye seats par left se right chalta hai aur ek chalta total rakhta hai jo 1 se shuru hota hai:

```python
def rank_loop(word, fact):
    n = len(word)
    rank = 1
    for i in range(n):
        smaller = sum(1 for c in word[i + 1:] if c < word[i])
        rank += smaller * fact[n - 1 - i]
    return rank
```

Shuruaati value 1 base case ka kaam karti hai. Dono versions wahi kaam karte hain; recursive version har kadam ka vaada bolna aasaan banata hai, aur yahi aakaar tum tab dobara use karoge jab block sizes bache hue letters par tiki hon, jaise repeat letters me.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya factorials `fact[0] = 1 … fact[20]` ek baar, 64-bit me, banaye gaye hain? Haan.
- Kya base case "kuch nahi bacha" hai, jo 1 lautata hai, 0 nahi? Haan.
- Kya hum sirf current seat ke **baad** ke letters ginte hain? Haan.
- Kya block size `fact[m − 1]` hai, jahan `m` bache letters ki ginti hai? Haan.
- Kya rank 64-bit number hai, aur waise hi print hota hai? Haan.
- Kya hum saare jawab ikatthe karke aakhir me ek write me print karte hain? Haan: `10^4` codes ke saath, bahut saare chhote prints Java aur Python me dheeme hain.
- Kya hum word ko sort **nahi** karte? Haan: uska kram hi sawaal hai.

Kuch language notes. C++ aur Java me har frame par nayi string kaatne ki jagah hum bache pehle letter ka index `from` bhejte hain; word ka baaki hissa `word[from..]` hai, aur `m = word.size() − from`. C me pointer `w + 1` wahi kaam karta hai. Java me `smaller * fact[m − 1]` `long` hai kyunki `fact` `long[]` hai. JavaScript me factorials aur rank `BigInt`s hain, aur `BigInt(smaller)` chhoti ginti ko ek me badalta hai; hum `toString()` se print karte hain. Python me `word[1:]` har frame par ek nayi chhoti string banata hai, jo 20 letters ke liye theek hai.

JavaScript ko `BigInt` kyun chahiye jabki wo sirf jawab print karta hai? JavaScript ka `number` ek 64-bit floating-point value hai jisme digits ke liye 53 bits hain. `2^53 ≈ 9 · 10^15` ke upar wo har poora number nahi rakh sakta: `2^53 + 1` round hokar `2^53` ho jaata hai. Hamare ranks `2.4 · 10^18` tak jaate hain, usse bahut upar, to saada `number` sahi size par galat aakhri digits print karega. `BigInt` ke saath har kadam exact hai, aur sirf chhoti `smaller` ginti ko `BigInt(smaller)` se badalna padta hai. JavaScript me ek `*` ya `+` me `BigInt` aur `number` milana error hai, jo asal me madadgaar hai: ye chupchaap rounding rok deta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam dar kadam dekhte hain: har frame apni seat ke baad ke chhote letters ginta hai, aur base case wo 1 lautata hai jo jawab ko position banata hai.

[[visual:rank-dry-run]]

### Time complexity kya hai?

Har code `n + 1` calls karta hai, aur har call chhote letters ginne ke liye word ke baaki hisse ko ek baar scan karti hai: zyada se zyada `n` kadam. To ek code ki keemat `O(n²)` hai, 20 letters ke liye zyada se zyada lagbhag 400 kadam, aur saare `10^4` codes milkar kuch million kadam. Time complexity `O(t · n²)` hai. Next permutation se upar ginna ek code ke liye `n!` tak kadam lega.

### Space complexity kya hai?

Stack zyada se zyada `n + 1 = 21` frames hai, har ek me kuch numbers: `O(n)` (Python version chhote slices bhi banata hai, kul `O(n²)` letters). Factorial table me 21 numbers hain.

### Dilchasp observations

- Rank aur `k`-vi arrangement **ek doosre ke ulte** hain: baad ke chhote letters ki ginti `rank − 1` ke factorial digits hain, aur `k`-vi arrangement unhe wapas padhti hai.
- Har seat par baad ke chhote letters ki ginti ko permutation ka **Lehmer code** kehte hain. Ye bina kisi search ke permutation ko number me aur wapas badalta hai.
- `smaller` gintiyon ka jod (factorials ke bina) word ke **inversions** ki ginti deta hai: seats ke wo jode jahan bada letter chhote se pehle khada hai. Rank har inversion ko uske block ke size se tolta hai.
- Pehli seat sabse zyada maayne rakhti hai: seat 0 me ek chhota letter `(n − 1)!` words ka hai, jitna baad ki saari seats milkar bhi nahi jod sakti (wo zyada se zyada `(n − 1)! − 1` jodti hain).
- Agar letters repeat ho sakte, to chhote **alag** letter ka har choice ek block shuru karta jiska size multinomial hota, `(m − 1)!` nahi. Idea wahi rehta hai; sirf block size badalta hai.
- Ranking aur unranking contests me ek aam jodi hai: ek problem dono maangti hai, ya ek puzzle list me "`d` kadam aage" jaane ko kehta hai. Dono functions ko paas-paas likhna, same `fact` table aur same 1-based convention ke saath, aadhe bugs se bachata hai.
- Rank is baat ko nazarandaaz karta hai ki letters kaunse hain: sirf unka aapsi kram maayne rakhta hai. `bca`, `efd` aur `xyw` sab ka pattern "beech ka, sabse bada, sabse chhota" hai, aur sab ka rank 4 hai.

### Aam galtiyan

- Sirf seat ke baad ke letters ki jagah word ka har chhota letter ginna.
- Base par 0 lautana aur 0-based rank print karna.
- Factorials ya rank `int` me.
- Block size ke liye `fact[m − 1]` ki jagah `fact[m]` use karna.
- JavaScript me normal numbers use karna: `2^53` se upar ke ranks apne aakhri digits kho dete hain.
- Rank karne se pehle input word sort kar dena: tab har jawab 1 hai.

### Hamare tests kaunse edge cases check karte hain

Ek letter; do letters ke dono words; chaar letters ke liye `3!` ke blocks ke borders; `bac` aur `cab`, jahan used letters ginna galat jaata hai; 5 aur 8 letters ke pehle, aakhri aur beech ke words; 13-letter words jinke ranks `2^31` paar karte hain; 20 letters ke saath rank 1, rank `20!`, rank `19! + 1` aur rank `19 · 19! + 1`; aur 20 tak letters ke `10^4` codes waali files, kai ke ranks `20!` ke paas, jahan upar ginna bekaar hai.

### Interview follow-ups

- "Letters **repeat ho sakte hain**; **alag** words me rank do." Har chhote alag letter ke liye bache letters ki alag arrangements ki ginti jodo, ek multinomial.
- "`10^5` letters ke words, rank kisi prime ke modulo." Baad ke chhote letters seedhe ginna `O(n²)` hai; Fenwick tree unhe right se left chalte hue har ek `O(log n)` me ginta hai.
- "Wo word dhoondho jo is se `d` positions baad hai." Rank karo, `d` jodo, aur `(rank + d)`-vi arrangement dhoondho.
- "Do diye gaye codes ke beech kitne codes hain?" Unke ranks ka farak, minus 1.
- "Bina recursion ke karo." Seats par ek loop, `smaller · (n − 1 − i)!` jodte hue, 1 se shuru karke.
- "Kya code sorted word se **even** ginti ke swaps se pahuncha ja sakta hai?" `smaller` gintiyon ko factorials ke bina jodo: ye inversions ki ginti hai. Agar even hai, to haan; odd hai, to nahi. Do letters ka har swap inversions ki ginti ko odd maatra se badalta hai, to parity tay rehti hai.
- "Code ko **ghatte** dictionary order ki arrangements me rank karo." Doosre sire se position `n! + 1 − rank` hai: pehla word aakhri ban jaata hai.
- "Register vowel se shuru hone waala har code chhod deta hai." Pehle aane waale vowel pehle letters ke blocks gino aur ghatao; non-vowel block ke andar baaki ka aam rank lagta hai.

**Reflection ek naye idea ko purane se jodta hai: 347 jaisa number padhna matlab "3 sau, 4 das, 7 ek"; word ko rank karna matlab "`(n − 1)!` ke itne blocks, `(n − 2)!` ke itne blocks, aur aise hi", wahi place-value idea jahan places factorials hain.**
