## Samasya

**`n` mithai dibbon ke wazan diye hain. Tay karo ki kya wo strict lehar `b[0] < b[1] > b[2] < b[3] > ...` me khade ho sakte hain. Agar ho sakte hain, to dukaan ke niyam wali line print karo: halka half even jagahon par aur bhaari half odd jagahon par, dono half me sabse bhaari pehle. Agar nahi ho sakte, to `-1` print karo. Total `n` `10^5` tak ho sakta hai.**

```text
Input          Output
2              3 5 1 4 1
5              -1
3 1 4 1 5
3
2 2 1
```

Pehli shelf `3 5 1 4 1` banti hai, aur `3 < 5 > 1 < 4 > 1` sach hai. Doosri shelf ki koi lehar hai hi nahi.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhenge, to baad me galtiyan kam hongi.

> **Note:** Is samasya ke do hisse hain jo ek jaise lagte hain. Pehla hissa ek **faisla** hai: kya koi bhi lehar hai? Doosra hissa ek **banawat** hai: ek pakki line banao. Statement wada karta hai ki jab bhi koi lehar chalti hai, pakki line bhi chalti hai. Ye wada hum khud prove karenge, kyunki wahi proof code ke chhote hone ki wajah bhi hai.

Statement ko uske **key hisson** me todte hain:

- **Lehar** ka matlab: har even jagah (0, 2, 4, ...) ek **ghaati** hai, apne padosiyon se halki, aur har odd jagah ek **choti** hai, apne padosiyon se bhaari.
- Nishan **strict** hain. Do barabar wazan agal-bagal ho to lehar hamesha toot jaati hai.
- **Dukaan ka niyam** pakka hai: wazan sort karo, `⌈n / 2⌉` sabse halke ghaatiyon par jaate hain, baaki chotiyon par, aur har group ke andar sabse bhaari pehle.
- Agar koi lehar nahi hai, to **`-1`** print karo.
- Ek dibba apne aap me lehar hai.

Koi bhi logic se pehle, un functions ka dhaancha likhte hain jinhe hum bharenge:

```cpp
void quickSort3(vector<long long>& a, int lo, int hi) {
    // sort a[lo..hi]: random pivot, split into < v, == v, > v
}

vector<long long> waveOrder(vector<long long> a) {
    // sort, build the shop rule's line, check it
    // return the line, or {} if it is not a wave
}
```

Abhi har line nahi pata. Par naam hi plan bata dete hain: sort karo, banao, check karo.

### Input ke baare me sawaal

- Kya do dibbon ka wazan barabar ho sakta hai? **Haan**, aur poori mushkil yahi hai.
- Kya saare dibbon ka wazan barabar ho sakta hai? **Haan.** Tab `n ≥ 2` ke liye jawab `-1` hai.
- Kya wazan pehle se sorted aa sakte hain? **Haan**, ulte bhi, aur pehle badhte phir ghatte bhi.
- Wazan kitna bada? **`10^9` tak**: 32-bit `int` me aa jaata hai.
- Kul kitne dibbe? Saari shelves milakar **`10^5` tak**.

### Tareeke ke baare me sawaal

- Kya hume dukaan ke niyam wali line chahiye, ya koi bhi lehar? **Dukaan ke niyam wali line**, bilkul wahi. Checker output ko akshar-akshar milata hai.
- Kya hum bas line banakar check kar sakte hain? **Haan**, agar hume pata ho ki dukaan ki line toot jaaye to koi lehar nahi banti. Yahi statement ka wada hai, aur hum ise prove karenge.
- Kya apna sort likhna zaroori hai? Statement random pivot aur three-way split wala quick sort maangta hai, aur library sort ki bhi chhoot deta hai. **Asli baat hidden tests hain**: sorted, ulte aur barabar wazan laaparwah quick sort ko tod dete hain.

### Output ke baare me sawaal

- Jis shelf ki lehar nahi, uske liye kya print karein? **`-1`.**
- Ek dibbe ke liye kya print karein? **Uska wazan.**
- Output kitna lamba? `10^5` numbers tak, har shelf ki ek line.

> **Note:** "Kai sahi jawabon me se bilkul yahi ek print karo" wo tareeka hai jisse kai jawabon wali samasya bhi seedhe milaan se check ho sakti hai. Pakka niyam sabse achhe tareeke ka ishaara nahi hai; wo bas jawab ko ek tay kar deta hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
weights 1 2 2 3   ->  2 3 1 2
```

**Kyun ye example?** Beech wala wazan 2, 4 me se do baar aata hai. Dukaan ka niyam ek 2 ko ghaatiyon ke **baayen sire** par aur doosre 2 ko chotiyon ke **daayen sire** par rakhta hai, to dono 2 door-door pahunchte hain. Laaparwah line jaise `1 2 2 3` unhe agal-bagal rakh deti hai.

```text
weights 2 2 2 1 3   ->  -1
```

**Kyun ye example?** 5 dibbon me teen 2. Teen barabar dibbe jo kabhi na chhuen, unhe jagah 0, 2 aur 4 chahiye: saari ghaatiyan. Par tab dibba 1 ek choti par kisi 2 ke bagal me baithta hai, aur choti ko bhaari hona chahiye. Koi lehar nahi banti, jabki koi wazan `⌈5 / 2⌉ = 3` se zyada baar nahi aata.

```text
weights 1 1 1 2 3   ->  1 3 1 2 1
```

**Kyun ye example?** Phir se 5 me teen barabar dibbe, phir se wo jagah 0, 2 aur 4 bharte hain. Is baar wo **sabse halke** dibbe hain, to har choti bhaari hai, aur lehar chal jaati hai. Ek hi ginti do alag jawab deti hai, is par nirbhar ki kaunsa wazan dohraaya gaya hai.

Pehle sample ki pehli shelf, `3 1 4 1 5`, ko apna main example lete hain. Isme ek dohraaya hua wazan hai, `n` odd hai, aur ye haath se check karne layak chhota hai.

Ise sort karo: `s = 1 1 3 4 5`. Yahan `n = 5` aur `m = ⌈5 / 2⌉ = 3`, to halka half `s[0..2] = 1 1 3` hai aur bhaari half `s[3..4] = 4 5`. Ab index 0 se shuru karke jagahen bharo:

```text
place 0 (valley): heaviest of the lighter half left   s[2] = 3
place 1 (peak):   heaviest of the heavier half left   s[4] = 5
place 2 (valley): next of the lighter half            s[1] = 1
place 3 (peak):   next of the heavier half            s[3] = 4
place 4 (valley): last of the lighter half            s[0] = 1
line: 3 5 1 4 1
check: 3 < 5 yes, 5 > 1 yes, 1 < 4 yes, 4 > 1 yes  -> a wave
```

Ab doosri shelf, `2 2 1`. Sort karke `1 2 2`, `m = 2`, halka half `1 2`, bhaari half `2`.

```text
place 0 (valley): s[1] = 2
place 1 (peak):   s[2] = 2
place 2 (valley): s[0] = 1
line: 2 2 1
check: 2 < 2 no  -> not a wave, print -1
```

Kuch observations:

- **Har ghaati dono padosiyon se halki hai, har choti bhaari.** To mote taur par ghaatiyon me halke dibbe aur chotiyon me bhaari dibbe hone chahiye. Sorted wazan ko do half me baantna swabhavik hai.
- **Khatra sirf barabar wazan se hai.** Agar saare wazan alag hain, to halke aur bhaari half me koi bhi bantwara chalta hai, kyunki har halka dibba har bhaari dibbe se strictly halka hai.
- **Mushkil beech wale wazan ki copies hain.** Wo dono half me baith sakti hain, aur agar ghaati wali copy choti wali copy se mil jaaye, to lehar toot jaati hai.

### Brute force

Pehla idea definition ke peeche chalta hai: dibbon ki har line try karo aur lehar dhoondho.

```python
def any_wave(cnt, prev, pos, left):
    if left == 0:
        return True
    for v in list(cnt):
        if cnt[v] == 0:
            continue
        if pos > 0 and not (prev < v if pos % 2 == 1 else prev > v):
            continue
        cnt[v] -= 1
        found = any_wave(cnt, v, pos + 1, left - 1)
        cnt[v] += 1
        if found:
            return True
    return False
```

Ye backtracking ek baar me ek dibba rakhta hai, har bacha hua alag wazan try karta hai, aur jaise hi naya dibba apni jagah ka nishan todta hai, wo shaakh kaat deta hai. Agar koi poori line bach jaaye, to lehar hai, aur tab hum dukaan ke niyam wali line print karte hain. Ye sahi hai. Par sabse bure case me ye lagbhag `n!` lines dekhta hai: 8 dibbon ke liye 40320, 20 dibbon ke liye lagbhag `2.4 · 10^18`. `10^5` dibbon ke liye ye kabhi khatam nahi hoga.

Phir bhi ise rakho. Ye referee hai: chhoti random shelves par fast solution ko bilkul wahi print karna chahiye jo brute force karta hai. Hamare tests isi tarah bane hain.

Isse behtar kya hoga? Complexity ke dabbe:

- **`O(n log n)`**: sorting. Dukaan ka niyam khud sorted wazan ki baat karta hai, to ye dabba swabhavik hai.
- **`O(n)`**: counting ke saath ek pass. Ye "kya lehar hai?" ka jawab de sakta hai (kaise, ye dekhenge), par "sorted half kram se print karo" ka nahi.
- `10^5` dibbon par `O(n log n)` se dheema kuch bhi bekaar hai.

### Optimal

Plan seedha hai: sort karo, dukaan ke niyam wali line banao, har padosi jodi check karo, line ya `-1` print karo. Do sawaal bache hain. Tooti hui dukaan line is baat ka saboot kyun hai ki koi lehar nahi banti? Aur jab hidden tests quick sort par hamla karte hain, to surakshit sort kaise karein?

**Hissa 1: dukaan ki line kya compare karti hai.** Maano `s` sorted wazan hain, `m = ⌈n / 2⌉`. Niyam deta hai

```text
b[2i]     = s[m - 1 - i]     (valleys: the lighter half, heaviest first)
b[2i + 1] = s[n - 1 - i]     (peaks: the heavier half, heaviest first)
```

Lehar ko do tarah ke checks chahiye:

- `b[2i] < b[2i + 1]`, yaani `s[m − 1 − i] < s[n − 1 − i]`. Dono sorted indexes `n − m = ⌊n / 2⌋` door hain.
- `b[2i + 1] > b[2i + 2]`, yaani `s[n − 1 − i] > s[m − 2 − i]`. Ye indexes `⌊n / 2⌋ + 1` door hain.

Sorted list ke baare me key baat ye hai: `s[j] < s[j + g]` tabhi fail hota hai jab `s[j] = s[j + g]`, aur tab unke beech ka har item bhi barabar hai. Yaani ek wazan `s` ki lagataar `g + 1` jagahen bharta hai. Dono gaps kam se kam `⌊n / 2⌋` hain, isliye:

**Agar koi wazan `⌊n / 2⌋` se zyada baar nahi aata, to har check pass hota hai, aur dukaan ki line ek lehar hai.**

**Hissa 2: jab koi wazan zyada baar aaye.** Ab dikhate hain ki is case me koi lehar banti hi nahi, siwaye ek khaas case ke jahan dukaan ki line phir bhi chalti hai.

- Barabar dibbe kabhi padosi nahi ho sakte. `n` jagahon me zyada se zyada `⌈n / 2⌉` dibbe ek doosre se bach sakte hain (har doosri jagah). To jo wazan `⌈n / 2⌉` se zyada baar aaye, wo har lehar ko namumkin bana deta hai.
- Agar `n` even hai, to `⌈n / 2⌉ = ⌊n / 2⌋`, to baat khatam: `n / 2` se zyada copies matlab `-1`.
- Agar `n` odd hai, maano `n = 2k + 1`, to ek gap bachta hai: theek `k + 1` copies wala wazan. `2k + 1` jagahon me `k + 1` dibbe jo kabhi na chhuen, unhe **bilkul** jagah 0, 2, 4, ..., `2k` leni padti hain: saari ghaatiyan. Ghaati apne padosiyon se halki honi chahiye, to baaki har dibba bhaari hona chahiye. Ye tabhi chalta hai jab dohraaya hua wazan **sabse halka** wazan ho. Agar hai, to dukaan ka niyam theek yahi `k + 1` copies halke half me daalta hai (wo `k + 1` sabse chhote hain), saari ghaatiyon par, aur har choti bhaari hai: lehar. Agar wo sabse halka nahi hai, to koi lehar nahi banti.

Sab jodkar, pakki shart ye hai:

```text
a wave exists  <=>  every weight appears at most floor(n / 2) times,
                    or n is odd and the lightest weight appears (n + 1) / 2 times
```

Aur har us case me jahan lehar banti hai, dukaan ki line ek lehar hai. To **dukaan ki line banao aur check karo**: agar check fail ho, to `-1` sahi hai. Code me counting wale niyam ki zaroorat bhi nahi. Check zyada seedha hai aur galat nahi ho sakta.

> **Note:** Counting wala niyam phir bhi jaanne layak hai. Ye haan ya na wale sawaal ka jawab `O(n)` me hash map se deta hai, bina sort kiye. Aur theek yahi niyam dono wrong solutions galat samajhte hain, jaisa hum dekhenge.

Dukaan ka niyam har half **sabse bhaari pehle** kyun leta hai? Beech wale wazan `v` ki copies dekho. Kuch halke half ke aakhir me ho sakti hain, kuch bhaari half ki shuruaat me. Sabse bhaari pehle se halke half ki `v` copies line ke **baayen** sire par (jagah 0, 2, ...) aur bhaari half ki `v` copies **daayen** sire par (aakhri chotiyan) pahunchti hain. Dono group ulte siron par dhakel diye jaate hain, to wo tabhi milte hain jab copies itni zyada hon ki line bhar dein. Theek yahi upar wali ginti ki seema hai.

**Hissa 3: surakshit sort.** Hidden tests me `10^5` wazan hain jo pehle se sorted hain, ulte hain, pehle badhte phir ghatte hain, aur sab barabar hain. Yahi wo inputs hain jinke baare me lesson ne chetaaya tha.

Us quick sort ka kaam gino jo hamesha **pehla item** pivot leta hai, sorted wazan par. Pivot apni range ka sabse chhota item hai, to partition baayen kuch nahi daalta aur baaki sab daayen. Har call ek item chheel deta hai:

```text
call 1: range of 100000 items, 99999 comparisons, pivot lands at 0
call 2: range of 99999 items,  99998 comparisons, pivot lands at 1
call 3: range of 99998 items,  99997 comparisons, pivot lands at 2
...
total: 99999 + 99998 + ... + 1 = 4999950000 comparisons, 100000 calls deep
```

Lagbhag `5 · 10^9` comparisons: C++ me kai second. Aur 100000 nested calls stack ki seema ke paas hain. Ulti list bhi utni hi buri hai: pehla item sabse bada hai. Sab barabar wazan bhi bure hain, kyunki two-way partition har barabar item ko ek hi taraf bhejta hai.

**Random pivot** sorted aur ulte input ko theek karta hai: random chunaav ke liye koi input bura nahi. **Three-way split** barabar wazan ko theek karta hai: pass pivot ke barabar har item ko beech ke ek block me daal deta hai, aur us block ko dobara chhua nahi jaata. Humne `10^5` items par gina:

```text
input              first-item pivot           random pivot, three-way split
random             about 2 * 10^6             about 2.2 * 10^6 comparisons
sorted             4999950000                 about 2.1 * 10^6
all equal          4999950000                 100000 (one pass, done)
```

Three-way split lesson ke Dutch national flag pass jaisa chalta hai. Teen pointers har step se pehle ye niyam sach rakhte hain:

```text
a[lo..lt-1]  < v      a[lt..i-1] == v      a[i..gt] not seen yet      a[gt+1..hi] > v
```

`a[i]` dekho. Agar wo `v` se chhota hai, to use chhote zone me swap karo aur `lt` aur `i` aage badhao. Agar bada hai, to `a[gt]` se swap karo aur `gt` peeche lao, par `i` ko **mat** hilao: `gt` se aaya item abhi dekha nahi gaya. Agar barabar hai, to bas `i` aage badhao. Jab `i` `gt` ke paar chala jaaye, range teen blocks me bant chuki hai, aur sirf bahar wale do ko sort karna hai.

Phir **chhoti side me recurse karo** aur badi side par loop chalao. Har recursive call ko parent ki range ka zyada se zyada aadha milta hai, to stack ki gehraai zyada se zyada lagbhag `log2(10^5) ≈ 17` hai, random chunaav kuch bhi karein.

Pseudocode:

```text
quickSort3(a, lo, hi):
    while lo < hi:
        v = a[random index in lo..hi]
        three-way pass: a[lo..lt-1] < v, a[lt..gt] == v, a[gt+1..hi] > v
        if the left block is smaller:
            quickSort3(a, lo, lt - 1);  lo = gt + 1
        else:
            quickSort3(a, gt + 1, hi);  hi = lt - 1

waveOrder(a):
    s = sorted copy of a;  m = (n + 1) / 2
    for i in 0 .. n-1:
        b[i] = s[m - 1 - i/2] if i is even, else s[n - 1 - i/2]
    if some neighbour pair breaks the wave: return empty
    return b
```

Chalo three-way pass ek baar chalate hain, doosre sample ki pehli shelf `1 1 2 1 3` par, pivot `v = 1` ke saath:

```text
start: lt = 0, i = 0, gt = 4     1 1 2 1 3
a[0] = 1 == v: i = 1             1 1 2 1 3
a[1] = 1 == v: i = 2             1 1 2 1 3
a[2] = 2 >  v: swap with a[4], gt = 3     1 1 3 1 2
a[2] = 3 >  v: swap with a[3], gt = 2     1 1 1 3 2
i = 2 <= gt = 2: a[2] = 1 == v: i = 3     1 1 1 3 2
i > gt: stop. Blocks: < v empty, == v is a[0..2], > v is a[3..4]
```

Sirf `3 2` sort karna bacha hai, ek aur call. Phir `s = 1 1 1 2 3`, `m = 3`, aur line `s[2] s[4] s[1] s[3] s[0] = 1 3 1 2 1` hai. Teeno 1 ghaatiyon par hain aur check pass hota hai.

Ye us sort ke frames hain, calls neeche jaate aur wapas aate hue. Maano range `3..4` ka random pivot 3 hai:

```text
quickSort3(0..4)   pivot 1: blocks  < v = 0..-1,  == v = 0..2,  > v = 3..4
  left block (0 items) is smaller: quickSort3(0..-1) returns at once
  loop goes on with lo = 3: range 3..4 holds 3 2
  pivot 3: blocks  < v = 3..3,  == v = 4..4,  > v = 5..4
    right block (0 items) is smaller: quickSort3(5..4) returns at once
    loop goes on with hi = 3: one item, the while loop ends
quickSort3(0..4)   returns: 1 1 1 2 3
```

Stack me kabhi do se zyada frames nahi the. Bada block hamesha loop sambhalta hai, naya frame nahi.

Dukaan ke niyam ka ek aur run, even `n` ke saath aur median `n / 2` baar dohraaya hua: `5 5 5 1 9 9`. Sort karke `1 5 5 5 9 9`, `m = 3`. Halka half `1 5 5` hai, bhaari half `5 9 9`.

```text
valleys, heaviest first: 5 5 1      peaks, heaviest first: 9 9 5
line: 5 9 5 9 1 5
check: 5 < 9, 9 > 5, 5 < 9, 9 > 1, 1 < 5  -> a wave
```

**Kyun ye example?** 6 dibbon me 5 ki teen copies, jitni even `n` me sabse zyada chal sakti hain. Halke half ki do copies jagah 0 aur 2 par gayin, baayen sire par. Bhaari half ki copy aakhri choti, jagah 5, par gayi, daayen sire par. Unke beech 9 aur 1 khade hain, to koi do 5 nahi chhoote.

Ab sabse lalchaane wala galat mod. Ek learner dono half **sabse halka pehle**, shuruaat se bharta hai:

```text
b[2i]     = s[i]
b[2i + 1] = s[m + i]
```

`1 2 2 3` par ye `1 2 2 3` deta hai, aur `2 > 2` fail hota hai. Learner `-1` print karta hai, jabki `2 3 1 2` ek lehar hai. Kya hua? Halke half ka aakhri dibba aur bhaari half ka pehla dibba beech wale wazan ki do copies hain, aur aage se bharne wala kram unhe **agal-bagal** rakh deta hai, jagah 1 aur 2 par. Choti wala check ab sirf `⌈n / 2⌉ − 1` door ke indexes compare karta hai, to median ki `n / 2` copies hi use todne ke liye kaafi hain.

**Seekh: kai barabar median ho to dono half bhaari sire se bharo. Ulta kram barabar copies ko line ke ulte siron par dhakel deta hai.**

Doosra galat mod yaad se likha gaya counting niyam hai. "Koi do barabar padosi nahi" ki jaani-maani seema `⌈n / 2⌉` hai, to learner likhta hai: agar koi wazan `⌈n / 2⌉` se zyada baar aaye to `-1` print karo, warna dukaan ki line bina check kiye print karo. `2 2 2 1 3` par ye `2 3 2 2 1` print karta hai, jo lehar nahi hai. `⌈n / 2⌉` ki seema "barabar padosi nahi" ke liye sahi hai, par lehar ko zyada chahiye: jab dohraaya wazan ghaatiyan bhare, to use sabse halka bhi hona chahiye.

Teesra galat mod zyada sudhaar kar deta hai: "`n / 2` (integer division) se zyada copies matlab `-1`". Even `n` ke liye ye bilkul sahi hai. Odd `n` ke liye ye `1 1 1 2 3` ko rad kar deta hai, jahan sabse halka wazan ghaatiyan bharta hai aur `1 3 1 2 1` chalta hai. Ye ek akele dibbe ko bhi rad kar deta hai: `n / 2 = 0`, aur ek copy 0 se zyada hai.

**Seekh: jab counting niyam me koi khaas case ho, to niyam yaad rakhne se behtar hai jawab banakar check karna.**

Hamare references me recursion kitna gehra hai? Chhoti side pehle rakhne se `10^5` dibbon ke liye zyada se zyada lagbhag 17 frames. Python reference list comprehensions, `less + equal + more`, use karta hai aur dono sides par recurse karta hai. Random pivot ke saath `10^5` items par uski gehraai lagbhag 40 hai, seema se bahut neeche.

## Code likho

Agar proof aur pseudocode ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya pivot `lo..hi` ke andar random chuna gaya hai, hamesha `a[lo]` ya `a[hi]` nahi? Haan.
- Three-way pass me, `a[gt]` se swap ke baad kya `i` wahin rukta hai? Haan, wo item naya hai.
- Kya loop dono bahar wale blocks me se **chhote** me recurse karta hai? Haan.
- `m = (n + 1) / 2`, halke half ka size. `n = 1` ke liye `m = 1` aur line wahi ek dibba hai. Haan.
- Ghaati `i` (even) `s[m − 1 − i / 2]` leti hai, choti `i` (odd) `s[n − 1 − i / 2]` leti hai. `i = 0` aur `i = 1` ke liye ye dono half ke sabse bhaari hain. Haan.
- Check even `i` par `<` aur odd `i` par `>` use karta hai, dono strict. Haan.

[[code-tabs]]

Dhyaan do ki proof wala counting niyam code me hai hi nahi. Proof batata hai ki check kaafi hai; code bas banata aur check karta hai.

> **Note:** Java ka `int[]` par `Arrays.sort` bhi ek quick sort hai (dual pivot). Ye sorted aur barabar input par tez hai, par uske khilaaf bane khaas inputs maujood hain. Jin judges par khuli hacking hoti hai, wahan pehle array shuffle karo, ya `Integer[]` sort karo: object arrays merge par based sort use karte hain. Random pivot wale hamare `quickSort3` ka koi bura input nahi.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: sorted wazan, dono half se ek-ek karke bharti jagahen, aur wo check jo doosri shelf par toot jaata hai.

[[visual:wave-dry-run]]

### Time complexity kya hai?

Random pivot wale three-way quick sort se sort karne me expected **`O(n log n)`** time lagta hai: `10^5` dibbon ke liye lagbhag `2 · 10^6` comparisons, har input shape ke liye, sorted aur barabar bhi. Line banana aur check karna `O(n)` hai. Time complexity saari shelves milakar expected **`O(n log n)`** hai. Fixed pivot wala sort anti tests par `O(n^2)` hai: lagbhag `5 · 10^9` comparisons.

```text
total n      first-item pivot, sorted input      random pivot, three-way
1000         499500                               about 10^4
70000        about 2.45 * 10^9                    about 1.4 * 10^6
100000       about 5 * 10^9                       about 2.1 * 10^6
```

### Space complexity kya hai?

Sorted copy aur line ke liye `O(n)`, aur chhoti side me recurse karne par `O(log n)` stack frames.

### Dilchasp observations

- Poori mushkil ek wazan hai: **median**. Usse halke wazan ghaatiyon me jaate hain, usse bhaari chotiyon me, aur sirf uski copies dono taraf pahunch sakti hain.
- Pakki shart me ek asamaanta hai: odd `n` me **sabse halka** wazan `(n + 1) / 2` jagahen bhar sakta hai, sabse bhaari nahi. Wajah ye hai ki ghaatiyan chotiyon se ek zyada hain. Agar lehar choti se shuru hoti (`b[0] > b[1] < ...`), to khaas case sabse bhaari wazan ko milta.
- "Koi barabar padosi nahi" aur "strict lehar" ek jaise lagte hain par unki seemayen alag hain: `⌈n / 2⌉` ke saamne `⌊n / 2⌋` aur ek khaas case.
- Haan ya na wale sawaal ko sirf ginti aur minimum chahiye, hash map se `O(n)`. Pakki line ko half kram se chahiye, isliye sorting se bacha nahi ja sakta.
- Anti tests koi anokhi cheez nahi. Sorted data, ulta data aur kai barabar values wahi hain jo asli dukaanen, school aur railway roz banate hain.

### Aam galtiyan

- Half ko sabse halka pehle bharna: median ki copies beech me mil jaati hain.
- `⌈n / 2⌉` se faisla karna: dohraaye gaye beech wale wazan par tooti line print hoti hai.
- Odd `n` ke liye `n / 2` se faisla karna: ghaatiyan bharne wale sabse halke wazan ko, aur ek akele dibbe ko bhi, rad kar deta hai.
- Pehle ya aakhri item ko pivot lene wala quick sort: sorted ya ulte input par `O(n^2)` aur `10^5` frames gehra.
- Random pivot ke saath two-way partition: saare wazan barabar hon to phir bhi `O(n^2)`.
- Check me `<` ki jagah `<=`: barabar padosiyon wali line maan li jaati hai.
- `⌈n / 2⌉` ki jagah `n / 2` par baantna: odd `n` me ghaatiyon ko ek dibba kam milta hai.

Fast solution par bharosa karne se pehle, use kai chhoti random shelves par brute force se milao, 1 se 4 jaisi chhoti wazan range ke saath, taaki barabar wazan aam hon. Ye **stress test** aage se bharne wala bug aur dono counting bugs seconds me pakad leta hai.

### Edge cases jo hamare tests check karte hain

Ek dibba, do barabar dibbe, galat kram me do alag dibbe, 5 me 3 baar beech wala wazan (lehar nahi), 7 me 4 baar sabse halka wazan (lehar hai), even `n` me median ki theek `n / 2` copies, ek copy zyada, saare wazan barabar, 7 dibbon wali `10^4` shelves, aur `10^5` wazan jo sorted, ulte, pehle badhte phir ghatte, aur sab barabar hain, jahan fixed pivot wala quick sort time se bahar chala jaata hai.

### Interview follow-ups

- "Koi bhi lehar chalegi, kya ise expected `O(n)` time me kar sakte ho?" Haan. Quickselect se median dhoondho, phir uske aas-paas ek three-way pass karo jisme index `i` jagah `(1 + 2i) mod (n | 1)` par map hota hai: bade items baayen se chotiyan bharte hain, chhote items daayen se ghaatiyan bharte hain, aur median ki copies unke beech pahunchti hain. Ise prove karne me dhyaan chahiye, aur isse bani line dukaan wali nahi hoti.
- "Agar lehar strict na ho, `b[0] ≤ b[1] ≥ b[2] ≤ ...`?" Tab lehar hamesha banti hai: sort karo aur har jodi `(1, 2)`, `(3, 4)`, ... swap karo. Aur bhi seedha: ek pass jo nishan galat hone par `b[i]` aur `b[i + 1]` swap kare.
- "Sirf haan ya na batana ho?" Hash map se har wazan gino, minimum dhoondho, aur pakki shart lagao: `O(n)`.
- "Lehar ghaati ki jagah choti se shuru ho?" Sab ulta karo: bhaari half even jagahon par jaata hai, aur odd wala khaas case sabse bhaari wazan ka hota hai.
- "Kitni lehrein hain?" Ye dohraayi values wali ginti ki samasya hai, kaafi mushkil; chhote `n` ke liye backtracking brute force unhe gin sakta hai.

**Seekh: jawab tha sort karo, baanto, har half ulta karo, check karo. Proof ne dikhaya ki sirf median ki copies takra sakti hain, ki half ulte karna unhe tab tak alag rakhta hai jab tak ye mumkin ho, aur ki random pivot ke saath three-way split hi sort ko un sorted, ulte aur barabar inputs par tez rakhta hai jinse tests bane hain.**
