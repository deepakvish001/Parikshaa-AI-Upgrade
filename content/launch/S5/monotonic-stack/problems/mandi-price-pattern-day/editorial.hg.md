## Samasya

**Din `k` settle day hai agar aise din `i < j < k` hon ki `a[i] < a[k] < a[j]`: ek neecha, phir ek chotti, phir unke strictly beech ka bhaav. Pehla settle day print karo, ya `-1`. Ye kaam mumkin choityon ke stack se ek pass me karo.**

```text
Input           Output
2               4
5               -1
3 6 2 5 4
3
5 4 3
```

`3 6 2 5 4` me din 4 (bhaav `5`) din 1 ke neeche `3` aur din 2 ki chotti `6` ke beech baithta hai. `5 4 3` me bhaav sirf girta hai, to koi din settle nahi hota.

## Samasya samjho

Seedhe code par mat koodo. Teen din shaamil hain, ek fixed order me, ek fixed shape ke saath: neecha, ooncha, beech. Saare triples check karna likhne me aasaan hai aur bahut slow. Trick ye dekhna hai ki har baad wale din ke liye ateet ki bas thodi si jaankaari maayne rakhti hai, aur ek stack theek wahi jaankaari rakh sakta hai.

> **Note:** Interview me kisi bhi "teen ka pattern" sawaal par pehle do baatein poochho: "kya din isi order me hone chahiye?" aur "kya comparisons strict hain?". Yahan order `i < j < k` hai, values ko `a[i] < a[k] < a[j]` maanna hai, aur dono nishaan strict hain.

Statement ko uske **key parts** me todte hain:

- Hum **order me** teen din dhoondhte hain: `i` pehle, phir `j`, phir `k`.
- Bhaav **`a[i] < a[k] < a[j]`** maanne chahiye: aakhri bhaav pehle do ke beech, pehla sabse neecha.
- Dono comparisons **strict** hain: barabar bhaav pattern nahi banate.
- Hume aisa **pehla** din `k` chahiye jiske paas aise `i` aur `j` hon, **1 se** gina hua.
- Agar koi din kaam nahi karta, to hum **`-1`** print karte hain.
- Ek input me kai bhaav lists aati hain, sab milakar zyada se zyada `10^5` din.

Koi bhi logic likhne se pehle, function ka shape likh lete hain jise hum bharenge:

```cpp
int firstSettleDay(const vector<int>& a) {
    // walk the days in order
    // a stack of days that could still be the peak j for a later day
    // for each peak, the lowest price before it
    // the first day k that fits between some peak and its low is the answer
}
```

Abhi har line nahi pata. Par itna pata hai ki ye left se right ek pass hai, kyunki hume **pehla** `k` chahiye, aur din `k` ka jawab sirf usse pehle ke dinon par depend karta hai.

### Input ke baare me sawaal

- Kya list 3 din se chhoti ho sakti hai? **Haan.** Tab jawab `-1` hai.
- Kya bhaav repeat ho sakte hain? **Haan**, aur repeats kabhi madad nahi karte, kyunki dono nishaan strict hain.
- Bhaav kitna bada? **1 se `10^6` tak.** Hum bhaav sirf compare karte hain.
- Kitne din? Saari lists milakar **`10^5` tak**.

### Pattern ke baare me sawaal

- Kya `i`, `j`, `k` paas-paas hone chahiye? **Nahi.** Us order me koi bhi din.
- Fixed chotti `j` ke liye kaunsa neecha `i` sabse achha hai? **`j` se pehle ka sabse neecha bhaav.** Agar koi neecha kaam karta hai, to sabse neecha bhi karta hai.
- Kya hume `i` aur `j` print karne hain? **Nahi**, sirf `k`. To har chotti ke liye bas ek number chahiye: usse pehle ka sabse neecha bhaav.

> **Note:** Doosra jawab samasya ko chhota kar deta hai. Chotti `j` bas do numbers se bataayi jaati hai: uska bhaav `a[j]`, aur `low[j]`, usse pehle ka sabse neecha bhaav. Din `k` settle hota hai agar kisi chotti ke liye `low[j] < a[k] < a[j]`: bhaav `a[k]` khule interval `(low[j], a[j])` ke andar girta hai.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Jawabon aur text me din 1 se ginte hain.

```text
a = 3 6 2 5 4        ->   4
```

**Kyun ye example?** Ye sample 1 hai. Chotti din 2 (`6`) hai, uska neecha din 1 (`3`), aur din 4 (`5`) `(3, 6)` ke andar pehla bhaav hai. Din 3 (`2`) andar nahi: wo neeche se bhi neeche hai. Din 5 (`4`) bhi settle hota, par hume pehla chahiye.

```text
a = 5 1 3            ->   -1
```

**Kyun ye example?** Ye pattern jaisa lagta hai: ek `1` hai jo `3` se neecha hai, aur ek `5` jo ooncha. Par `1` `5` ke **baad** aata hai. Neecha chotti se **pehle** aana chahiye. To chotti `5` ka neecha "kuch nahi" hai, aur `3` settle nahi hota. Jo tareeka "chotti se pehle ka sabse neecha" ki jagah "ab tak ka sabse neecha" use karta hai, wo yahan galat hota hai.

```text
a = 2 5 2 5 2        ->   -1
```

**Kyun ye example?** Barabar bhaav. Din 3 ka `2` din 1 ke neeche `2` se **upar** nahi, aur din 4 ka `5` din 2 ki chotti `5` se **neeche** nahi. Non-strict nishaanon ke saath din 3 settle hota. Statement ke strict nishaanon ke saath kuch nahi hota.

Aur ek aur: `2 5 1 3` `4` deta hai. Din 4 ki chotti din 2 (`5`) hai, do din peeche. Theek pehle wala din, `1`, `3` se neecha hai, to wo chotti nahi ho sakta. Jo tareeka sirf pichhle din ko chotti maanta hai wo ise chook jaata hai.

Kuch observations:

- Har chotti `j` ke liye sirf `a[j]` aur `low[j]` maayne rakhte hain.
- Din `k` settle hota hai agar kisi pehle ki chotti ke liye `low[j] < a[k] < a[j]`.
- Baad wali chotti ka neecha kam ya barabar hota hai: `j` ke right jaane par `low[j]` sirf neeche ja sakta hai, kyunki usse pehle aur din aa jaate hain.

### Brute force

Sabse sachcha brute force har triple aazmata hai: har `k` ke liye, har `j < k`, har `i < j`. Ye `O(n^3)` hai, 30 dinon ke liye theek aur usse zyada ke liye bekaar.

Ek behtar slow idea neechon wala observation use karta hai. Har `k` ke liye `j` ko pehle din se scan karo, aur chalte-chalte `j` se pehle ka sabse neecha bhaav rakho:

```python
for k in range(n):
    lowest = INF
    for j in range(k):
        if lowest < a[k] < a[j]:
            return k + 1
        lowest = min(lowest, a[j])
```

Ye `O(n^2)` hai. Jab settle day jaldi aata hai, ye tez hai. Par jab jawab der se aata hai ya `-1` hai, ye sab scan karta hai. Bina kisi settle day wali `10^5` dinon ki list ko lagbhag `5 · 10^9` steps chahiye.

### Optimal

`k` ko left se right chalao, aur **mumkin choityon ka stack** rakho: wo din `j` jo abhi bhi kisi baad wale din ki chotti ho sakte hain. Har ek ke liye `low[j]` yaad rakho.

Jab din `k` aata hai:

1. **Jo choityan `a[k]` se upar nahi, unhe pop karo.** Jab tak top ka `a[top] ≤ a[k]` ho, use pop karo.
2. **Top check karo.** Agar stack khaali nahi aur `low[top] < a[k]`, to `low[top] < a[k] < a[top]`: din `k` settle hota hai. `k + 1` lautao (din 1 se ginte hain).
3. **Din `k` push karo** nayi mumkin chotti ki tarah, `low[k]` = din `k` se pehle ka sabse neecha bhaav ke saath. Phir sabse neecha bhaav update karo.

```python
for k in range(n):
    while stack and a[stack[-1]] <= a[k]:
        stack.pop()
    if stack and low[stack[-1]] < a[k]:
        return k + 1
    low[k] = lowest
    stack.append(k)
    lowest = min(lowest, a[k])
```

Do daave check karne hain.

**Daava 1: pop karne se kabhi pattern nahi khota.** Hum chotti `j` ko tab pop karte hain jab `a[j] ≤ a[k]`. Kya `j` kisi baad wale din `m` ki chotti ho sakti thi? Tab `low[j] < a[m] < a[j]`. Par din `k` bhi `m` ki chotti hota: `a[m] < a[j] ≤ a[k]`, aur `low[k] ≤ low[j] < a[m]`, kyunki `j` se pehle ka har din `k` se bhi pehle hai. To har baad wale din ke liye `k` kam se kam `j` jitni achhi chotti hai. `j` bhoolne se kuch nahi khota, bas `k` stack par jaana chahiye, aur wo jaata hai.

**Daava 2: sirf top check karna kaafi hai.** Pops ke baad stack ki har chotti ka bhaav `a[k]` se **upar** hai: bhaav neeche se upar strictly girte hain, aur top `a[k]` se upar hai. To test ka right aadha, `a[k] < a[j]`, sab ke liye sach hai. Left aadhe, `low[j] < a[k]`, ke liye hume **sabse chhote** neeche wali chotti chahiye. `j` ke right jaane par neeche sirf girte hain, aur top stack ka sabse baad ka din hai. To top ka neecha sabse chhota hai. Agar top fail hota hai, to har chotti fail hoti hai.

Milakar: har din `k` par check theek ye hai "kya koi chotti `j < k` hai jiske liye `low[j] < a[k] < a[j]`?". Pehla `k` jahan ye haan kahe, wahi jawab hai.

Chalo `3 6 2 5 4` par haath se chalate hain. Stack din (1 se ginte hue) uske bhaav aur neeche ke saath dikhata hai, `day:price/low` ki tarah.

```text
day  price  what happens                                    stack after          lowest after
1    3      stack empty: no peak; push 1 (low = none)       1:3/-                3
2    6      pop 1 (3 <= 6); stack empty; push 2 (low 3)     2:6/3                3
3    2      6 > 2 stays; low 3 < 2? no; push 3 (low 3)      2:6/3 3:2/3          2
4    5      pop 3 (2 <= 5); top 2: 6 > 5 and low 3 < 5      found: day 4
```

Din 4 chotti din 2 aur uske neeche `3` ke saath settle hota hai. Din 3 dekho: wo neeche `3` ke saath mumkin chotti ki tarah stack par gaya, aur din 4 ne use pop kar diya, kyunki `2` ka bhaav `5` se upar ki chotti kabhi nahi ho sakta.

Aur `5 1 3` par:

```text
day  price  what happens                                    stack after          lowest after
1    5      push 1 (low = none)                             1:5/-                5
2    1      5 > 1 stays; low none < 1? no; push 2 (low 5)   1:5/- 2:1/5          1
3    3      pop 2 (1 <= 3); top 1: 5 > 3, low none < 3? no  1:5/- 3:3/1          1
end         no day settled                                  answer -1
```

Chotti `5` ka neecha hamesha "kuch nahi" rehta hai, bhaav `1` aane ke baad bhi. Yahi rule hai "neecha chotti se pehle aana chahiye".

> **Note:** Kisi din ka neecha usi pal tay ho jaata hai jab din push hota hai. Wo us din se **pehle** ka sabse neecha bhaav hai, aur baad ke bhaav use kabhi nahi badalte. To hum pehle `low[k]` rakhte hain aur uske baad hi `lowest` ko `a[k]` se update karte hain: code theek wahi kehta hai jo rule kehta hai.

#### Ek galat mod: ab tak ka sabse neecha bhaav

Ek chhota version bas ek number rakhta hai, din `k` se pehle ka sabse neecha bhaav, aur `lowest < a[k] < a[top]` check karta hai. `5 1 3` par ye `3` jawab deta hai: `1 < 3 < 5`. Par `1` `5` ke baad aaya. **Seekh: jab pattern ka order ho, to har jaankaari ko us order ka sammaan karna chahiye. "Ab tak ka sabse neecha" "chotti se pehle ka sabse neecha" nahi hai.**

#### Ek galat mod: `<` ki jagah `<=`

`low[top] <= a[k]` likhne se neeche ke barabar bhaav settle ho jaata hai. `2 5 2` par ye `3` jawab deta hai, par `2 < 2` galat hai. **Seekh: type karne se pehle statement ki inequality ek baar aur padho. Strict aur non-strict alag samasyayein hain.**

#### Ek galat mod: sirf pichhla din

Ek aur chhota version sirf `j = k - 1` ko chotti maanta hai. `2 5 1 3` par wo din 4 se chotti `5` kabhi nahi dekhta, kyunki din 3 (`1`) beech me khada hai. **Seekh: chotti `k` se pehle kahin bhi ho sakti hai. Isiliye hume stack chahiye, ek variable nahi.**

#### Ek galat mod: mashhoor right-se-left tareeka

Ye tay karne ka ek jaana-maana tareeka hai ki pattern **hai bhi ya nahi**: right se left stack ke saath chalo, ab tak ki sabse achhi "beech wali" value rakhte hue. Ye "haan" ya "nahi" sahi batata hai, par pattern ko uske **pehle** din `i` se dhoondhta hai, aakhri din `k` se nahi. Use "sabse chhota `k`" banana aasaan nahi. **Seekh: sawaal "kaunsa pehla?" walk ki disha tay karta hai. Hume pehla `k` chahiye, to hum left se right chalte hain aur pehle kaam karne wale `k` par rukte hain.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya hum jab tak `a[top] <= a[k]` pop karte hain? Haan: chotti `a[k]` se strictly upar honi chahiye.
- Kya hum `low[top] < a[k]` strictly check karte hain? Haan.
- Kya hum `k + 1` lautate hain, 1 se ginte hue? Haan.
- Kya `lowest` update karne se pehle `low[k]` set karte hain? Haan, jaisa upar ka note kehta hai.
- Kya `lowest` har bhaav se upar shuru hota hai, taaki pehle din ka koi neecha na ho? Haan: `10^9` (ya `INT_MAX`).
- Kya har list khaali stack se shuru hoti hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: choityan apne neechon ke saath push hoti hain, jo choityan kaafi oonchi nahi wo pop hoti hain, aur kisi chotti ke interval ke andar ka pehla din walk rok deta hai.

[[visual:mandi-pattern-dry-run]]

### Time complexity kya hai?

Har din zyada se zyada ek baar push aur zyada se zyada ek baar pop hota hai, aur hum jaldi ruk sakte hain. To time complexity har list ke liye `O(n)` hai aur kul `O(N)`, `N ≤ 10^5`: lagbhag `2 · 10^5` stack moves, bina settle day wali list par slow scan ke `5 · 10^9` steps ke muqable.

### Space complexity kya hai?

Stack aur `low` array dono zyada se zyada `n` numbers rakhte hain: `O(n)`.

### Dilchasp observations

- Stack me neeche se upar bhaav hamesha strictly girte hain, aur neeche se upar neeche (lows) non-increasing hote hain. Do sorted lists, ek pop rule se rakhi hui.
- Bina settle day wali list ka shape khaas hai: sabse oonche bhaav se pehle har bhaav uske baad ke har bhaav se upar hai, aur dono hisson ke andar bhi yahi. Hamara generator aisi lists jaan-boojh kar banata hai, kyunki wo slow scan ko aakhir tak chalaati hain.
- Agar bhaav kabhi nahi girte, to `a[k]` se upar koi chotti nahi hoti, to jawab `-1` hai. Agar kabhi nahi chadhte, to `a[k]` se neeche koi neecha nahi hota, to jawab bhi `-1` hai.
- Jawab, jab hota hai, kam se kam `3` hai.
- Hum pehle settle day par ruk sakte hain, to jis list me wo jaldi aaye wo lagbhag muft hai. Sabse bura case lambi list hai jiska jawab der se aaye ya na aaye.

### Aam galtiyan

- Chotti se pehle ke sabse neeche bhaav ki jagah ab tak ka sabse neecha bhaav use karna.
- Pattern check me `<=`, `low[top] <= a[k]`: neeche ke barabar bhaav settle ho jaata hai.
- Sirf pichhle din ko chotti maanna.
- Din ke number ki jagah 0-based index lautana.
- Sirf `a[k]` se strictly neeche ki choityan pop karna (`<=` ki jagah `<`): barabar chotti top par reh jaati hai, aur check `low[top] < a[k]` pass ho jaata hai jabki `a[k] < a[top]` galat hai. `1 5 5` `3` jawab deta.
- Nayi list ke liye stack aur `lowest` reset karna bhoolna.

### Hamare tests kin edge cases ko check karte hain

1 aur 2 din ki lists, sabse chhota pattern `1 3 2`, chotti ke baad neecha (`5 1 3`), neeche aur chotti par barabar bhaav, kai din peeche ki chotti, sirf chadhte ya sirf girte bhaav, ek ghaati, sirf teen alag bhaav, ek input me `10^4` chhoti lists, aur `10^5` dinon ki lambi lists jinme koi settle day nahi ya bilkul aakhir me hai.

### Ek lamba haath ka run: teen chhote badlaav

`a = 6 2 9 4 3 8` lo. Din 1 (`6`) bina neeche ke push hota hai. Din 2 (`2`) stack par uske upar rehta hai, neeche `6` ke saath. Din 3 (`9`) dono ko pop karta hai aur neeche `2` ke saath push hota hai. Din 4 (`4`): top din 3 hai, `9 > 4` aur `2 < 4`, to din 4 settle hota hai, chotti `9` aur neeche `2` ke saath.

Ab din 4 ko `1` karo: `a = 6 2 9 1 3 8`. Din 4 (`1`) neeche `2` se bhi neeche hai, to check fail hota hai aur wo neeche `2` ke saath push hota hai. Din 5 (`3`) use pop karta hai, kyunki `1 ≤ 3`. Top phir din 3 hai: `9 > 3` aur `2 < 3`, to din 5 settle hota hai.

Ek aur badlaav: `a = 6 2 9 1 1 8`. Din 5 (`1`) din 4 ko pop karta hai (barabar bhaav usse upar ki chotti nahi), din 3 ke khilaaf check fail hota hai (`2 < 1` galat hai), aur neeche `1` ke saath push hota hai. Din 6 (`8`) din 5 ko pop karta hai, aur top din 3 hai: `9 > 8` aur `2 < 8`. Din 6 settle hota hai. Teeno ko kagaz par follow karo: ye loop ki har line use karte hain.

### Slow idea itna slow kyun hai?

Slow scan har `k` ke liye din 1 se dobara shuru hota hai. Jab settle day jaldi hai, wo jaldi rukta hai, to random tests use nuksaan nahi karte. Anti tests aisi lists hain jinme **koi** settle day nahi (ya sirf bilkul aakhir me). Tab har `k` saare pichhle din scan karta hai: `10^5` dinon ke liye lagbhag `n^2 / 2 = 5 · 10^9` checks. Stack kisi din ko do baar nahi dekhta: pop hui chotti hamesha ke liye gayi, kyunki ek behtar chotti ne uski jagah le li. Anti tests par stack wala version saare `10^5` din chalta hai aur phir bhi C++ me kuch milliseconds aur Python me ek second se kaafi kam me khatam hota hai.

### Khud test karo: stress test

1 se 8 dinon ki random lists banao jinme bhaav `1` se `4` tak hon, aur triple loop se milao. Barabar bhaav aam hain, to `<=` wala galat mod jaldi fail hota hai, aur choityon ke baad neeche aam hain, to "ab tak ka sabse neecha" wala galat mod bhi jaldi fail hota hai. Phir speed test ke liye `10^5` dinon ki bina settle day wali lists banao (generator ke tareeke se).

### Tests kaise bane

Random lists ke alawa generator **bina** settle day wali lists banata hai: wo sabse ooncha bhaav random jagah rakhta hai, usse pehle ke dinon ko agle sabse bade bhaav deta hai aur baad ke dinon ko sabse chhote, aur har hisse ke andar yahi dohraata hai. Aisi list me kabhi `a[i] < a[k] < a[j]` nahi ho sakta. "Late" list unme se ek hai jiske aakhir me ek extra din pattern poora karta hai, to jawab bilkul aakhri din hai. Sirf chadhti, sirf girti, ghaati, aur sirf teen bhaav wali lists bhi hain.

### Har language me

- **C++** aur **Java**: bhaav aur dinon ke liye `int` kaafi hai. Jaise hi din settle ho, loop ke andar se lautao.
- **C**: do arrays, `low_before` aur `st`, `10^5` ke size ke; har list par `top = -1` se stack reset.
- **Python**: stack ke liye list aur `low` ke liye list. Jaldi lautao; anti tests par loop aakhir tak chalta hai, har list me lagbhag `10^5` steps, jo tez hai.
- **JavaScript**: `low` aur stack ke liye `Int32Array`, aur shuruaati `lowest` ke liye sabse badi `int` value.

### Ek chitra: har chotti ek khidki hai

Stack ki har chotti ko bhaavon ki ek **khidki** samjho: khula interval `(low[j], a[j])`. Din `k` settle hota hai agar uska bhaav kisi khidki me girta hai. `3 6 2 5 4` par, din 4 se theek pehle, stack me do khidkiyan hain:

```text
day 2: window (3, 6)      prices 4 and 5 fall inside
day 3: window (3, 2)      empty: a peak below its own low
price of day 4: 5
```

Din 3 ki khidki khaali hai, kyunki uska bhaav `2` uske neeche `3` se bhi neeche hai. Wo kabhi kuch nahi pakad sakti, aur din 4 use waise bhi pop kar deta hai. Din 2 ki khidki `5` ko pakadti hai.

Stack me upar jaate hue khidkiyon ke upar ke kinare strictly girte hain aur neeche ke kinare kabhi nahi chadhte. Har us khidki ko pop karne ke baad jiska upar ka kinara `a[k]` se upar nahi, saari bachi khidkiyan `a[k]` se upar pahunchti hain, aur top wali neeche sabse zyada neeche tak pahunchti hai. To agar koi khidki `a[k]` pakadti hai, to top wali pakadti hai. Ye phir se Daava 2 hai, chitra ke roop me.

### Stack kya rakhta hai, shabdon me

Din `k` par stack `k` se pehle ke wo din rakhta hai jo chotti ke roop me **haare nahi**: `k` se pehle ka koi baad wala din kam se kam utna ooncha nahi. Ye theek wo din hain jo `k - 1` tak apne baad ke har din se oonche hain. Har ek abhi bhi kisi bhavishya ke bhaav ki chotti ho sakta hai, aur koi doosra din in sabse milakar behtar nahi kar sakta. Ek din stack tab chhodta hai jab kam se kam utna ooncha din aata hai, kyunki naye ki khidki dono taraf kam se kam utni chaudi hai.

### Khud ko jaancho

Jawab padhne se pehle inhe stack ke saath hal karo.

- `1 3 2`: sabse chhota pattern. Din 3 (`2`) din 2 ki khidki `(1, 3)` ke andar hai. Jawab `3` hai.
- `3 1 4 2`: din 3 (`4`) din 1 aur 2 ko pop karta hai aur khidki `(1, 4)` kholta hai. Din 4 (`2`) uske andar hai. Jawab `4` hai.
- `1 2 3 4`: har din apne pehle wale ko pop karta hai, aur koi khidki kabhi naye se upar nahi pahunchti. Jawab `-1` hai.
- `4 4 6 5 5`: din 2 din 1 ko pop karta hai (barabar bhaav), aur uski khidki `(4, 4)` khaali hai. Din 3 (`6`) use pop karke `(4, 6)` kholta hai. Din 4 (`5`) andar hai. Jawab `4` hai, `5` nahi: hume pehla din chahiye.

Agar koi number na mile, to pehle barabar bhaav check karo, aur phir check karo ki har khidki ka neecha uski chotti se **pehle** ke dinon se aata hai.

### Pehle haan par kyun ruk sakte hain?

Din `k` ka check sirf `k` se pehle ke din use karta hai, aur wo exact hai: wo tabhi haan kehta hai jab din `k` settle hota hai. To pehla `k` jahan wo haan kahe, pehla settle day hai, aur uske baad kuch use badal nahi sakta. Ye un bahut si stack samasyaon se alag hai jahan element ka jawab baad me milta hai, jab koi doosra element use pop karta hai. Yahan din `k` ka jawab din `k` **par** hi, peeche dekhkar, tay hota hai. Isse jaldi `return` surakshit hai, aur iska matlab ye bhi hai ki jawab ke baad ke din kabhi nahi chahiye, isiliye jaldi settle day wali list lagbhag muft hai.

### Yahi idea aur jagah

"Har candidate ko kuch numbers se batao, phir un candidates ko phenko jo har number par haare hue hain" ek pattern hai jo tum phir milenge. Yahan chotti uske bhaav aur neeche se bataayi jaati hai, aur kam se kam utna ooncha naya din purane ko dono par harata hai. Lesson ke "next greater" stack me candidates ek number se bataaye jaate the, unki value. Baad ke chapters windows ke liye deques ke saath, aur geometry aur scheduling me pairs ki sorted lists ke saath yahi trick use karte hain. Jab bhi candidates ki list rakho, poochho: "ek candidate kab har bhavishya ke sawaal ke liye doosre se kabhi behtar nahi hota?" Wahi pop karne wale hain.

### Interview follow-ups

- "Bas batao ki pattern hai ya nahi." Wahi code, `k + 1` ki jagah `true` lautate hue. Ya right-se-left tareeka.
- "`i`, `j` aur `k` print karo." Har chotti se pehle ke sabse neeche bhaav ka index rakho, sirf value nahi.
- "Saare settle days gino." Pehle par mat ruko; check paas karne wala har din settle day hai, kyunki check har din ke liye exact hai.
- "Pattern `a[i] < a[j] < a[k]` (teen chadhte bhaav)." Bahut aasaan: ab tak ka sabse chhota bhaav aur ab tak ka sabse chhota "doosra" bhaav rakho.

**Reflection ek naye idea ko purane se jodta hai: lesson ka stack elements ko bade ke intezaar me rakhta tha; yahan stack ka har element ek aur number saath le jaata hai, usse pehle ka sabse neecha bhaav, aur pop ka rule "kam se kam utna ooncha naya din tumhari jagah leta hai" wahi haraane wala idea hai jisne lesson ke stack ko tez banaya.**
