## Samasya

**Ek dynamic array capacity `c` se shuru hota hai aur bhara hone par `f` guna badhta hai. Push ki cost 1 hai, plus copies agar wo array badhaaye. Har push ki sabse chhoti fixed fees, exact fraction ki tarah, nikaalo jo `n` me se har push ke baad gullak ko 0 ya zyada rakhe. `n` aur `c` `10^18` tak jaate hain.**

```text
Input              Output
3                  8/3
16 1 2             1/1
3 5 3              5/3
6 2 3
```

Din 1: push 9 ke turant baad pushes ki kul cost 24 coins hai, to fees kam se kam `24/9 = 8/3` honi chahiye. Din 2 kabhi nahi badhta: `1/1`. Din 3: push 3 ke baad total 5 hai: `5/3`.

## Samasya samjho

Seedha code par mat kudo. Ye samasya lesson ka bank method hai, ek exact jawab wale sawaal me badla hua. Lesson doubling array ke liye kehta hai "har push par 3 coins lo aur bank kabhi negative nahi hota". Yahan hum poochhte hain: kisi bhi shuruaat `c` aur kisi bhi factor `f` ke liye chalne wali **sabse chhoti** fees kya hai?

> **Note:** Interview me bank method aksar ek gol number coins, jaise 3, ke saath samjhaaya jaata hai. Run ke ant me fees jaanchna aasaan hai; mushkil hissa beech ke har pal par jaanchna hai. Achha agla sawaal hai "kya 2 coins kaafi ho sakte the?". Iska jawab theek is samasya ki soch maangta hai: wo pal dhoondho jab bank khatam hone ke sabse kareeb hai.

Statement ko uske **key parts** me todte hain:

- Array capacity `c` ke saath **khaali** shuru hota hai.
- Push `i` ki cost **1** hai agar array me jagah ho, ya **1 + size** agar wo bhara ho; bhara array `f` guna bada ho jaata hai.
- Push `i` ke baad bank me `P · i − S(i)` hai, jahan `S(i)` pehle `i` pushes ki kul asli cost hai.
- Bank **har push ke baad kam se kam 0** hona chahiye, sirf ant me nahi.
- Hum sabse chhota `P` **sabse chhote roop** me fraction `p/q` ki tarah print karte hain.

Koi bhi logic se pehle, us function ka shape likhte hain jise hum bharenge:

```cpp
pair<long long, long long> fairFee(long long n, long long c, long long f) {
    // smallest P with P * i >= S(i) for all i <= n, as {p, q} in lowest terms
}
```

### Input ke baare me sawaal

- Kya array kabhi na badhe aisa ho sakta hai? **Haan**, jab `n ≤ c`. Tab har push 1 ka hai aur jawab `1/1` hai.
- Numbers kitne bade hain? `n` aur `c` `10^18` tak, `f` 2 se 10, aur `10^4` din tak.
- Kya capacity guna `f` `10^18` paar kar sakta hai? **Haan**, aur `2^63` bhi: `10^18 · 10` 64 bits me nahi aata.

### Output ke baare me sawaal

- Kya jawab poora number hai? **Aam taur par nahi.** `16 1 2` ke liye ye `8/3` hai.
- Kya fraction chhota karna zaroori hai? **Haan.** `24/9` aur `8/3` ek hi number hain, par sirf `8/3` maana jaata hai.
- `p` aur `q` kitne bade ho sakte hain? `q` zyada se zyada ek push number hai, to zyada se zyada `10^18`; `p` zyada se zyada kul cost hai, `3 · 10^18` se neeche. Dono signed 64-bit integer me aate hain, to C++, C ya Java me big integers kabhi nahi chahiye; sirf JavaScript ko `BigInt` chahiye, kyunki uske saadhe numbers sirf `2^53` tak exact hain.

### Bank ke baare me sawaal

- Bank kab jaancha jaata hai? **Har push ke baad**, us push ki asli cost chukaane ke baad.
- Wo fail kyun ho sakta hai? Badhaane wala push mehenga hai: wo saari copies ka bhugtaan ek saath karta hai.
- Kaunsi fees hamesha chalti hai? Koi bhi `P` jisme har `i ≤ n` ke liye `P · i ≥ S(i)`. Aisa sabse chhota `P` `S(i) / i` ki **sabse badi** value hai.

### Tareeke ke baare me sawaal

- Kya pushes simulate kar sakte hain? **Sirf checker ki tarah**: `10^18` pushes bahut zyada hain.
- Kya averages ke liye `double` le sakte hain? **Nahi.** 3 ke paas ke do alag fractions ek hi `double` me round ho sakte hain, aur hume exact fraction print karna hai.
- Hume sach me kitne pal dekhne hain? Hum dikhayenge: sirf badhaane wale pushes, zyada se zyada lagbhag 60, aur ant me sirf aakhri.

Kaam ko apne shabdon me dobara kehte hain: **pehle `n` pushes par sabse bada chalta average `S(i) / i` exact nikaalo, `n` pushes kiye bina.**

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain aur chalta total `S(i)` aur chalta average likhte hain.

```text
c = 1, f = 2
push i:   1    2    3    4    5     6     7     8     9     10
cost:     1    2    3    1    5     1     1     1     9     1
S(i):     1    3    6    7    12    13    14    15    24    25
S(i)/i:   1    3/2  2    7/4  12/5  13/6  2     15/8  8/3   5/2
```

**Kyun ye example?** Ye pehle sample ke din 1 ki shuruaat hai. Average badhaane wale pushes 2, 3, 5 aur 9 par uchhalta hai, aur beech me phisalta hai. Ab tak ki sabse oonchi value push 9 par hai: `24/9 = 8/3`. Pushes 10 se 16 use step by step phir neeche laate hain, din ke ant me `31/16` tak.

```text
c = 5, f = 3, n = 3:   costs 1, 1, 1   ->  S(i)/i = 1 always   ->  1/1
```

**Kyun ye example?** Ye badhne ka "khaali" case hai: kuch kabhi nahi badhta, to fees theek 1 hai, aur hum `1/1` print karte hain.

```text
c = 2, f = 3, n = 6:   costs 1, 1, 3, 1, 1, 1
S(i)/i: 1, 1, 5/3, 6/4, 7/5, 8/6     ->  the largest is 5/3
```

**Kyun ye example?** Akele badhaav ke baad teen aur saste pushes average ko `8/6 = 4/3` tak girate hain. Poore din ka average sahi jawab se kam hai; gullak ko push 3 ke baad bhi bachna hai.

Kuch observations:

- Do badhaavon ke beech har push theek 1 ka hai, to `S(i)` 1 badhta hai jabki `i` 1 badhta hai. Kyunki `S(i)/i ≥ 1`, dono me 1 jodna fraction ko sirf 1 ki taraf **neeche** la sakta hai.
- To maximum hamesha kisi **badhaane wale push** par hai.
- Badhaane wale pushes `i = cap + 1` hain, `cap = c, c·f, c·f², ...` ke liye, jab tak `cap ≤ n − 1`. `n ≤ 10^18` ke liye ye zyada se zyada lagbhag 60 hain.

### Brute force

Har push karo aur sabse achha fraction rakho:

```python
for i in range(1, n + 1):
    cost = 1
    if size == cap:
        cost += size
        cap *= f
    size += 1
    total += cost
    best = max(best, Fraction(total, i))
```

Ye exact aur sahi hai, aur ye hamara checker hai. Par `n` `10^18` ho sakta hai: ek arab pushes har second par bhi ek din ke liye 30 saal se zyada lagenge.

### Optimal

Observation se, hume sirf badhaane wale pushes ke averages chahiye. Badhaane wale push `i = cap + 1` par ab tak ki copies `c + c·f + ... + cap` hain, to `S(i) = i + copies`. Hum capacities par chal sakte hain aur copies ka chalta jod rakh sakte hain:

```python
copies = 0
cap = c
while cap <= n - 1:
    copies += cap
    i = cap + 1
    spent = i + copies          # S(i) at this growth push
    # candidate: spent / i
    if cap > (n - 1) // f:
        break
    cap *= f
```

Maximum theek badhaane wale push par kyun hai? Koi bhi push `i` lo jo array nahi badhata, `i ≥ 2` ke saath. Uski cost 1 hai, to `S(i) = S(i − 1) + 1`. Kyunki har push kam se kam 1 ka hai, `S(i − 1) ≥ i − 1`, to usse pehle ka average kam se kam 1 hai. Ab `S = S(i − 1)` ke saath `(S + 1)/(i)` ko `S/(i − 1)` se milao: pehla doosre se zyada se zyada tab hai jab `(S + 1)(i − 1) ≤ S · i`, yaani `i − 1 ≤ S`, jo abhi dekha ki sach hai. To sasta push chalta average kabhi nahi badhata. Har badhat badhaane wale push par hoti hai.

Kaunsa candidate sabse bada hai? Table dekho: badhaane wale pushes par averages `3/2, 2, 12/5, 8/3` the, har ek pichhle se bada. Ye sanyog nahi hai. Maan lo `x` wo capacity hai jo badhaane wale push par bhari hai, to `i = x + 1` aur copies `c + c·f + ... + x = (f·x − c)/(f − 1)` hain. Tab

```text
S(i) / i  =  1 + copies / i  =  1 + (f·x − c) / ((f − 1)(x + 1))
```

Jaise `x` badhta hai, `(f·x − c) / (x + 1)` bhi badhta hai: `x` se `x + 1` jaane par isme `(f + c) / ((x + 1)(x + 2)) > 0` judta hai. To har badhaane wale push par average pichhle se bada hai, aur **jawab aakhri badhaane wale push ka average hai**, ya koi na ho to `1/1`. Hum loop me har candidate phir bhi nikaalte hain, kyunki aakhri wala bas wahi hai jo loop rukne par hamare paas hai.

Ant me chhota karo: `spent` aur `i` ko unke gcd se bhaag do.

Pehle sample par ise haath se chalate hain, pehle din se:

```text
day 16 1 2:  cap 1: copies 1,  i 2,  spent 3      (1 <= 15 // 2 = 7, cap -> 2)
             cap 2: copies 3,  i 3,  spent 6      (2 <= 7, cap -> 4)
             cap 4: copies 7,  i 5,  spent 12     (4 <= 7, cap -> 8)
             cap 8: copies 15, i 9,  spent 24     (8 > 15 // 2 = 7: stop)
             last 24/9, gcd 3  ->  8/3
day 3 5 3:   cap 5 > 2: no growth  ->  1/1
day 6 2 3:   cap 2: copies 2, i 3, spent 5        (2 > 5 // 3 = 1: stop)
             last 5/3, gcd 1  ->  5/3
```

Output `8/3`, `1/1`, `5/3` hai, jaisa chahiye. Dekho har din ko kitna kam kaam chahiye tha: pehle ko chaar rounds, doosre ko koi nahi, teesre ko ek. Rounds ki ginti badhaavon ki ginti hai, aur wo sirf `log n` ki tarah badhti hai: `f = 2` ke saath `n = 10^18` ko bhi 60 rounds chahiye.

Aur doosra sample, jahan pehle din paanch badhaav hain:

```text
day 1000000 1 10:   cap 1, 10, 100, 1000, 10000, 100000 all <= 999999
                    copies 1 + 10 + ... + 100000 = 111111
                    last growth push i = 100001, spent = 100001 + 111111 = 211112
                    gcd(211112, 100001) = 11  ->  19192/9091
day 1000000 999999 2:  one growth at push 1000000: spent = 1000000 + 999999 = 1999999
                    gcd = 1  ->  1999999/1000000
day 1 1 2:          cap 1 > 0: no growth  ->  1/1
```

Pehle din ka gcd Euclid ke algorithm se teen steps me milta hai: `gcd(211112, 100001) = gcd(100001, 11110) = gcd(11110, 11) = 11`, kyunki `11110 = 11 · 1010`. Euclid ke algorithm ko `10^18` ke paas ke numbers ke liye bhi sirf lagbhag 90 steps chahiye, to chhota karna sasta hai.

`cap *= f` se pehle `cap > (n − 1) // f` check kyun? Agle badhaav ko `cap · f ≤ n − 1` chahiye. Ise `cap ≤ (n − 1) // f` likhna wahi sawaal `cap · f` nikaale bina poochhta hai, jo `10^18` ke paas ke `cap` ke liye 64-bit integer ko overflow karta. Ye `fest-split-master-case` wali hi "guna se pehle compare karo" chaal hai.

Aur kya `copies` aur `spent` surakshit hain? Copies `c + c·f + ... + x ≤ x · f/(f − 1) ≤ 2x` hain, aur `x ≤ n − 1 < 10^18`, to copies `2 · 10^18` se neeche rehti hain, aur `spent = i + copies` `3 · 10^18` se neeche. Signed 64-bit integer lagbhag `9.2 · 10^18` tak rakhta hai.

Ek galat mod dekhne laayak hai: "fees poore din ki har push ki average cost hai".

```python
total = n + copies
return reduce(total, n)        # the average at the END of the day
```

Din 1 ke liye ye `31/16` deta hai, `8/3` se kam. `31/16` ki fees ke saath push 9 ke baad gullak me `9 · 31/16 − 24 = 279/16 − 384/16 < 0` hai. **Seekh: amortized seema run ke har prefix ke baare me hai, sirf poore run ke nahi. Gullak ko sabse bure pal se bachna hai, aur sabse bura pal mehenge step ke turant baad hai.**

> **Note:** Ye ye bhi samjhata hai ki lesson ka doubling ke liye "har push 3 coins" surakshit hai par tang nahi. `c = 1`, `f = 2` ke liye badhaane wale pushes par averages `3/2, 2, 12/5, 8/3, 48/17, ...` hain, 3 ki taraf rengte hue par kabhi pahunchte nahi. Bahut bade `n` ke liye sabse chhoti fees 3 se thodi kam hai, jaise `n = 10^18` ke liye `576460752303423488/192153584101141163`. To 3 hi sabse chhota **poora** number hai jo hamesha chalta hai.

Doosra galat mod value ka nahi, printing ka hai: `24/9` sahi nikaalna par use waise hi print karna. Checker text compare karta hai, aur `24/9` aur `8/3` alag strings hain. Statement jaan-boojhkar sabse chhota roop maangta hai: sabse chhote roop ka fraction sirf ek tarah likha ja sakta hai, to jawab exact aur jaanchne laayak hai. **Seekh: jab jawab fraction ho, to format bhi jawab ka hissa hai. Use chhota karo.**

### Fees par binary search kyun nahi?

"Sabse chhota `P` jiske liye kuch sach ho" ke liye pehla swaabhaavik idea binary search hai: `P` andaaza lagao, gullak simulate karo, badlo. Yahan ye do baar fail hota hai. Ek andaaze ka simulation `n` steps leta hai, jo pehle se bahut slow hai. Aur jawab `10^18` tak ke denominator wala fraction hai, to real numbers par binary search us par kabhi exact nahi pahunchta. Ye pehchaanna ki gullak **kahan** sabse tang hai, aur us pal se fees seedhe nikaalna, tez bhi hai aur exact bhi. Jab "sabse chhoti value jiske liye" wali samasya ka monotone dhaancha tum bata sako, to seedha formula aksar search ko harata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya loop sirf `cap ≤ n − 1` tak chalta hai, taaki bilkul aakhri push par bhara array na gine? Haan: badhaav push `cap + 1` par hota hai, jo zyada se zyada `n` hona chahiye.
- Kya loop na chale to default jawab `1/1` hai? Haan. Aur jab loop kam se kam ek baar chalta hai, aakhri candidate use badal deta hai; hum kabhi `1/1` ke saath maximum nahi lete, kyunki har badhaane wale push ka average 1 se upar hai.
- Kya `cap · f` tab kabhi nahi nikalta jab wo overflow kar sake? Haan, check `cap > (n − 1) / f` pehle aata hai.
- Kya fraction gcd se chhota hota hai? Haan; C++ me hum apne function ko `gcdOf` naam dete hain, `gcd` nahi, taaki wo kabhi `std::gcd` se na takraaye.
- JavaScript me `n` aur `c` `2^53` paar karte hain, isliye hum har jagah `BigInt` lete hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam do saboot me tha: maximum badhaane wale push par hai, aur badhaane wale pushes me aakhri jeetta hai. Un saboot ke bina code andaaza lagta; unke saath, wo hisaab hai.

## Jaancho aur seekho

Pehle sample par code ko chalte dekho: har badhaane wale push ka ek frame, candidate average ke saath, aur har aakhri jawab ka ek frame.

[[visual:fair-fee-dry-run]]

Tasveer me `spent` aur `i` ko saath follow karo. Har badhaav frame par dono uchhalte hain: `i` pichhle badhaav se ab tak ke farak se, `spent` us farak plus copies se. Ek din ke andar fraction `spent/i` frame dar frame badhta hai, jo "aakhri badhaav jeetta hai" niyam ka numbers me saboot hai.

### Time complexity kya hai?

Har round capacity `f ≥ 2` se guna hoti hai aur zyada se zyada `10^18` rehti hai, to har din zyada se zyada lagbhag 60 rounds, plus ek gcd. Time complexity `O(t · log n)` hai. Brute force har din `O(n)` hai.

### Space complexity kya hai?

`O(1)`: har din kuch 64-bit numbers, `n` ka size chahe jo ho.

### Gullak, push dar push

Din 1 ke jawab ko `P = 8/3` ke saath gullak chalaakar jaancho. Fractions se bachne ke liye gullak ko coin ke tihaaiyon me likhte hain:

```text
push i:            1    2    3    4    5    6    7    8    9    10 ...  16
cost (in thirds):  3    6    9    3    15   3    3    3    27   3  ...  3
fee  (in thirds):  8    8    8    8    8    8    8    8    8    8  ...  8
bank (in thirds):  5    7    6    11   4    9    14   19   0    5  ...  35
```

Gullak kabhi 0 se neeche nahi jaati, aur push 9 ke baad wo **bilkul** 0 hai: fees `8/3` theek kaafi hai. Koi bhi chhoti fees push 9 ke baad gullak ko negative chhodti. "Sabse chhoti" ka yahi matlab hai: ek push hai jahan gullak poori khaali hai. Jawab se upar ki kisi bhi fees ke saath gullak me hamesha kuch bachta hai; usse neeche ki kisi bhi fees ke saath, gullak usi push par khaali ho jaati hai.

### `n` ke saath sabse chhoti fees kaise badalti hai

`c = 1` aur `f = 2` ke liye `n` badhne par jawab 3 ki taraf rengta hai:

```text
n:      10       100       1000      10^6        10^12            10^18
fee:    2.667    2.954     2.994     2.999994    2.99999999999    just below 3
```

Ye kabhi 3 tak nahi pahunchta, kyunki kisi bhi badhaane wale push par bhari capacity `x` ke liye copies `2x − 1` hain, aur `(i + copies)/i = (3x)/(x + 1) < 3`. Lesson ne har push 3 coins liye; ye table dikhati hai ki har `n ≥ 5` ke liye 3 sabse chhoti poori fees hai, aur koi chhoti fixed fees har `n` ke liye nahi chalti.

### Sabse bure din ke baare me sochna

Kis din ko sabse badi fees chahiye? Fixed `f` ke liye fees sabse oonchi tab hai jab aakhri badhaav shuruaat ke mukable jitna ho sake der se ho, yaani jab `c` chhota ho aur `n` kisi badi capacity se theek upar ho. `f = 2` aur `c = 1` ke liye, jo din theek badhaane wale push `2^k + 1` par khatam ho use fees `3 · 2^k / (2^k + 1)` milti hai, apne size ke liye sabse badi mumkin. Hamare tests ke "theek badhaav" wale din yahi hain.

### Jawab growth factors ke baare me kya kehta hai

Seema `S(i)/i < 1 + copies/i < 1 + f/(f − 1)` batati hai ki badhta array sabse bure pal me, har push par, kitna mehenga hai:

```text
f = 2:   below 1 + 2   = 3
f = 3:   below 1 + 1.5 = 2.5
f = 10:  below 1 + 1.11 ≈ 2.11
```

Bada factor matlab har push par kam copies, par bada array jo zyadatar khaali ho sakta hai. Asli libraries time aur memory ke santulan ke liye 1.5 aur 2 ke beech chunti hain. Ye samasya us chunaav ka theek time wala hissa naapti hai.

### Potential nazariya

Lesson ka potential method wahi fees ek formula se deta hai. Doubling (`f = 2`) ke liye `Φ = 2 · size − cap` lo (aur shuruaat me 0). Sasta push 1 ka hai aur `Φ` ko 2 badhata hai: amortized 3. `size = cap` par badhaane wala push `1 + cap` ka hai, aur `Φ` `cap` se `2(cap + 1) − 2cap = 2` par jaata hai, `cap − 2` ki giraavat: amortized `1 + cap − cap + 2 = 3`. To har push 3 hamesha kaafi hai. Hamara exact jawab, 3 se thoda neeche, dikhata hai ki potential daleel lambe samay me tang hai.

### Kaunsa test kaunsi galti pakadta hai

- **Poore din ka average**: koi bhi din jiska `n` aakhri badhaav se kaafi aage ho, jaise `16 1 2`; anti tests me aise bahut din hain.
- **Chhota nahi kiya**: koi bhi din jiske aakhri fraction me common factor ho, jaise `24/9`; zyadatar din aise hain.
- **Ek-ek karke**: sirf bada `n`; saare random large aur anti tests me `n` `10^18` tak hai.
- **JavaScript `Number`**: `2^53` se upar `n` ya `c` wale din, wo bhi large tests me.
- **`cap · f` ka overflow**: `10^18` ke paas `n` ke kareeb `c` wale din, jaise boundary test `10^18  999999999999999999  2`.

### Bank se fees tak: ek nuskha

Ye samasya bank method ko hisaab me badal deti hai, aur ye nuskha doosre structures par bhi chalta hai:

1. Run ke har prefix ke liye pehle `i` operations ki asli cost `S(i)` likho.
2. Fixed fees `P` bank ko theek tab non-negative rakhti hai jab har `i` ke liye `P ≥ S(i)/i`.
3. Dhoondho ki `S(i)/i` kahan chotee par ho sakta hai: mehenge operations ke turant baad, kyunki 1 ke paas ki cost wale saste operations average ko sirf neeche kheenchte hain.
4. Chotiyon ko milao; aksar wo kram me hoti hain, jaise yahan, aur sirf aakhri maayne rakhti hai.

Two-stack queue ke liye chotiyaan bade le jaane ke turant baad hain; multi-pop stack ke liye bade pops ke turant baad. Aam jawab hamesha "sabse bada chalta average" hai, aur structure ki amortized cost us number ki seema hai jab runs lambe hote jaate hain.

### Overflow, step by step jaancha

Loop jo bhi value nikaalta hai aur `n ≤ 10^18` ke liye uska sabse bada size list karte hain:

```text
cap      <= n - 1          < 10^18
copies   <= 2 · cap        < 2 · 10^18
i        = cap + 1         <= 10^18
spent    = i + copies      < 3 · 10^18
cap · f  never computed unless cap <= (n - 1) / f, so cap · f <= n - 1
```

Sab kuch `9.2 · 10^18` se neeche rehta hai, sabse bada signed 64-bit value. Code likhne se pehle ye table banana rakhne laayak aadat hai: ek minute lagta hai aur judge se pehle overflow pakad leti hai.

### Dilchasp observations

- Jawab din ke ek hi pal par tay hota hai, aakhri badhaane wale push par; uske baad sab kuch bas gullak dobara bharta hai.
- Jawab `n` par nahi, `n` se pehle ke **aakhri** badhaav par nirbhar hai: do badhaane wale pushes ke beech ke saare `n` ek hi jawab dete hain. Jaise `c = 1`, `f = 2` ke saath `n = 9, 10, ..., 16` sab `8/3` dete hain.
- Badi shuruaati capacity `c` chhote `n` ke liye fees chhoti karti hai (kam badhaav), aur bahut bade `n` ke liye fees waise bhi usi seema `1 + f/(f − 1)` ki taraf jaati hai.
- Jab `c ≥ n`, array kabhi nahi badhta aur fees theek 1 hai: jo array shuru se kaafi bada hai wo kabhi copy nahi karta.
- Jawab `p/q` me `q` hamesha aakhri badhaane wala push gcd se bhaag diya hua hai, to `q` zyada se zyada `n` hai, aur `p/q` `f = 2` ke liye hamesha 3 se neeche aur `f = 10` ke liye `2.12` se neeche hai.
- Numerator aur denominator dono `10^18` ke paas ho sakte hain, to gcd maayne rakhta hai: chhota karna bhoolna usi number ke liye alag string deta hai.

### Aam galtiyan

- Poore din ka average `S(n)/n`: bahut chhota, aakhri badhaav ke baad gullak fail.
- Fees ko poore number tak round karna ya floating point lena: jawab exact fraction hona chahiye.
- Chhota karna bhoolna: `8/3` ki jagah `24/9`.
- Bina check ke `cap * f`: `10^18` ke paas `cap` ke liye overflow.
- Push `n + 1` par badhaav ginna (`cap ≤ n − 1` ki jagah `cap ≤ n`): ek extra, na hone wala badhaav.
- `2^53` se upar ki values ke liye JavaScript `Number`.
- Jawab `1/1` ki jagah 0 se shuru karna: bina badhaav wala din `1/1` print kare, kyunki har push phir bhi 1 ka hai.
- Floating point se maximum lena aur phir fraction me badalna: do paas ke candidates galat compare ho sakte hain.

### Apna code kaise test karo

1 se 300 tak har `n`, 1 se 40 tak `c` aur har `f` par brute force (exact fractions ke saath) se milao; ye chhote size ke kuch lakh din hain. Ye bhi jaancho ki tumhara jawab kabhi `1/1` se neeche nahi jaata aur `f = 2` ke liye kabhi `3/1` tak nahi pahunchta; us range se bahar ka koi bhi output bug hai. Phir boundary din test karo: `c = 1` aur `f = 2` ke saath `n = 10^18` (lagbhag 60 badhaav), aur `n` se thode neeche `c` ke saath (ek badhaav jiski agli capacity overflow karti).

### Hamare tests kaunse edge cases jaanchte hain

Ek push, badhaane wale push par theek `n` aur ek kam, badi shuruaat jahan pehla badhaav der se hai, bade factors, `n` se thoda neeche `c`, `c = n` aur `c > n` (koi badhaav nahi), sabse chhote aur sabse bade `c` ke saath `n = 10^18`, aur random, theek-badhaav, badhaav-se-theek-pehle aur badhaav-ke-bahut-baad wali values ke `10^4` din.

### Interview follow-ups

- "Agar har copy 1 ki jagah `w` coins ki ho to?" Tab `S(i) = i + w · copies`, aur wahi loop chalta hai; seema `1 + w · f/(f − 1)` ban jaati hai.
- "Sabse chhoti poori fees kya hai?" Jawab ko upar round karo: `⌈p/q⌉`. Doubling ke liye ye `n ≥ 5` hote hi 3 hai.
- "Shrink niyam ke saath pops jodo." Tab bank ko shrink copies ka bhi bhugtaan karna padta hai; chauthai niyam ke saath constant fees phir bhi chalti hai, jo `thali-rack-bulk-resize` ka vishay hai.
- "Diye gaye `n` ke liye kaunsa growth factor `f` sabse chhoti fees deta hai?" 2 se 10 tak har `f` wahi loop chalao aur fractions ko cross-multiply karke milao (128-bit ya `BigInteger` lo, kyunki gune lagbhag `3 · 10^36` tak pahunchte hain).
- "Gullak `B` coins ke saath shuru ho sakti hai." Tab shart `P · i + B ≥ S(i)` hai, sabse bura pal phir bhi badhaane wala push hai, aur sabse chhota `P` badhaane wale pushes par sabse bada `(S(i) − B)/i` hai, ya 0 agar `B` sab dhak le; ab aakhri badhaav hamesha sabse bura nahi, to saare candidates milao.

**Reflection: bank method aksar "fees chuno aur jaancho" ki tarah sikhaaya jaata hai. Sabse chhoti fees maangna use run ke sabse bure pal ki khoj bana deta hai: chalta average badhaav ke turant baad chotee par hota hai, aur har agle badhaav ke baad aur oonchi chotee par. Do chhote saboot `10^18` pushes ko lagbhag 60 candidates tak le aate hain, aur exact fractions jawab ko imaandaar rakhte hain. Wahi aadat, har pal jaanchne ki jagah sabse tang pal dhoondhna, kai amortized daleelon ko tez code me badalti hai.**
