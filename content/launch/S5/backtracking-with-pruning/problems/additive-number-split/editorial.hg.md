## Samasya

**Zyada se zyada 60 digits ki string ko kam se kam 3 numbers me kaato, bina leading zeros ke, taaki teesre se har number apne pehle ke do ka sum ho. `YES` aur sabse chhote pehle number (phir sabse chhote doosre) wala cut print karo, ya `NO`. Recursion `follows(a, b, pos, ...)` aur function `findSplit(s)` likho.**

```text
Input      Output
1          YES
1121315    11+2+13+15
```

`11 + 2 = 13` aur `2 + 13 = 15`, aur har digit use hua.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me un choices ko dhoondho jo **sach me** choices hain. "Kahan kaatna hai" par search `2^(n-1)` options jaisi lagti hai. Par kuch cuts rules unhe dekhne se pehle hi tay kar dete hain. Un majboor steps ko dhoondhna hi is samasya ka mukhya idea hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hum `s` ko tukdon me kaatte hain, **kram me**, **har digit** use karke.
- Kam se kam **3** numbers hone chahiye.
- Teesre number se, har number **apne pehle ke do ke sum ke barabar** hai.
- **Leading zeros nahi**: `0` ek number hai, `05` nahi.
- Numbers **30 digits** tak ke ho sakte hain: wo 64 bits me nahi aate.
- Agar kai cuts kaam karein, to **sabse chhota pehla number** jeetta hai, phir **sabse chhota doosra number**.

Koi logic likhne se pehle, chalo un do functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
bool follows(const string& a, const string& b, int pos, const string& s, vector<string>& parts) {
    // c = a + b (as strings); does s continue with c at pos?
    // if yes and the string ends: done; else follow with b, c
}

vector<string> findSplit(const string& s) {
    // for each length l1 of the first number, shortest first
    //   for each length l2 of the second number, shortest first
    //     skip what breaks the rules; try follows(first, second, l1 + l2, ...)
}
```

Har line abhi nahi pata. Par plan pata hai: do asli choices ke liye do loops, aur jo kuch majboor hai uske liye ek chhoti recursion.

### Input ke baare me sawaal

- `s` kitni lambi hai? **1 se 60 digits.**
- Kya `s` `0` se shuru ho sakti hai? **Haan.** Tab pehla number theek `0` hona chahiye.
- Kya koi number `0` ho sakta hai? **Haan**, agar wo akela digit `0` ho. `000` hai `0+0+0`.
- Kitni strings? **100 tak.**
- Ek number kitna bada ho sakta hai? **30 digits tak.** Ye hum neeche saabit karte hain.

### Output ke baare me sawaal

- Ek jawab me kitne numbers? **Kam se kam 3**, aur 60 tak (60 zeros ke liye).
- Agar ek se zyada cut kaam karein, to kaun sa? **Sabse chhota pehla number, phir sabse chhota doosra.**
- Kya ye tay karne ke liye kaafi hai? **Haan**, kyunki pehle do numbers baaki sab tay kar dete hain.

### Search ke baare me sawaal

- `s` ko kaatne ke kitne tareeke hain? **`2^(n-1)`**, `2^59` tak. Try karne ke liye bahut zyada.
- Kya wo saare cuts asli choices hain? **Nahi.** Pehle do numbers ke baad rules har cut tay karte hain.
- To kitni asli choices hain? Bound ke baad pehli lambaiyon ke **lagbhag `n^2 / 4` jode**, 60 digits ke liye zyada se zyada 900.
- Kya hume saare jawab chahiye? **Nahi**, sirf diye kram me pehla, to hum pehli safalta par ruk sakte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
s = 1121315   ->  YES 11+2+13+15
```

**Kyun ye example?** Ye pehla sample hai. Seedhi shuruaat `1, 1` pehle ekdum sahi lagti hai, kyunki `1 + 1 = 2` teesre digit se milta hai. Par chain ek step baad toot jaati hai. Pehla number `11` hona chahiye, to search ko lambe pehle numbers try karne ke liye taiyaar rehna chahiye.

```text
s = 12   ->  NO
```

**Kyun ye example?** `1` aur `2` do numbers hain, aur check karne ko kuch nahi. `YES` kehne ka mann karta hai, par statement ko **kam se kam 3** numbers chahiye. Jis program ka base case numbers gine bina "saare digits use ho gaye" hai, wo isme phansta hai.

```text
s = 10235   ->  NO        (1+02+3+5 would need the number 02)
```

**Kyun ye example?** Agar leading zeros allowed hote, to `1 + 2 = 3` aur `2 + 3 = 5` chal jaate. Zero rule hi jawab ko `NO` banata hai.

```text
s = 1 99999999999999999999 100000000000000000000   (42 digits, no spaces)
    ->  YES 1+99999999999999999999+100000000000000000000
```

**Kyun ye example?** Doosre aur teesre number me 20 aur 21 digits hain. Sabse bada 64-bit number, `9223372036854775807`, 19 digits ka hai. Jo program `long long` use kare wo yahan crash hota hai ya bakwaas print karta hai.

Haath se chalane ke liye hum pehla sample lenge: isme do galat shuruaat hain aur phir ek poori chain.

Kuch observations:

- **Pehle do numbers free choices hain**. Uske baad kuch free nahi: teesra number `a + b` hona chahiye, chautha `b + (a + b)`, aur aise hi.
- Agla number pata ho to uske **theek digits** pata hain, to bas check karna hai ki `s` unhi se aage badhti hai. Koi search nahi, bas ek tulna.
- Sum apne dono hisson me se har ek jitna lamba to hota hi hai. To teesre number me kam se kam `max(l1, l2)` digits hain. Isse `l1` aur `l2` par ek bound milta hai.

### Brute force

Sabse seedha idea: string ko kaatne ka har tareeka try karo, aur rules ant me check karo. `n` digits ki string me `n - 1` gaps hain, aur har gap kata ya nahi, to `2^(n-1)` cuttings hain.

```python
def cut(pos, parts):
    if pos == len(s):
        return len(parts) >= 3 and all(int(parts[i]) == int(parts[i - 1]) + int(parts[i - 2])
                                       for i in range(2, len(parts)))
    for end in range(pos + 1, len(s) + 1):
        piece = s[pos:end]
        if len(piece) > 1 and piece[0] == "0":
            break
        parts.append(piece)
        if cut(end, parts):
            return True
        parts.pop()
    return False
```

Ye pehla tukda sabse chhota pehle try karta hai, phir doosra, to jo pehli cutting ye maanta hai wahi hume print karni hai. Ye sahi hai.

Par ye bekaar hai. Jis string ka jawab `NO` hai, uske liye ye har cutting dekhta hai. Humne random digit strings par calls gini: 12 digits ke liye 4096 calls, 20 digits ke liye 1048576 (Python me aadha second), 22 digits ke liye 4194304 (lagbhag 2 seconds). Har extra digit kaam dugna kar deta hai. 60 digits ke liye ye `2^59` hai, lagbhag `5.8 · 10^17` cuttings.

### Optimal

**Step 1: rule ko har step par check karo.** Brute force teesre number ko har mumkin lambai me kaatta hai aur sum sirf ant me check karta hai. Chalo ise usi pal check karte hain jab teesra number kata: agar wo `a + b` nahi, to ruko. Tab teesre tukde ke liye sirf **ek** lambai bach sakti hai: `a + b` ki lambai. Yahi chauthe tukde ke liye sach hai, aur har baad wale ke liye.

To search me asal me choice ke sirf do levels hain: pehle number ki lambai `l1` aur doosre ki `l2`. Uske baad sab ek seedhi line hai. Teesre tukde ki lambaiyan try karne ki jagah, hum `c = a + b` nikaalte hain aur milate hain:

```python
def follows(a, b, pos):
    c = str(a + b)
    if not s.startswith(c, pos):
        return False
    parts.append(c)
    if pos + len(c) == len(s):
        return True
    if follows(b, a + b, pos + len(c)):
        return True
    parts.pop()
    return False
```

Ye ab bhi choose, explore, unchoose hai, par choice ka sirf ek option hai. `parts.append(c)` choose hai, call explore hai, aur `parts.pop()` unchoose hai, jo zaroori hai kyunki fail hui chain ko apne numbers agle jode ke liye `parts` me nahi chhodne chahiye.

Base case hai "string `c` ke theek baad khatam hoti hai". Us pal hamare paas kam se kam 3 numbers hain (`a`, `b` aur `c`), to "kam se kam 3" rule andar hi bana hua hai. Isi liye call `follows(first, second, l1 + l2)` ko safal hone se pehle hamesha ek `c` nikaalna padta hai.

**Step 2: do loops.** Ab `findSplit` `l1 = 1, 2, ...` try karta hai aur uske andar `l2 = 1, 2, ...`. Pehli jodi jiski chain `s` ke ant tak pahunche, wahi jawab hai. Kyunki loops chhote se lambe chalte hain, pehli safalta me sabse chhota pehla number hai, aur unme sabse chhota doosra. Statement theek yahi kram maangta hai, aur kyunki cut ka baaki hissa majboor hai, todne ko koi aur barabari nahi.

**Step 3: jodon ko prune karo.** Do saste rules loops ko chhota karte hain:

- **Leading zeros.** Agar `s[0]` `0` hai, to pehla number sirf `0` ho sakta hai: jaise hi `l1 > 1`, hum `break` karte hain, kyunki har lamba pehla number bhi `0` se shuru hota hai. Doosre number ke liye bhi yahi: agar `s[l1]` `0` hai, to sirf `l2 = 1` allowed hai.
- **Length bound.** Teesre number me kam se kam `max(l1, l2)` digits hain, aur uske liye sirf `n - l1 - l2` digits bache hain. To agar `max(l1, l2) > n - l1 - l2`, ye jodi kaam nahi kar sakti, aur na hi koi lamba `l2`, to hum `break` karte hain.

`continue` ki jagah `break` kyun? Kyunki dono rules **monotone** hain: agar ek lambai unhe fail karti hai, to har lambi lambai bhi fail karti hai. Lamba doosra number bhi usi `0` se shuru hota hai, aur lamba `l2` `max(l1, l2)` ko bada karta hai jabki teesre number ke liye kam digits chhodta hai. Jab test aisa monotone ho, to `break` surakshit hai aur baaki loop bachata hai. Jab na ho, to sirf `continue` surakshit hai.

Ye kitna bachata hai? Saath 9s ki string ke liye, jiska koi cut nahi, bound ke bina loops 1711 jode try karte hain. Bound ke saath 580. Har jodi ek chhota chain check leti hai, to poori string ek millisecond se bahut kam leti hai.

Ye kram bina extra sorting ke statement ka kram kyun hai? Maan lo do cuts kaam karte hain, pehli-do lambaiyan `(p1, p2)` aur `(q1, q2)` ke saath, aur `(p1, p2)` chhota hai: ya to `p1 < q1`, ya `p1 = q1` aur `p2 < q2`. Bahar wala loop `p1` tak pehle pahunchta hai. Agar `p1 < q1`, to loop `q1` ko dekhne se pehle hi poore `p1` ke saath khatam ho jaata hai. Agar `p1 = q1`, to andar wala loop `q2` se pehle `p2` tak pahunchta hai. Dono tarah `(p1, p2)` pehle try hota hai, safal hota hai, aur hum laut aate hain. To pehli safalta sabse chhoti jodi hai.

Agar `s` `0` se shuru ho to? Tab pehla number `0` hai, `l1` 1 hai, aur sirf doosra number free hai. `0112358` ke liye chain `0, 1, 1, 2, 3, 5, 8` hai. Agar doosra digit bhi `0` hai, jaise `00...` me, to pehle dono numbers `0` hain, aur chain poori zeros ki honi chahiye: string me koi aur digit jawab ko `NO` bana deta hai.

**Step 4: bade numbers.** Ek number kitna lamba ho sakta hai? Maan lo `L` ek cut ke sabse lambe number ki lambai hai. Agar wo teesra ya baad ka number hai, to wo apne pehle ke do ka sum hai, to usse pehle wale me kam se kam `L - 1` digits hain, aur usse pehle kam se kam ek aur number hai: `L + (L - 1) + 1 = 2L ≤ 60`, to `L ≤ 30`. Agar wo pehle do me se ek hai, to teesra number kam se kam utna lamba hai: `2L + 1 ≤ 60`, to `L ≤ 29`. Hamare boundary test `1`, `99999999999999999999999999999`, `100000000000000000000000000000` me 29 aur 30 digits ke numbers hain.

30 digits 64 bits se bahut aage hai. To hum numbers ko **digits ki strings** ki tarah jodte hain, jaise kaagaz par jodte hain: aakhri digit se pehle tak, carry ke saath.

```cpp
string addStrings(const string& a, const string& b) {
    string r;
    int i = a.size() - 1, j = b.size() - 1, carry = 0;
    while (i >= 0 || j >= 0 || carry) {
        int d = carry;
        if (i >= 0) d += a[i--] - '0';
        if (j >= 0) d += b[j--] - '0';
        r.push_back('0' + d % 10);
        carry = d / 10;
    }
    reverse(r.begin(), r.end());
    return r;
}
```

Python ke `int` ki koi size limit nahi, to Python reference bas `a + b` likhta hai. Java `BigInteger` use kar sakta tha, aur JavaScript `BigInt`; hamara Java reference C++ wala hi string addition use karta hai taaki dono ek jaise padhe jaayein. `addStrings` ke result me kabhi leading zero nahi hota, to jab `s` theek unhi digits se aage badhti hai, doosre ke baad ke har number ke liye zero rule apne aap sach hai.

Chalo pehle sample, `s = 1121315`, `n = 7`, par search haath se chalaate hain:

```text
l1 = 1, l2 = 1:  1, 1     -> c = 2   matches s[2]          parts 1 1 2
                            -> c = 3   s[3] is 1, fail
l1 = 1, l2 = 2:  1, 12    -> c = 13  matches s[3..4]       parts 1 12 13
                            -> c = 25  s[5..6] is 15, fail
l1 = 1, l2 = 3:  1, 121   -> c = 122 s[4..6] is 315, fail
l1 = 1, l2 = 4:  max(1, 4) = 4 > 7 - 5 = 2, break
l1 = 2, l2 = 1:  11, 2    -> c = 13  matches s[3..4]       parts 11 2 13
                            -> c = 15  matches s[5..6], the string ends: YES
```

4 jode, `follows` ki 7 calls. Isi string par brute force ko 79 calls chahiye, aur lambai ke saath fark tezi se badhta hai.

Chalo aakhri, safal jodi ke stack frames step by step likhte hain:

1. `findSplit` `parts = [11, 2]` set karta hai aur `follows(11, 2, 3)` bulata hai.
2. `follows(11, 2, 3)` `c = 13` nikaalta hai. Positions 3 aur 4 ke digits `1` aur `3` hain: mil gaya. Ye `13` jodta hai aur `follows(2, 13, 5)` bulata hai.
3. `follows(2, 13, 5)` `c = 15` nikaalta hai. 5 aur 6 ke digits `1` aur `5` hain: mil gaya. Ye `15` jodta hai. Ab `5 + 2 = 7 = n`: base case. Ye `True` lautata hai.
4. `follows(11, 2, 3)` ko `True` milta hai aur wo turant `True` lautata hai, bina pop kiye.
5. `findSplit` `parts = [11, 2, 13, 15]` lautata hai.

Aur fail hui jodi `1, 12` me, frame `follows(1, 12, 2)` ne apne child ke `25` par fail hone se pehle `13` joda tha. Jab child `False` lautata hai, wo frame `13` pop karta hai. Agar na karta, to agli jodi `parts` me ek purane number ke saath shuru hoti.

Ab doosra sample, chaar chhoti strings, khaas cases dekhne ke liye:

```text
000:    l1 = 1, l2 = 1:  0, 0  -> c = 0 matches, the string ends: YES 0+0+0
1023:   l1 = 1, l2 = 1:  1, 0  -> c = 1, s[2] is 2, fail
        l1 = 1, l2 = 2:  s[1] is 0, so the second number can only be 0: break
        l1 = 2, l2 = 1:  max(2, 1) = 2 > 4 - 3 = 1, break
        l1 = 3:          no l2 is left: NO
12:     l1 = 1:  l2 must be below n - l1 = 1, no pair at all: NO
101:    l1 = 1, l2 = 1:  1, 0  -> c = 1 matches, the string ends: YES 1+0+1
```

`1023` dekho. Hamare dono prunes chalte hain, aur har ek aisi jodi hataata hai jise brute force apni saari cuttings ke saath explore karta. Aur `12` dekho: `l2` ka loop string ke ant se pehle ruk jaata hai, to jo jodi teesre number ke liye koi digit na chhode wo kabhi try bhi nahi hoti.

Ek aur case, jahan doosra number pehle se lamba hai: `199100199`. Jodi `1, 9` `10` ko majboor karti hai, par string `91` se aage badhti hai. Jodi `1, 99` `100` ko majboor karti hai, jo milta hai, aur phir `99 + 100 = 199`, jo milta hai aur string khatam karta hai. To jawab `1+99+100+199` hai. Loops sirf ek failure ke baad is jodi tak pahunchte hain, kyunki `l2` `l1` se pehle badhta hai.

Ab galat mod. Har ek asli galti hai.

**Galat mod 0: pehle milaan par bharosa.** Ek learner sochta hai: "`1 + 1 = 2` `1121315` ke teesre digit se milta hai, to pehle do numbers `1` aur `1` hain." Phir chain chauthe number par toot jaati hai, aur program `NO` print karta hai. Galti ye hai ki ek achhe step ke baad jodi par atak jaana. Jodi tabhi sahi hai jab uski **poori** chain ant tak pahunche. **Seekh: backtracking me koi choice tabhi achhi hai jab uspar poora jawab bane. Ek achha pehla step kuch saabit nahi karta.**

**Galat mod 1: pehle do numbers par zero check nahi.** Chain ke numbers `a + b` se aate hain, to unme kabhi leading zero nahi hota. Ek learner ye dekh kar zero checks poori tarah hata deta hai, pehle do ke liye bhi. Tab `02358` deta hai `02+3+5+8`, aur `10235` deta hai `1+02+3+5`. **Seekh: jo tukde tum chunte ho unhe rule chahiye; sirf nikaale gaye tukdon ko wo muft milta hai.**

**Galat mod 2: `long long`.** Ek learner pehle do tukdon ko `stoll` se `long long` me badalta hai. Har chhote test par ye chalta hai. 20 digits ke tukde par `stoll` `out_of_range` throw karta hai aur program crash ho jaata hai. Tukda fit ho tab bhi, do 19-digit numbers ka sum `2^63` paar kar sakta hai. **Seekh: lambai ki limit padho, aur use number ke size me badlo. Yahan 60 digits ka matlab hai 30 digits tak ke numbers.**

**Galat mod 3: do numbers kaafi hain.** Ek learner base case pehle likhta hai: "agar `pos` `s` ka ant hai, to true lautao", aur phir `c` nikaalta hai. Ab string `12` par `follows(1, 2, 2)` koi sum check hone se pehle `true` lautata hai, to `12` `YES 1+2` print karta hai. Usi learner ne length bound bhi hata diya, to loop `l2 = n - l1` tak pahunchta hai, jahan teesre number ke liye koi digit nahi bachta. **Seekh: jab rule kahe "kam se kam 3", to pakka karo ki safalta ka raasta kam ke saath na mil sake.**

**Galat mod 4: saari cuttings.** Upar wala brute force, ant me check ke saath recursion ki tarah likha, sahi hai. 40 se 60 digits ki 100 strings par jinka jawab `NO` hai, ye kabhi khatam nahi hota. **Seekh: jab rules kisi choice ko majboor karein, to uspar loop mat chalao. Use nikaalo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya loops chhote se lambe chalte hain, `l1` bahar aur `l2` andar? Haan.
- Kya hum leading zero par `break` karte hain, pehle aur doosre number ke liye? Haan.
- Kya hum `break` karte hain jab `max(l1, l2) > n - l1 - l2`? Haan; isse teesre number ke liye kam se kam ek digit bhi bachta hai.
- Kya `follows` `true` lautane se **pehle** `c` nikaalta hai? Haan, to har jawab me kam se kam 3 numbers hain.
- Kya hum strings (ya big integers) ki tarah jodte hain, kabhi `long long` me nahi? Haan.
- Kya har `parts.append(c)` ke saath failure ke baad uska `parts.pop()` hai? Haan.
- Kya depth surakshit hai? `follows` zyada se zyada 58 calls gehra jaata hai (60 zeros ke liye), har jagah theek.

[[code-tabs]]

Har language me dekhne ki ek baat hai. C++ me `s.compare(pos, c.size(), c)` `s` ka sirf utna hissa milata hai jitna maujood hai, to `s` ke baaki hisse se lamba `c` bas nahi milta; Java me `startsWith(c, pos)` yahi karta hai. Python me `s.startswith(c, pos)` bhi. JavaScript me numbers `BigInt` hain, pehle do tukdon se `BigInt(...)` ke saath ek baar bane, aur `a + b` exact rehta hai. C version milane se pehle `pos + lc > n` check karta hai, to wo kabhi string ke ant ke aage nahi padhta.

C version koi digit copy nahi karta: wo yaad rakhta hai ki har number `s` me kahan shuru hota hai aur kitna lamba hai, aur do numbers ko seedhe string se jodta hai. Baaki versions numbers ko strings ya big integers ki tarah rakhte hain.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: ek chuni hui jodi, milne wale majboor numbers, aur pehla mismatch jo har galat jodi ko khatam karta hai.

[[visual:additive-dry-run]]

### Time complexity kya hai?

Bound ke baad zyada se zyada lagbhag `n^2 / 4` jode hain. Har jodi ke liye chain check `s` me aage chalta hai, aur har step zyada se zyada 30 digits ke do numbers jodta hai aur zyada se zyada 30 digits milata hai. Zyadatar chains pehle ya doosre step par fail hoti hain, par worst case me chain lambi hoti hai, to ek jodi `O(n)` digit kaam leti hai. `n^2 / 4` kahan se aata hai? Bound `max(l1, l2) ≤ n - l1 - l2` dono lambaiyon ko lagbhag `n / 2` se neeche rakhta hai, aur sum `l1 + l2` bhi seemit hone se, jodon ke `n^2` grid ka lagbhag ek chauthai bachta hai: saath 9s ke liye humne 580 jode gine, aur `60^2 / 4 = 900` ek surakshit chhat hai. Time complexity har string ke liye `O(n^3)` hai: `n = 60` ke liye ye lagbhag 2 · 10^5 digit steps, bahut chhota. Brute force `O(2^(n-1) · n)` hai.

### Space complexity kya hai?

`O(n)`: list `parts`, jode ja rahe strings, aur `follows` ke zyada se zyada 58 frames.

### Dilchasp observations

Ye rahi wahi string dono searches ki nazar se. Brute force ki har cut ke liye ek branch hai; pruned search ki branch sirf pehle do numbers ke liye hai:

```text
brute force for 1121315:   2^6 = 64 cuttings, 79 calls
pruned search:             4 pairs, then chains of 2, 2, 1 and 2 steps: 7 calls
```

- Search tree ka upar ka hissa chauda hai (jode) aur phir patli chains me badal jaata hai. Zyadatar backtracking trees har jagah ghane hote hain; ye sirf pehle do levels par ghana hai.
- "Kam se kam 3 numbers" rule `follows` ki banawat se laagu hota hai, kisi counter se nahi.
- Zero rule aur kram ka rule dono `break` ban jaate hain, kyunki ek lambai ke liye fail hone par wo har lambi lambai ke liye fail hote hain.
- Chain poori majboor hai, to wahi pehle do numbers kabhi do alag cuts nahi de sakte. Isi liye "sabse chhota pehla, phir sabse chhota doosra" ek poora kram hai.

### Humne ise kaise jaancha

Humne reference ko brute force se kai chhoti random strings par milaya: asli chains, ek digit badli chains, 0 use karne wali chains, saath-saath likhe do numbers, aur random digits. Dono ko theek wahi lines print karni chahiye. Lambi strings ke liye brute force bahut dheema hai, to wahan humne paanchon reference languages ko aapas me milaya, aur pakka kiya ki tests me `2^64` se upar ke numbers wali chains, `NO` jawab wali 60 digits ki strings, aur 60 zeros hon.

Humne har galat solution ko bhi tests par chalaya aur pakka kiya ki har ek ummeed wali wajah se fail ho: zero jaal galat `YES` deta hai, `stoll` lambe number par crash hota hai, do-number version `12` ko `YES` kehta hai, aur saari-cuttings version lambi `NO` strings par time se bahar ho jaata hai.

### Aam galtiyan

- Pehle ya doosre number me leading zero allow karna.
- `long long` ya `long` use karna: 30-digit numbers fit nahi hote.
- Do numbers wala cut maan lena.
- Bhool jaana ki `0` sahi number hai, to `000` ya `101` galti se `NO` print karte hain.
- Majboor agla number nikaalne ki jagah har cutting try karna.
- Chain fail hone ke baad mile number ko pop na karna, to print hue cut me extra numbers hote hain.
- Pehli jodi par atak jaana jiska teesra number mile, aur uski chain baad me tootne par baaki jode try na karna.

### Hamare tests kin edge cases ko jaanchte hain

Ek digit; do digits (`12` aur `11`); `123`; 60 zeros (60 numbers); 29 aur 30 digits ke numbers wali 60-digit chain; 60 nines (`NO`); ones ki lambi lines; leading-zero jaal (`10235`, `02358`); ek pehli jodi jo ek baar milti hai aur phir fail hoti hai (`11011`, `1121315`); do digits ka pehla number (`12122436`); aakhri digit par hi fail hone wali chain (`1123581`); chhoti string me `2^64` se upar ke numbers; aur `YES` aur `NO` jawabon wali 30 se 60 digits ki 100 strings.

### Interview follow-ups

- "Sirf pehla nahi, har sahi cut print karo." Jaldi wala `return` hatao. Wo zyada se zyada lagbhag `n^2 / 4` hain, har jodi ka ek.
- "Har number apne pehle ke **teen** ka sum hai." Tab pehle teen numbers free hain, lagbhag `n^3` triples hain, aur baaki phir majboor hai.
- "Iski jagah sabse zyada numbers wala cut print karo." Tab tum pehli safalta par nahi ruk sakte: har jodi try karo, aur sabse zyada numbers wali chain rakho. Kaam `O(n^3)` hi rehta hai.
- "String 10^5 digits lambi hai." Jode ab bhi lagbhag `n^2 / 4` hain, jo bahut zyada hai. Ek mazboot bound chahiye: lambi chain ke liye pehle do numbers baaki ke mukable chhote hone chahiye, to zyadatar jode turant fail hote hain. Kitne jode bachte hain ye maapna achhi practice hai.

**Seekh: search se pehle asli choices ko majboor choices se alag karo. Yahan sirf do lambaiyan free hain; baaki har cut sum rule se nikalta hai, to `2^(n-1)` cuttings ki search lagbhag `n^2 / 4` jodon ke loop me simat jaati hai.**
