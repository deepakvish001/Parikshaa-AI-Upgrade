## Samasya

**Lagaatar dinon ke har hisse ka swing uski sabse badi ginti me se sabse chhoti ginti ghata kar hai. Saare swings ka jod `10^9 + 7` ke modulo me print karo. Ye kaam har din ke liye ye gin kar karo ki wo kitne hisson ka maximum hai aur kitne ka minimum, stack ke saath.**

```text
Input       Output
4           13
3 1 2 4
```

`3 1 2 4` ke 10 hisson ke swings `0, 0, 0, 0` (akele din), `2, 1, 2` (jodiyan), `2, 3` (teen-teen) aur `3` (chaaron) hain. Unka jod `13` hai.

## Samasya samjho

Seedhe code par mat koodo. Lesson me humne contribution technique se har subarray ka **minimum** joda tha, aur dekha tha ki maximum bhi isi tarah chalta hai. Ye samasya `max - min` ka jod maangti hai. Ye nayi cheez lagti hai, par algebra ki ek line ise do jaani-pehchaani samasyaon me badal deti hai. Asli kaam **tie ke rule** me, **64-bit gintiyon** me, aur ek **remainder me hai jo negative nahi hona chahiye**.

> **Note:** Interview me jab samasya saare subarrays par jod maange, to poochho: "kya ye quantity aasaan quantities ka jod ya antar hai?" Jod tod sakte hain. Saare hisson par `max - min` maximums ka jod minus minimums ka jod hai.

Statement ko uske **key parts** me todte hain:

- **Hissa** lagaatar dinon ka run `a[l..r]` hai, jahan `l ≤ r`. Aise `n(n + 1) / 2` hisse hain.
- Uska **swing** `max - min` hai. Ek din ka swing `0` hai.
- Hum saare swings ka **jod** print karte hain.
- Jod **`10^9 + 7` ke modulo** me print hota hai, aur remainder **`0` se `10^9 + 6` ke beech** hona chahiye.
- Gintiyan **`0`** ho sakti hain aur **repeat** ho sakti hain.

Koi bhi logic likhne se pehle, function ka shape likh lete hain jise hum bharenge:

```cpp
long long totalSwing(const vector<long long>& a) {
    // sum of maximums: for each day t, a[t] times the number of stretches whose max is a[t]
    // sum of minimums: the same with "min"
    // answer: (sum of maximums - sum of minimums), kept modulo 10^9 + 7 and never negative
}
```

Abhi har line nahi pata. Par itna pata hai ki stack ke saath do passes hain, ek maximums ke liye aur ek minimums ke liye, aur aakhir me dhyan se ghatana hai.

### Input ke baare me sawaal

- Kitne din? **`10^5` tak**, ek list me.
- Ek ginti kitni badi? **`0` se `10^6` ke beech.**
- Kya gintiyan repeat ho sakti hain? **Haan**, aur bahut repeats tie ke rule ko zaroori bana dete hain.
- Kya saari gintiyan barabar ho sakti hain? **Haan.** Tab har swing `0` hai, aur jawab bhi.
- Kya ek test me ek se zyada list hai? **Nahi.** Har test me dinon ki theek ek list hai.

### Jawab ke baare me sawaal

- Asli jod kitna bada ho sakta hai? Har swing zyada se zyada `10^6` hai, aur lagbhag `5 · 10^9` hisse hain. To jod zyada se zyada lagbhag `5 · 10^15` hai. Ye 64-bit integer me aa jaata hai, par 32-bit me nahi, aur statement phir bhi remainder maangta hai, jaise bahut contest problems karti hain. Badi limits ke saath (gintiyan `10^9` tak, zyada din) asli jod `9.2 · 10^18` paar kar jaata, aur remainder hi ek raasta hota.
- Kya remainder negative ho sakta hai? **Nahi.** Asli jawab kabhi negative nahi, to uska remainder `0..10^9 + 6` me hai. Hamare code ko ye pakka karna hai.

### Swing ko todna

Kisi bhi hisse ke liye `swing = max - min`. Saare hisson par jodne se:

```text
sum of swings = (sum over stretches of max) - (sum over stretches of min)
```

To kaam lesson ki do samasyayein hai, ek maximums ke saath aur ek minimums ke saath. Lesson ne minimum wali karke dikhayi thi; maximum wali uski aaine wali tasveer hai.

> **Note:** Jod ko aise todna **linearity** kehlata hai: antar ka jod jodon ka antar hai. Ye wahi idea hai jaise do subjects ke marks alag-alag jodkar ghatana, har student ke liye pehle ghatane ki jagah. Ye kitne bhi terms ke liye kaam karta hai, jab tak hum sirf jodte aur ghatate hain.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Positions 0 se ginte hain.

```text
a = 3 1 2 4        ->   13
```

**Kyun ye example?** Ye sample 1 hai, itna chhota ki har hissa haath se likha ja sake. Baad me hum `13` ko phir se `30 - 17` ki tarah paayenge: maximums ka jod minus minimums ka jod.

```text
a = 7 7 7 7 7      ->   0
```

**Kyun ye example?** Sab barabar. Har swing `0` hai. Par har hisse ka phir bhi ek maximum (aur ek minimum) hai, aur wo maximums sab `7` hain. Agar koi tareeka maximums ke liye ek hi hissa do baar gine aur minimums ke liye bhi do baar, to bhi yahan `0` aata hai. To ye example tie ka bug nahi pakad sakta. Hume agla chahiye.

```text
a = 2 5 2 5 2      ->   30
```

**Kyun ye example?** Barabar maximums (`5` do baar) aur barabar minimums (`2` teen baar), par ek doosre se alag. Hissa `5 2 5` me do din maximum wale hain. Agar dono use claim karein, to maximums ka jod bahut bada ho jaata hai, aur minimum wali taraf kuch use cancel nahi karta.

Kuch observations:

- Jawab sirf is par depend karta hai ki har hisse ka maximum kaunsa din hai aur minimum kaunsa.
- Din `t` ek hisse ka maximum hai agar hissa `t` ko rakhta hai aur koi bada din nahi. `t` se left jaate hue hissa kahin bhi shuru ho sakta hai jab tak bada din na mile; right jaate hue bhi yahi.
- To `t` par maximum wale hisson ki ginti "mumkin shuruaaton ki ginti" guna "mumkin aakhiron ki ginti" hai. Yahi lesson ki **contribution technique** hai.

### Brute force

Seedha tareeka: har shuruaat `l` ke liye right chalo aur chalta hua max aur min rakho.

```python
for l in range(n):
    hi = lo = a[l]
    for r in range(l, n):
        hi = max(hi, a[r])
        lo = min(lo, a[r])
        total += hi - lo
```

Ye sahi hai, aur chhote tests par hamara checker aise hi kaam karta hai. Par ye har hissa dekhta hai: `n(n + 1) / 2`, `n = 10^5` ke liye lagbhag `5 · 10^9`. Ye kisi bhi language me bahut slow hai.

### Optimal

Chalo un hisson ko ginte hain jinka **maximum** din `t` par hai.

- Maan lo `p` `t` se **pehle** ka sabse paas wala din hai jiski ginti `a[t]` se **strictly badi** hai (ya `-1` agar aisa nahi). Hissa `p + 1` se `t` tak kisi bhi din shuru ho sakta hai: **`t - p`** chunaav.
- Maan lo `i` `t` ke **baad** ka sabse paas wala din hai jiski ginti `a[t]` se **badi ya barabar** hai (ya `n` agar aisa nahi). Hissa `t` se `i - 1` tak kisi bhi din khatam ho sakta hai: **`i - t`** chunaav.
- To din `t` `(t - p) · (i - t)` hisson ka maximum hai, aur wo maximums ke jod me `a[t] · (t - p) · (i - t)` jodta hai.

**Tie ka rule.** Ek side strict aur doosri nahi, kyun? `2 5 2 5 2` ke andar hissa `5 2 5` lo (din 1 se 3). Uska maximum `5` din 1 aur din 3 par aata hai. Hamare rule se din 1 right me din 3 par rukta hai (**barabar** ginti use rokti hai), to din 1 is hisse ka maalik nahi. Din 3 left me din 1 par nahi rukta (sirf **strictly badi** ginti use rokti hai), to din 3 iska maalik hai. Kai barabar maximums wala har hissa unme se **aakhri** ka hai, theek ek baar. Agar dono sides strict hoti, to dono din use claim karte. Agar dono sides barabar gintiyon par rukti, to koi nahi karta.

**Ek stack pass `p` aur `i` dono deta hai.** `i` ko left se right chalao, ek aise stack ke saath jiski gintiyan neeche se upar **strictly girti** hain. Jab `a[i]` top se **bada ya barabar** ho, top `t` ko pop karo:

- `i` `t` ke baad pehla din hai jiski ginti `≥ a[t]` hai. Ye `t` ka right stop hai.
- Stack ka naya top `t` se pehle ka sabse paas wala din hai jiski ginti `> a[t]` hai. Ye `t` ka left stop `p` hai. (Inke beech ke din pehle pop ho chuke, `t` se ya un dinon se jinhe `t` ne pop kiya, to wo sab `≤ a[t]` hain.)

To pop par hamare paas sab kuch hai: `a[t] · (t - p) · (i - t)`. Aakhir me ek nakli din `i = n` bacha hua sab pop karta hai: un dinon ka koi right stop nahi, to unke aakhir aakhri din tak jaate hain.

```python
stack = []
for i in range(n + 1):
    while stack and (i == n or a[stack[-1]] <= a[i]):
        t = stack.pop()
        p = stack[-1] if stack else -1
        sum_max += a[t] * (t - p) * (i - t)
    stack.append(i)
```

**Minimum** pass wahi hai, comparisons ulte karke: stack **strictly chadhta** hai, aur jab tak top `>= a[i]` ho pop karte hain.

Chalo `3 1 2 4` par maximum pass haath se chalate hain:

```text
i  a[i]  what happens                                        sum_max  stack
0  3     push 0                                              0        0
1  1     3 is not <= 1; push 1                               0        0 1
2  2     pop t=1 (1 <= 2): p=0, 1*(1-0)*(2-1) = 1            1        0
         3 is not <= 2; push 2                               1        0 2
3  4     pop t=2 (2 <= 4): p=0, 2*(2-0)*(3-2) = 4            5        0
         pop t=0 (3 <= 4): p=-1, 3*(0+1)*(3-0) = 9           14       (empty)
         push 3                                              14       3
4  end   pop t=3: p=-1, 4*(3+1)*(4-3) = 16                   30       (empty)
```

Aur minimum pass:

```text
i  a[i]  what happens                                        sum_min  stack
0  3     push 0                                              0        0
1  1     pop t=0 (3 >= 1): p=-1, 3*(0+1)*(1-0) = 3           3        (empty)
         push 1                                              3        1
2  2     1 is not >= 2; push 2                               3        1 2
3  4     2 is not >= 4; push 3                               3        1 2 3
4  end   pop t=3: p=2, 4*(3-2)*(4-3) = 4                     7        1 2
         pop t=2: p=1, 2*(2-1)*(4-2) = 4                     11       1
         pop t=1: p=-1, 1*(1+1)*(4-1) = 6                    17       (empty)
```

`30 - 17 = 13`, sample ka jawab. Ek number check karo: din 3 (`4`) maximum ke roop me `4 · 1 = 4` hisson ka maalik hai: `[3..3]`, `[2..3]`, `[1..3]`, `[0..3]`. Chaaron din 3 par khatam hote hain aur `4` rakhte hain. Sahi.

**Numbers bade hain.** `(t - p) · (i - t)` `5 · 10^4 · 5 · 10^4 = 2.5 · 10^9` ho sakta hai: `int` ki had se zyada. `a[t] ≤ 10^6` se guna karke ye `2.5 · 10^15` tak hai, jo 64-bit integer me aa jaata hai, aur hamari limits ke saath maximums ka poora jod bhi aa jaata hai (zyada se zyada lagbhag `5 · 10^15`). To tum seedha jodkar aakhir me ek baar reduce kar sakte ho. Phir bhi C++, Java aur C me hum chalte-chalte reduce karte hain: limits badhne par bhi ye surakshit rehta hai, aur modular jod likhne ka yahi aam tareeka hai:

```text
count   = (t - p) * (i - t) % MOD              (64-bit multiply)
sum_max = (sum_max + a[t] % MOD * count) % MOD
```

Har step `10^6 · 10^9 + 10^9` se neeche rehta hai, `9.2 · 10^18` se bahut neeche.

**Ghatana.** Ab dono jod `0..MOD - 1` me remainders hain. Unka antar negative ho sakta hai jabki asli antar nahi: jaise reduce hone ke baad `sum_max` `5` ho sakta hai jabki `sum_min` `10^9`. C++, Java aur C me negative number ka `%` negative hota hai. Isliye hum likhte hain:

```text
answer = ((sum_max - sum_min) % MOD + MOD) % MOD
```

Python me integers kabhi overflow nahi hote aur positive `MOD` ke liye `%` kabhi negative nahi hota, to reference seedha jodta hai aur aakhir me ek baar reduce karta hai. JavaScript jodon ke liye `BigInt` use karta hai, kyunki uske numbers `2^53` ke upar precision kho dete hain.

> **Note:** Remainder **sirf** ghatane par negative ho sakta hai. Jab bhi modular code me minus likho, aakhri `%` se pehle `MOD` jodo. Iski koi keemat nahi aur ye bugs ki ek poori kism hata deta hai.

#### Ek galat mod: dono sides strict

Koi previous-bigger aur next-bigger passes ek hi comparison ke saath likhta hai, dono sides strict. Tab `2 5 2 5 2` me hissa `5 2 5` dono `5` claim karte hain, aur do `5` wale lambe hisse bhi. Maximums ka jod bahut bada ho jaata hai. Minimums bhi do baar gine jaate hain, par dono galtiyan alag size ki hain, to cancel nahi hotin: program galat number print karta hai. Sab-barabar arrays par ye sanyog se `0` print karta hai, isiliye **alag** repeat values wale tests chahiye. **Seekh: tie ka rule tie todne ke liye hai, to dono sides alag honi chahiye: ek strict, ek nahi.**

#### Ek galat mod: `MOD` wapas jodna bhoolna

Passes sahi hain aur dono jod reduce hain, par program `(sum_max - sum_min) % MOD` print karta hai. Chhote tests par jod kabhi `MOD` tak nahi pahunchte, to ye pass ho jaata hai. Ek bade test par jahan reduce hua `sum_min` sanyog se reduce hue `sum_max` se bada ho, ye negative number print karta hai. **Seekh: chhote tests modular bugs nahi pakad sakte. Itni badi values ke saath test karo ki jod `MOD` paar karein.**

#### Ek galat mod: ginti `int` me

`int count = (t - p) * (i - t);` bekhatar lagta hai. `10^5` dinon ke beech ki ek chotti ke liye ye lagbhag `2.5 · 10^9` hai, aur ghoom kar negative ban jaata hai. **Seekh: jab do sizes guna karo, to poochho ki har ek kitna bada ho sakta hai. `10^5` tak ke do numbers guna hokar `10^10` bante hain.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Maximum pass: jab tak `a[top] <= a[i]`, ya nakli din `i = n` par, pop. Haan.
- Minimum pass: jab tak `a[top] >= a[i]`, ya `i = n` par, pop. Haan.
- `p` pop ke baad naya top hai, ya `-1`. Haan.
- `count = (t - p) · (i - t)` 64 bits me. Haan.
- Har jod badhte waqt `10^9 + 7` modulo me reduce (Python me zaroori nahi). Haan.
- Aakhri antar `+ MOD` se non-negative. Haan.
- Do passes ke beech stack reset. Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: maximum pass `30` jodta hai, minimum pass `17` jodta hai, aur jawab antar hai.

[[visual:station-swing-dry-run]]

### Time complexity kya hai?

Har pass har index ek baar push aur ek baar pop karta hai (nakli din `n` baaki pop karta hai). To har pass `O(n)` hai, aur do passes ke saath time complexity `O(n)` hai: `10^5` dinon ke liye lagbhag `4 · 10^5` stack moves, brute force ke `5 · 10^9` hisson ke muqable.

### Space complexity kya hai?

Zyada se zyada `n + 1` indices ka ek stack, do baar use hua: `O(n)`.

### Dilchasp observations

- Din ulte karne par jawab wahi rehta hai: hisse dinon ke wahi sets hain.
- Har din me ek hi number jodne se jawab nahi badalta: max aur min dono utna badhte hain.
- Maximum pass ki maalikana gintiyan jodkar `n(n + 1) / 2` banti hain, hisson ki ginti, kyunki har hissa theek ek baar kisi ka hai. Minimum pass ke liye bhi yahi. Ye badhiya self-check hai: agar tumhari gintiyan `n(n + 1) / 2` nahi banti, to tumhara tie rule toota hai.
- Tie ka rule palta ja sakta hai (right par strict, left par nahi): tab **pehla** barabar maximum hissa paata hai. Dono sahi hain, jab tak dono sides alag hon.
- Beech ki chotti lagbhag `n^2 / 4` hisson ki maalik hai, sire wali chotti lagbhag `n` ki. Badi value kahan khadi hai ye utna hi maayne rakhta hai jitna wo kitni badi hai.

### Aam galtiyan

- Dono sides par ek hi comparison: ties do baar ya kabhi nahi gine jaate.
- Nakli din `i = n` bhoolna, to stack par bache din kabhi kuch nahi jodte.
- `(t - p) · (i - t)` 32 bits me nikaalna.
- Jod ko 32-bit `int` me rakhna: ek term, `a[t] · count`, bhi `2.5 · 10^15` ho sakta hai.
- Negative remainder print karna.
- `a[t] · count` ko `MOD` se reduce karna par pehle `count` reduce karna bhoolna, to product `2^63` paar kar sakta hai.

### Hamare tests kin edge cases ko check karte hain

Ek din, do barabar din, saare din barabar (jawab `0`), `0` wali gintiyan, chadhti aur girti rows, beech me ek oonchi chotti (sabse badi gintiyan, jo 32-bit ginti tod deti hain), beech me ek gehri ghaati, sirf teen alag values (dono taraf bahut ties), ek oonch-neech zigzag, aur `10^6` tak ki values wale `10^5` dinon ki lists, taaki jod `10^9 + 7` ko kai baar paar karein.

### Ek lamba haath ka run: ties

`a = 2 5 2 5 2` lo, jawab `30`. Maximum pass me pehla `5` (din 1) `i = 3` par doosre `5` se pop hota hai, `p = -1` ke saath: wo `(1 + 1) · (3 - 1) = 4` hisson ka maalik hai, din `[0..1]`, `[0..2]`, `[1..1]`, `[1..2]`. Doosra `5` aakhir me `p = -1` ke saath pop hota hai: `(3 + 1) · (5 - 3) = 8` hisse, wo saare jo din 3 rakhte hain. Din 0, 2 aur 4 ke `2` `1`, `1` aur `1` ke maalik hain. Maximums ka jod: `5 · 4 + 5 · 8 + 2 · 3 = 66`. Gintiyan jodkar `4 + 8 + 3 = 15 = 5 · 6 / 2`. Minimum pass me aakhri `2` (din 4) use rakhne wale har hisse ka maalik hai, `5 · 1 = 5`; beech wala `2` `3 · 2 = 6` ka; pehla `2` `1 · 2 = 2` ka; har `5` `1` ka. Minimums ka jod: `2 · 13 + 5 · 2 = 36`. Jawab `66 - 36 = 30` hai.

### Har element ke liye seedha `max - min` kyun nahi?

Tum ek pass soch sakte ho jo har din se poochhe, "ye din kitna swing paida karta hai?" Par swing ko **do** din chahiye, max aur min, aur wo alag din hain. Swing dene ke liye koi ek din nahi hai. Jod todne se har term ka ek maalik ho jaata hai: `+max` ke liye max wala din, `-min` ke liye min wala din. Tab har din ka sawaal phir se seedha ho jaata hai.

### Khud test karo: stress test

1 se 8 dinon ki random lists lo jinki values `0` se `3` tak hon, aur brute force se milao. Ties har jagah hain, aur "dono sides strict" wala galat mod jaldi fail hota hai. Phir self-check use karo: maalikana gintiyon ka jod print karke `n(n + 1) / 2` se milao. Modular bugs ke liye chhote tests bekaar hain; `10^6` tak ki `10^5` random values ki ek list Python ke ek slow exact version ke khilaaf chalao.

### Stack kya rakhta hai, shabdon me

Maximum pass me din `i` par stack `i` se pehle ke wo din rakhta hai jo **abhi bhi `i - 1` par khatam hone wale kisi hisse ka maximum hain**: neeche se upar, ab tak ki sabse badi ginti, phir uske baad ki sabse badi, aur aise hi. Unki gintiyan strictly girti hain. Ek din stack chhodta hai jab kam se kam utna bada din aata hai, kyunki tab se dono ko rakhne wale har hisse ka maalik naya din hai. To stack "un dinon ki list hai jo abhi bhi right ki taraf jaate hisson ke maalik ban sakte hain". Minimum pass me "sabse badi" ki jagah "sabse chhoti" padho.

### Bade terms kahan se aate hain

Dekho kaun se din sabse zyada jodte hain. Ek din `a[t] · (t - p) · (i - t)` jodta hai. Beech ka factor batata hai ki uski "riyasat" left me kitni door tak hai, aakhri factor right me kitni door. Paas me koi badi ginti na ho to badi ginti ek vishaal riyasat par raaj karti hai: `10^5` dinon ke beech ki chotti lagbhag `2.5 · 10^9` hisson ki maalik hai. Badi gintiyon se ghiri chhoti ginti maximum pass me sirf khud ki maalik hai, par minimum pass me bahut ki ho sakti hai. Jawab choityon aur ghaatiyon ke beech rassakashi hai. Chapti list me koi nahi jeetta: har din dono passes me utne hi hisson ka maalik hai, aur dono jod barabar hain. Ek akele pahaad me chotti maximum pass me lagbhag sab jeet leti hai, jabki dono sire minimum pass baant lete hain.

### Har side ke liye ek pass, do nahi

Lesson ne left stops aur right stops do alag stack passes se dhoondhe the, aur phir guna kiya tha. Yahan ek pass dono deta hai, kyunki pop theek tab hota hai jab right stop aata hai, aur us pal pop hue ke neeche wala element left stop hai. Dono tareeke `O(n)` aur dono sahi hain. Ek-pass wala roop chhota hai aur extra arrays nahi chahiye, par wo tie ka rule ek comparison me chhupa deta hai: `<=` par pop karna right stop ko "bada ya barabar" banata hai, aur strictly girta stack left stop ko "strictly bada" banata hai. Agar kabhi shak ho, to `left[]` aur `right[]` arrays wala do-pass version likho aur random chhoti lists par milao. Dono ko match karna chahiye.

### Har language me

- **C++** aur **C**: gintiyon aur jodon ke liye `long long`, har guna ke baad `% MOD`, aur aakhri `%` se pehle `+ MOD`.
- **Java**: wahi `long` ke saath. Guna se pehle cast karo: `(long) (t - p) * (i - t)`. `(long) ((t - p) * (i - t))` likhna bahut der se cast karta hai, jab `int` product pehle hi ghoom chuka.
- **Python**: exact integers. Reference seedha jodta hai aur aakhir me ek `%` leta hai; wo `%` kabhi negative nahi.
- **JavaScript**: indices aur gintiyon ke liye seedhe numbers (wo `2^53` se neeche rehte hain), aur jodon ke liye `BigInt`, kyunki `a[t] · count` `2^53` paar kar sakta hai aur apne aakhri digits kho deta.

### Tests kaise bane

Generator kai shapes ki lists banata hai: random values; sirf teen alag values, taaki maximum aur minimum dono taraf ties aayein; beech me ek chotti wala pahaad, jiski chotti lagbhag `n^2 / 4` hisson ki maalik hai aur 32-bit ginti tod deti hai; ek ghaati, minimum ke liye wahi; ek chadhti row; oonchi-neechi values ka zigzag; aur ek chapti list jiska jawab `0` hai. Bade tests me `10^6` tak ki values wale `10^5` din hain, to jod `10^9 + 7` ko kai baar paar karte hain aur reduce hue jod random order me hote hain, jo negative remainder pakadta hai. Anti tests sabse badi lists hain, jahan har hissa dekhne ke liye lagbhag `5 · 10^9` steps chahiye.

### Khud ko jaancho

Jawab padhne se pehle inhe aazmao.

- `1 2`: hisse `1`, `2`, `1 2` hain, swings `0, 0, 1` ke saath. Jawab `1` hai.
- `4 1 4`: do ya zyada dinon wale teen hisse, har ek ka swing `3`. Jawab `9` hai. Maximum pass me pehla `4` `2` hisson ka maalik hai aur doosra `4` `3` ka; kya tum unhe likh sakte ho?
- `5 5 1`: swings `0, 0, 0, 0, 4, 4` hain. Jawab `8` hai.
- `1 2 3`: ek chadhti row; har hisse ka swing uski aakhri value minus pehli hai. Jawab `1 + 1 + 2 = 4` hai.

Agar koi number na mile, to pehle barabar values par tie ka rule check karo. Phir har pass ki maalikana gintiyan jodo: dono `n(n + 1) / 2` honi chahiye, jo do dinon ke liye `3` aur teen dinon ke liye `6` hai.

### Interview follow-ups

- "Sirf maximums ka jod." Doosra pass hata do.
- "Wo hisse gino jinka swing zyada se zyada `K` hai." Alag tool: agle chapter ke deques ke saath two pointers.
- "Saare hisson par `max · min` ka jod." Ye do jodon me nahi toot-ta, to akeli contribution trick kaam nahi karti. Sochne layak achha sawaal.
- "Jawab bina modulo ke exact print karo." Hamari limits ke saath ye 64-bit integer me aa jaata hai (zyada se zyada lagbhag `5 · 10^15`). `10^9` tak ki gintiyon aur `10^6` dinon ke saath nahi aata, aur tumhe C++ me `__int128` ya big integers chahiye honge.

**Reflection ek naye idea ko purane se jodta hai: lesson ne har subarray ko ek maalik dekar subarray minimums joda tha; yahan `max - min` do aise jodon me toot jaata hai, ulte comparisons wala wahi stack dono karta hai, aur nayi saavdhaani sirf modular ghatane ki hai.**
