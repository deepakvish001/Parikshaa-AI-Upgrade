## Samasya

**Tokens `1, 2, ..., n` me se `k` alag tokens chuno jinke numbers ka jod theek `S` ho. Tareekon ko dictionary kram me list karo (har tareeka badhte kram me likha), aur unme se pehle `m` print karo, ek line ke baad jisme likha ho ki tum kitne print kar rahe ho.**

```text
Input          Output
1              3
6 3 10 5       1 3 6
               1 4 5
               2 3 5
```

1 se 6 tak ke teen tokens theek teen tareekon se 10 bante hain. Ye `m = 5` se kam hai, to teeno print hote hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye chhupe topic wali ladder problem hai. "Tareeke list karo" aur "`n` me se `k` chuno" **backtracking** ki taraf ishaara karte hain. Par `n` 60 ho sakta hai, aur 30 tokens ke `10^17` se zyada groups hain. Yahan backtracking sirf **pruning** ke saath bachti hai: har us branch ko rokna jo kisi tareeke tak nahi pahunch sakti. Doosra idea ek chhoti **greedy** baat hai: bache tokens ka sabse chhota aur sabse bada jod nikalna aasaan hai, kyunki wo sabse chhote aur sabse bade tokens use karte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Tokens **lagataar** numbers `1 .. n` hain. Ye bahut maayne rakhega.
- Tareeka `k` **alag** tokens ka set hai, badhte kram me likha.
- Uska jod **theek** `S` hona chahiye.
- Tareeke **dictionary kram** me list hote hain, aur hum sirf **pehle `m`** print karte hain.
- Pehle ginti ki line, phir tareeke. Koi tareeka na ho to sirf `0`.
- 20 tak sawaal, `n ≤ 60`, `S ≤ 2000`, `m ≤ 50`.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
vector<vector<int>> firstWays(int n, int k, long long s, int m);  // the first m ways, in order
```

### Input ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Tab akela tareeka token `S` hai, agar `S ≤ n`.
- Kya `k` `n` ke barabar ho sakta hai? **Haan.** Tab akela group saare tokens hain, jod `n(n + 1) / 2`.
- Kya `S` namumkin ho sakta hai? **Haan**: bahut chhota, bahut bada, ya (`k = 1` ke saath) `n` se bada.

### Output ke baare me sawaal

- Har sawaal ki kitni lines? `1 + c`, jahan `c = min(m, number of ways)`.
- Kis kram me? Dictionary kram: pehle numbers compare karo, phir doosre, aur aise hi.
- Kya lakhon tareeke ho sakte hain? **Haan**, par hum zyada se zyada 50 print karte hain.

### Speed ke baare me sawaal

- `k` tokens ke kitne groups hain? `C(60, 30)` lagbhag `1.2 · 10^17` hai. List karne ke liye **bahut** zyada.
- To time un tareekon ki ginti par nirbhar hona chahiye jo hum **print** karte hain, saare groups par nahi. Ise **output-sensitive** search kehte hain.
- Recursion kitni gehri hai? Zyada se zyada `k ≤ 60` levels. Ye bahut chhota hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 6, k = 3, S = 10   ->  1 3 6 / 1 4 5 / 2 3 5
```

**Kyun ye example?** Ye pehla sample hai, haath se list karne layak chhota. Ye kram dikhata hai: `1 3 6` `1 4 5` se pehle (pehle numbers barabar, phir 3 < 4), aur dono `2 3 5` se pehle.

```text
n = 10, k = 4, S = 32, m = 1   ->  5 8 9 10
```

**Kyun ye example?** Ye doosre sample se hai. 4 tokens ka sabse bada jod `7 + 8 + 9 + 10 = 34` hai, aur 32 uske theek neeche hai. Har tareeka bade tokens use karta hai. Jo search `1 2 3 ...` se shuru hoti hai aur "bahut bada" sirf aakhir me notice karti hai, wo aise bahut saare groups me bhatakti hai jo kabhi 32 tak nahi pahunch sakte. Ye chhote roop me anti test ka idea hai.

```text
n = 5, k = 2, S = 20   ->  0
```

**Kyun ye example?** 1 se 5 tak ke do tokens zyada se zyada 9 bante hain. Jawab "koi tareeka nahi" hai. Acchi search ye bilkul pehle step par jaanti hai, kuch aazmaye bina.

### Kaunsa auzaar, aur kyun

Clue "pehle tareeke kram me list karo" backtracking ka clue hai: tareeka ek-ek token badhte kram me banao, aur tareeke apne aap dictionary kram me nikalte hain. Size, `C(60, 30)`, kehta hai ki saadi search bekaar hai, to hume **bounds ke saath pruning** chahiye. Bounds ek greedy nazariye se aate hain: `r` aur tokens ka sabse chhota jod `r` sabse chhote available tokens use karta hai, aur sabse bada `r` sabse bade. Kyunki tokens lagataar hain, ye do bounds sirf seemayein nahi, **exact** hain: inke beech ka har jod banaya ja sakta hai. To hum har mari branch turant rok sakte hain, aur search sirf un branches par kaam karti hai jo kisi tareeke par khatam hoti hain.

### Brute force

`k` tokens ke saare groups dictionary kram me dekho, aur jod `S` wale rakho:

```text
for group in all k-subsets of 1..n, in dictionary order:
    if sum(group) == S:
        print group; count += 1
        if count == m: stop
```

Python me `itertools.combinations` groups theek isi kram me deta hai, to hamara `brute.py` kuch lines ka hai. `n ≤ 16` ke liye ye theek hai. `n = 60` ke liye ye ek bhi tareeka paane se pehle, ya ye kehne se pehle ki koi nahi, `10^17` steps le sakta hai.

Backtracking me swaabhavik "pehli koshish" thodi behtar hai: branch tab roko jab uska jod `S` se pehle hi **upar** ho. Hamara `slow-only-low-bound.cpp` yahi karta hai. Ye ulti samasya par fail hota hai: jin branches ke tokens kabhi `S` tak pahunchne ke liye bahut **chhote** hain, wo neeche tak dekhi jaati hain. Jab `S` sabse bade jod ke kareeb ho, to lagbhag har branch aisi hoti hai, aur search bahut der chalti hai.

### Optimal

**Step 1: badhte kram me banao.** Adhoora tareeka chune hue tokens ki list `path` hai, sab agle chune ja sakne wale token se chhote. Agla token `v` hum chhote se bade aazmate hain. Kyunki har tareeka badhte kram me likha hai, aur har jagah hum pehle chhote tokens aazmate hain, tareeke dictionary kram me bante hain. To "pehle `m` tareeke" bas wo pehle `m` hain jo search dhoondhti hai.

**Step 2: do bounds.** Maan lo `r` aur tokens chunne hain, sab kam se kam `v`, aur unka jod `rem` hona chahiye. Tab:

- `v .. n` me se `r` tokens ka **sabse chhota** jod `v + (v + 1) + ... + (v + r - 1) = r · v + r (r - 1) / 2` hai;
- **sabse bada** jod `(n - r + 1) + ... + n` hai.

Agar `rem` is range ke bahar hai, to yahan se koi tareeka nahi. Agar agla token `v` tay karo, to baaki `v + 1 .. n` me se `r - 1` tokens hain jinka jod `rem - v` hai, aur `v` plus baaki ka sabse bada jod `v + (r - 1) · n - (r - 1)(r - 2) / 2` hai.

**Step 3: bounds exact hain.** Ye key baat hai. **Lagataar** tokens ke saath sabse chhote aur sabse bade ke beech ka har jod banaya ja sakta hai. Sabse chhoti choice se shuru karo, `v, v + 1, ..., v + r - 1`. Sabse bade token ko 1 badhaao jab tak wo `n` na ho, phir agle ko, aur aise hi. Har kadam jod ko theek 1 badhaata hai aur tokens alag aur badhte rakhta hai. Tum sabse badi choice, `n - r + 1, ..., n`, par khatam hote ho, beech ke har jod se guzar kar.

To "jod do bounds ke beech hai" sirf zaroori nahi, **kaafi** bhi hai: jo branch test paas karti hai wo hamesha kam se kam ek tareeke tak jaati hai.

**Step 4: do tests wala loop.** Agle token `v` ke loop me:

```text
pick(start, r, rem):
    if r == 0: record path; return
    for v in start .. n - r + 1:
        low  = r * v + r * (r - 1) / 2                 # v and the next r - 1 tokens
        if low > rem: break                             # a bigger v only raises low
        high = v + (r - 1) * n - (r - 1) * (r - 2) / 2  # v and the r - 1 largest tokens
        if high < rem: continue                         # v is too small, try a bigger one
        path.push(v); pick(v + 1, r - 1, rem - v); path.pop()
        if m ways are recorded: return
```

`break` surakshit hai kyunki `low` `v` ke saath badhta hai: ek baar bahut bada hua, to har baad ka `v` aur bura hai. `continue` zaroori hai kyunki `high` bhi `v` ke saath badhta hai: chhota `v` bahut chhota ho sakta hai, par bada fit ho sakta hai.

**Step 5: ye tez kyun hai.** Hum jis bhi branch me jaate hain wo dono tests paas karti hai, to Step 3 se wo ek tareeke tak jaati hai. To search kabhi mari branch me nahi jaati. Ek tareeka dhoondhne me zyada se zyada `k` levels lagte hain, aur har level par loop `v` ki zyada se zyada `n` values chhodta hai. To har print hua tareeka lagbhag `k · n` steps leta hai, aur poora sawaal lagbhag `m · k · n`, jo zyada se zyada `50 · 60 · 60 = 180000` steps hai. Ise `10^17` se compare karo.

### Pehle sample ka haath se run

`n = 6`, `k = 3`, `S = 10`. Hum `pick(start, r, rem)` likhte hain.

```text
pick(1, 3, 10):
  v = 1: low = 3 + 3 = 6 <= 10, high = 1 + 2*6 - 1 = 12 >= 10   choose 1
    pick(2, 2, 9):
      v = 2: low = 4 + 1 = 5, high = 2 + 6 = 8 < 9              skip
      v = 3: low = 7, high = 3 + 6 = 9 >= 9                     choose 3
        pick(4, 1, 6): v = 4, 5: high = v < 6, skip; v = 6: choose 6 -> way 1 3 6
      v = 4: low = 9, high = 10                                  choose 4
        pick(5, 1, 5): v = 5: choose 5 -> way 1 4 5
      v = 5: low = 11 > 9                                        break
  v = 2: low = 9 <= 10, high = 2 + 11 = 13                       choose 2
    pick(3, 2, 8):
      v = 3: low = 7, high = 9                                    choose 3
        pick(4, 1, 5): v = 4: skip; v = 5: choose 5 -> way 2 3 5
      v = 4: low = 9 > 8                                         break
  v = 3: low = 12 > 10                                           break
```

Teen tareeke, dictionary kram me. Dhyan do ki koi branch dead end nahi thi: har "choose" kisi tareeke tak gaya. Chhodi gayi values (doosre level par `v = 2`, teesre par `v = 4, 5`) gehre jaane se **pehle** hi rad ho gayin.

### Bade jod ka haath se run

Doosre sample ka pehla sawaal, `n = 10`, `k = 4`, `S = 32`, `m = 1`, upper bound ko kaam karte dikhata hai.

```text
pick(1, 4, 32):
  v = 1: high = 1 + 3*10 - 3 = 28 < 32     skip
  v = 2: high = 29 < 32                     skip
  v = 3: high = 30;  v = 4: high = 31       skip, skip
  v = 5: low = 4*5 + 6 = 26, high = 32      choose 5
    pick(6, 3, 27):
      v = 6: high = 6 + 2*10 - 1 = 25 < 27  skip
      v = 7: high = 26 < 27                 skip
      v = 8: low = 24 + 3 = 27, high = 27   choose 8
        pick(9, 2, 19): v = 9: low = 19, high = 19   choose 9
          pick(10, 1, 10): v = 10            choose 10 -> way 5 8 9 10
```

Search kul sirf 5 calls me jaati hai. 5 se neeche ke chaar tokens ek-ek formula se rad hote hain, gehre jaaye bina. Upper bound ke bina yahi sawaal 352 calls karta hai; `n = 24`, `k = 10` aur top se 2 neeche ke jod ke saath ye 4.5 million se zyada ke against 11 calls hai.

```text
n, k     S (2 below the top)   calls without the upper bound   calls with both bounds
10, 4    32                    352                             5
16, 6    79                    14741                           7
20, 8    130                   263320                          9
24, 10   193                   4537838                         11
```

Baayan column table me har kadam neeche 15 guna se zyada badhta hai; `n = 60` par ye kisi bhi computer ki pahunch se bahut bahar hai. Daayan column bas `k + 1` hai: tareeke ke har token ki ek call, aur root.

### Wrong turns

**Wrong turn 1: sirf lower bound.** "Jod paar hone par roko" wo pehli pruning hai jo sab likhte hain. Ye sahi hai, par aadha hissa chhod deta hai: jo branches bahut chhoti hain. `n = 60`, `k = 30` aur top jod `1365` ke kareeb `S` ke saath, search `1, 2, 3, ...` se shuru hoti hai aur maanne se pehle ki chhote tokens kaam nahi karenge, groups ki khagoliya ginti dekhti hai. Hamare anti tests theek yahi hain.

**Wrong turn 2: top jod me off-by-one.** `r` sabse bade tokens `n - r + 1, ..., n` hain. `n - r, ..., n - 1` likhne se token `n` kho jaata hai, to jin branches ko `n` chahiye wo namumkin lagti hain. Pehla sample hi ise tod deta hai: `1 3 6` ko token 6 chahiye.

**Wrong turn 3: bade tokens pehle.** `v` ko `n` se 1 tak neeche aazmana bhi tez ho sakta hai (ye wahi search hai, aaine me), par ye dictionary kram me **aakhri** tareeke dhoondhta hai, pehle nahi. `m` agar tareekon ki ginti se chhota ho, to output galat hai. Loop ka kram hi output ka kram hai.

**Wrong turn 4: token dohraana.** `pick(v + 1, ...)` ki jagah `pick(v, ...)` bulana `2 4 4` allow karta hai. Tokens alag hone chahiye.

**Wrong turn 5: pehle saare tareeke ginna.** "Ginti pehle print karo" kuch logon ko **saare** tareeke ginne ke liye lubhaata hai, jo khagoliya ho sakte hain. Hume sirf `min(m, all ways)` chahiye, to hum `m` par rukte hain. C me, jo chalte-chalte print karta hai, hum wahi pruned search ek baar ginne ke liye (`m` par rukte hue) aur ek baar print karne ke liye chalate hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya loop `v` ko upar ki taraf aazmata hai? Haan, dictionary kram ke liye.
- Kya ye `n - r + 1` par rukta hai? Haan, taaki `r` tokens ab bhi fit hon.
- Kya `low` test `break` aur `high` test `continue` hai? Haan.
- Kya `m` tareeke milte hi search lautti hai? Haan, har level par.
- Kya path ki **copy** save hoti hai, khud path nahi? Haan. List object save karne se search aage badhne par har save kiya tareeka badal jaata (ladder lesson ka jaal 3).

Languages par kuch baatein:

- **C++**: global `vector<int> path` aur `vector<vector<int>> ways`; `ways.push_back(path)` copy karta hai.
- **Java**: `depth` index ke saath `int[] path`; `Arrays.copyOf(path, depth)` copy save karta hai.
- **Python**: `ways.append(path[:])`; slice hi copy hai.
- **C**: search har tareeka turant print karti hai; pehla pruned pass tareeke (`m` tak) ginta hai taaki ginti ki line pehle aaye.
- **JavaScript**: `path.slice()` copy karta hai. Numbers chhote rehte hain, to saade numbers exact hain.

[[code-tabs]]

Pruning loop ke andar do lines hai, aur wahi `10^17` steps aur kuch hazaar ke beech ka poora farak hai.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain: har token tabhi chuna jaata hai jab baaki ab bhi theek banaya ja sake, aur har tareeka aakhri token rakhne par record hota hai.

[[visual:raffle-tokens-dry-run]]

### Time complexity kya hai?

Jis bhi branch me jaate hain wo ek tareeke tak jaati hai (Step 3), aur hum `m` tareekon ke baad rukte hain. Har tareeke ko zyada se zyada `k` choices chahiye, aur har choice zyada se zyada `n` values par loop karti hai. To **time complexity** har sawaal O(m · k · n) hai, zyada se zyada lagbhag `1.8 · 10^5` steps, plus output. 20 sawaalon ke liye ye kuch million steps hai.

### Space complexity kya hai?

Path aur recursion ke liye O(k), plus save kiye tareekon ke liye O(m · k). Recursion zyada se zyada 60 calls gehri hai, to yahan kisi language ko bada stack nahi chahiye, kuch doosri S5 problems ki gehri recursions ke ulat.

### Beech ka har jod banaya ja sakta hai, iska proof ek baar phir

Chalo Step 3 ko ek chhote case par check karte hain: `1 .. 6` me se `r = 3` tokens. Sabse chhota `1 2 3` (6) hai, sabse bada `4 5 6` (15). Chaal:

```text
1 2 3 (6) -> 1 2 4 (7) -> 1 2 5 (8) -> 1 2 6 (9) -> 1 3 6 (10) -> 1 4 6 (11)
-> 1 5 6 (12) -> 2 5 6 (13) -> 3 5 6 (14) -> 4 5 6 (15)
```

Har kadam ek token ko 1 badhaata hai, tokens alag aur badhte rehte hain, aur jod theek 1 badhta hai. To 6 se 15 tak har jod pahunch me hai. Isiliye hamare bounds exact hain. Jo tokens lagataar **nahi** hain (jaise `1, 2, 10, 11`), unke jodon me khaali jagahein hoti hain, aur wahi bounds sirf zaroori shartein hote; tab search mari branches me ja sakti thi.

### Code ko ek baar phir padho

Dono tests **current** `r` use karte hain, chunne ke liye bache tokens ki ginti, `v` **samet**. Andar `high` `v` ko `r - 1` sabse bade tokens me jodta hai. "`r` sabse bade" nikal lena aasaan hai, jo ye bhool jaata hai ki `v` khud `r` me se ek hai aur aam taur par unse chhota hai. Isse bahut udaar bound milta hai: ab bhi sahi (kabhi acchi branch rad nahi karta), par ab exact nahi, to mari branches wapas aa jaati hain.

`m` tareekon ke baad wala jaldi `return` recursive call ke **baad**, har level par check hona chahiye. Agar sirf sabse neeche ka level ise check karta, to upar ke loops chalte rehte aur extra tareeke print karte.

### Dheema idea sach me dheema kyun hai

`n = 60`, `k = 30`, `S = 1360` lo (top se 5 neeche). Har tareeka top ke paas ke tokens use karta hai. Sirf-lower-bound wali search `1` se shuru hoti hai, phir `2`, aur aise hi, aur branch ki bekaari tab hi seekhti hai jab aakhri tokens farak nahi bhar paate. Sirf token 1 se shuru hone wali branches ki ginti `C(59, 29)` hai, lagbhag `5.9 · 10^16`. Hamara C++ version aisa ek test 10 second me khatam nahi kar paaya. Pruned search pehle level par ek `high` test se `v = 1` rad karti hai, kyunki `1 + (the 29 largest)` 1360 se bahut neeche hai.

### Copy save karna: backtracking ka classic jaal

Record kiya gaya tareeka `path` ki **copy** hona chahiye. Python me `ways.append(path)` us ek list ka reference rakhta hai jise search badalti rehti hai. Search ke baad `path` phir khaali hai (har `append` ka ek `pop` hua), to har save kiya "tareeka" khaali line print karta hai. C++ me `ways.push_back(path)` copy karta hai, kyunki `vector` value se copy hota hai; Java me `int[]` ke saath `ways.add(path)` har baar wahi array rakhta, isliye hum `Arrays.copyOf(path, depth)` save karte hain. JavaScript me `path.slice()` copy hai.

Ye jaal ladder lesson ki sabse aam S5 galtiyon ki list me number 3 hai. Ek tez test ise pakadta hai: pehle sample ke tareeke print karo, aur agar saari lines ek jaisi (ya khaali) dikhein, to copy gaayab hai.

### Kaunsa bound zyada maayne rakhta hai?

Guarantee ke liye dono bounds chahiye, par kisi diye test par unme se ek zyaadatar kaam karta hai. **Neeche** ke kareeb ke jod ke liye lagbhag har branch `low > rem` se marti hai (tokens bahut jaldi bahut bade), aur saadi "paar hone par roko" search pehle se tez hai. **Upar** ke kareeb ke jod ke liye lagbhag har branch `high < rem` se marti hai. Hamare anti tests isi wajah se bade jod use karte hain: wahi jagah hai jahan swaabhavik pehli koshish ke paas koi bachaav nahi. Pruned search test karte waqt hamesha range ke dono siron ko aazmao, kyunki gaayab bound sirf apni taraf dikhta hai.

### Dilchasp observations

- Tareekon ki ginti (used tokens, count, total) par DP se `O(n · k · S)` me nikal sakti hai, par unhe list karne ke liye phir bhi search chahiye. Bounds search ko output jitna tez banate hain.
- `S` aur `k (n + 1) - S` ke tareeke ek doosre ke aaine hain: har token `x` ko `n + 1 - x` se badlo. To "high" anti tests "low" tests ka aaina hain. Sirf lower bound wali search neeche ke jodon par tez aur upar walon par dheemi hai.
- Sabse chhote aur sabse bade jod ek arithmetic run ke jod hain, to bounds O(1) formulas hain, loops nahi.
- Pehla tareeka bina kisi search ke banaya ja sakta hai: har jagah wo sabse chhota token lo jo dono tests paas kare. Pehle tareeke ke liye search theek yahi karti hai, aur phir agle ke liye sirf utna peeche jaati hai jitna zaroori.
- "Alag tokens" ko "tokens dohra sakte hain" me badalne se exact bounds badalte hain: dohraav ke saath `v .. n` me se `r` tokens `r · v` se `r · n` tak har jod banate hain. Wahi idea, saade formulas.

### Kisi bhi jawab ke tez checks

- Har print hui line me `k` alag numbers badhte kram me hain, sab 1 aur `n` ke beech, jod `S`.
- Lines dictionary kram me hain, bina dohraav ke.
- Ginti ki line baad ki lines ki ginti ke barabar hai, aur zyada se zyada `m` hai.
- Agar `S` `k (k + 1) / 2` se neeche ya `k (2n - k + 1) / 2` se upar hai, to jawab `0` hai.

### Hamare anti tests kaise bane hain

- **Bade jod**: 60 ke kareeb `n`, `n` ke ek tihaayi aur do tihaayi ke beech `k`, aur sabse bade jod se thoda neeche `S`. Sirf-lower-bound wali search `10^16` aur zyada branches me bhatakti hai.
- Top ke theek upar ya bottom ke neeche **namumkin jod**: acchi search turant jawab deti hai.
- Bahut saare tareekon wale **beech ke jod**: search ko `m` ke baad rukna hai.
- Brute force tulna ke liye har shape ke saath **chhota `n`**.

### Apna code kaise test karo

Brute force ke roop me `itertools.combinations` (ya apna k-subset loop) use karo, `n ≤ 16` ke liye, aur hazaaron random sawaalon par poora output compare karo, namumkin jodon aur `m = 1` samet. Phir `n = 60`, `k = 30` aur `S = 1360` wala sawaal time karo: use turant jawab dena chahiye.

### Aam galtiyan

Zyaadatar galtiyan bounds ya kram ke baare me hain.

- Sirf lower bound.
- `r` tokens ka top jod ek se galat.
- `break` aur `continue` ki adla-badli.
- Sabse bade se tokens aazmana.
- Token dohraana.
- Copy ki jagah khud path save karna.
- `m` tareekon ke baad na rukna, ya sirf sabse gehre level par rukna.
- Print se pehle saare tareeke ginna.
- Ginti ki line bhool jaana, ya use tareekon ke baad print karna.

### Hamare tests ke edge cases

Ek token, bahut chhota token, `k = 1`, 30 tokens ka sabse bada jod, saare 60 tokens, akela sabse bada token, bahut saare tareekon wale beech ke jod, 3 tokens ke sabse chhote aur sabse bade jod aur har ek ke ek paar, `m` se zyada aur kam tareeke, bahut, ek aur koi tareeke wale pairs, aur kai random shapes.

### Asli duniya me ye kahan dikhta hai

Tay jod wale items kram me chunna roz ka kaam hai: bundle ke liye banknote serial numbers chunna, ranks ke tay jod wali team ke roll numbers chunna, ya lottery audit me ticket combinations list karna. Seekh har search par lagti hai: branch ka baaki hissa jo kar sakta hai uske liye neechla **aur** upar ka bound nikalo, aur agar bounds exact hain, to search ka kharcha sirf uske output jitna hai.

Fest par hi, Gauri ye search pencil se kar sakti hai. Wo pehle sabse chhote tokens likhti hai, aur har naya token likhne se pehle do tez sawaal poochhti hai: "agar is ke baad ke sabse chhote tokens lun, to kya main pehle se upar hoon?" aur "agar bache sabse bade tokens lun, to kya main ab bhi jod tak pahunch sakti hoon?" Agar pehle ka jawab haan hai, to wo is jagah bade tokens aazmana band kar deti hai. Agar doosre ka jawab nahi hai, to wo agla bada token aazmaati hai. Use kuch kaatna nahi padta, kyunki har likha token ek sahi tareeke par khatam hota hai.

### Interview follow-ups

- "Iski jagah tareekon ki ginti print karo." DP: tokens par ek-ek karke `ways[c][s]`, `O(n · k · S)`.
- "Tokens ki values koi bhi hain, `1 .. n` nahi." Bounds ab bhi valid hain par ab exact nahi, to search dead ends se takra sakti hai. Values sort karke wahi do bounds use karna ab bhi accha speed-up hai; ginne ke liye DP use karo.
- "Seedhe `m`-va tareeka print karo." Poori branches chhodne ke liye ginti wala DP use karo: har level par gino ki `v` se kitne tareeke shuru hote hain, aur sirf us branch me neeche jao jisme `m`-va tareeka hai.
- "Tokens dohra sakte hain." `pick(v + 1, ...)` ko `pick(v, ...)` karo aur bounds `r · v` aur `r · n` use karo.
- "Har tareeke me do padosi tokens (jaise 4 aur 5) bhi nahi hone chahiye." Bounds badalte hain: sabse chhota `v, v + 2, v + 4, ...` aur sabse bada `n, n - 2, ...`. Is doori ke saath beech ke jod phir se sab pahunch me hain, to exact-pruning idea ab bhi chalta hai.

**Reflection: backtracking tab tez hai jab har branch jisme wo jaati hai ab bhi safal ho sake. Yahan tokens lagataar hain, to bache chunaav ke sabse chhote aur sabse bade jod exact bounds hain, aur dono ke saath search ka kharcha sirf utna hai jitne tareeke wo print karti hai.**
