## Samasya

**Hume `n` card numbers milte hain, har ek `0` se `1000000` tak, aur ek total `T`. Function `countPairs(a, target)` ke andar positions `i < j` ke wo jode ginne hain jinme `a[i] + a[j] = T`, ek 64-bit integer me.**

```text
Input                Output
6 8                  3
3 5 4 4 5 1
```

Card `3` dono cards `5` me se har ek ke saath joda banata hai: ye `2` jode hain. Dono cards `4` `1` aur banate hain. Card `1` ko `7` chahiye, aur wo nahi hai. To jawab `3` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Ginti wale problem me sabse kaam ka sawaal hai "theek-theek ek cheez kya hai jo main gin raha hoon?" Yahan ek cheez positions ka ek joda hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume ek line me `n` **cards** milte hain. Har card ki ek position aur ek number hai.
- Ek **joda** do alag positions `i < j` hai. Jode ke andar kram maayne nahi rakhta: `(i, j)` aur `(j, i)` ek hi joda hai, jo **ek baar** ginta hai.
- Alag positions par **ek hi number** wale do cards alag cards hain. Wo joda bana sakte hain.
- Koi card **khud se joda nahi bana sakta**. Ye zaroori hai jab `x + x = T` ho.
- Hum lautate hain ki **kitne** jode hain, kaunse nahi. Ye number bahut bada ho sakta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long countPairs(const vector<int>& a, int target) {
    // for every card, find how many cards can be its partner
    // count each pair exactly once
    return pairs;
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (cards aur `T`), bahar kya aata hai (ek badi ginti), aur ki jawab ka type pehle se ek faisla hai: `long long`.

### Array ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Kam se kam 1 card hai.
- Kitna lamba ho sakta hai? **10^5 cards tak.**
- Kya sorted hai? **Nahi**.
- Kya numbers dohra sakte hain? **Haan**. Kai cards par ek hi number ho sakta hai.

### Har number ke baare me sawaal

- Kya number negative ho sakta hai? **Nahi**.
- Kya ye `0` ho sakta hai? **Haan**. To box `0` ek asli box hai.
- Sabse bada number kya hai? **1000000.** Itna chhota ki har number ka ek box ban sake.

### T ke baare me sawaal

- Kya `T` `0` ho sakta hai? **Haan**. Tab sirf do cards `0` joda banate hain.
- `T` kitna bada ho sakta hai? **2000000 tak.** Ye kisi bhi card se bada hai. To partner `T - x` hamare aakhri box se bada ho sakta hai.
- Kya `T - x` negative ho sakta hai? **Haan**, jab `x > T` ho. Tab card ka koi partner hi nahi hai.

> **Note:** Jo value hum nikaalte hain, jaise `T - x`, wo hamesha sahi index nahi hoti. `cnt[T - x]` padhne se pehle `0 <= T - x <= top` jaanchna zaroori hai.

### Aur sawaal

- Agar do jode ek card share karein, to kya dono ginte hain? **Haan**. `3 5 5` me `T = 8` ke saath card `3` do jodon me hai, aur jawab `2` hai.
- Kya hum jode print karte hain? **Nahi**. Sirf ye ki kitne hain.

### Output ke baare me sawaal

- Ek number. Ye `0` ho sakta hai.
- Ye kitna bada ho sakta hai? Agar saare `10^5` cards par `500000` ho aur `T = 1000000`, to har joda ginta hai: `10^5 * (10^5 - 1) / 2`, yaani `4999950000`. **Ye `2^31 - 1 = 2147483647` se zyada hai.** To jawab ko 64 bits chahiye: C++ me `long long`, Java me `long`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
T = 8:  3 5 4 4 5 1   ->  3
```

**Kyun ye example?** Isme repeats ke saath ek aam joda hai (`3` do `5` ke saath), do barabar cards ka joda hai (`4` aur `4`, jahan `x + x = T`), aur bina partner ka ek card (`1`). Ye chhota aur random jaisa hai.

```text
T = 10:  1 2 3 4   ->  0
```

**Kyun ye example?** Koi joda hi nahi. Jawab `0` apne aap aana chahiye.

```text
T = 8:  4 4 4 4   ->  6
```

**Kyun ye example?** Har card `T / 2` hai. Inme se koi bhi do joda banate hain: `4 * 3 / 2 = 6`. Ye example "card ka khud se joda" aur "har joda do baar gina" dono ko pakadta hai.

```text
T = 7:  10 20 30 40   ->  0
```

**Kyun ye example?** Har partner `T - x` negative hai. Yahan bina jaanch ke `cnt[T - x]` padhna array ke bahar padhna hoga.

Haath se chalane ke liye hum pehla example lenge. Isme har tarah ka card hai aur ye chhota rehta hai.

Kuch observations:

- Card `x` ke liye partner par **theek** `T - x` hona chahiye. Koi aur vikalp nahi. To "`x` ke kitne partners hain?" wahi hai jo "kitne cards par `T - x` hai?", aur ye count array ka ek box hai.
- Har jode me ek **baayan** card aur ek **daayan** card hota hai. Agar har joda sirf uske daayen card se ginein, to wo theek ek baar ginta hai.
- Koi card kabhi apna partner nahi hota. Agar hum sirf maujooda card se **pehle** wale cards dekhein, to maujooda card unme nahi hota.

### Brute force

Chalo index 0 se sabse seedhe idea ke saath shuru karte hain: har joda `i < j` aazmao aur jod jaancho.

`3 5 4 4 5 1` par `T = 8` ke saath:

- `i = 0` (card `3`): `3 + 5 = 8` haan, `3 + 4 = 7` nahi, `3 + 4 = 7` nahi, `3 + 5 = 8` haan, `3 + 1 = 4` nahi. Do jode.
- `i = 1` (card `5`): `5 + 4 = 9` nahi, `5 + 4 = 9`, `5 + 5 = 10`, `5 + 1 = 6`. Koi nahi.
- `i = 2` (card `4`): `4 + 4 = 8` haan, `4 + 5 = 9`, `4 + 1 = 5`. Ek joda.
- `i = 3` (card `4`): `4 + 5 = 9`, `4 + 1 = 5`. Koi nahi.
- `i = 4` (card `5`): `5 + 1 = 6`. Koi nahi.

Kul `3`. Code me:

```python
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] + a[j] == target:
            pairs += 1
```

Ye sahi hai. `j` ko `i + 1` se shuru karne se `i < j` milta hai, to koi joda do baar nahi ginta aur koi card khud se nahi milta. Par aazmane wale jode `n * (n - 1) / 2` hain, `10^5` cards ke liye lagbhag `5 * 10^9`. Bahut dheema.

Isse behtar kya ho sakta hai? Samay ke dabbe:

- `O(n log n)` ka matlab aksar sorting hota hai. Wo humne abhi nahi seekha (stage S3), aur sorting cards ko idhar-udhar kar deti hai, jisse "kaunse jode?" sochna mushkil ho jaata hai.
- `O(n + top)` ka matlab hai cards par ek pass, har card par `O(1)` kaam, aur ek count array. Iske liye "kitne partners?" ka jawab ek kadam me chahiye. Count array theek yahi karta hai.

> **Note:** Har wo idea likho jo limits me fit ho, phir har ek ko apne example par aazmao. Kisi idea ko kaagaz par fail hone se pehle mat phenko.

### Optimal

**Pehli koshish: pehle sab gino, phir dekho.** Pehle count array me **saare** cards bhar do. Phir har card `x` ke liye `cnt[T - x]` jodo. Hamare example par poori ginti `cnt[1] = 1`, `cnt[3] = 1`, `cnt[4] = 2`, `cnt[5] = 2` hai. Ab:

- card `3`: `cnt[5] = 2`. Total `2`.
- card `5`: `cnt[3] = 1`. Total `3`.
- card `4`: `cnt[4] = 2`. Total `5`.
- card `4`: `cnt[4] = 2`. Total `7`.
- card `5`: `cnt[3] = 1`. Total `8`.
- card `1`: `T - 1 = 7`, koi box nahi. Total `8`.

**Lekin ye galat jawab hai!** Hume `8` mila, `3` nahi. Do cheezein galat hui:

1. **Har joda do baar gina gaya.** Joda (`3`, pehla `5`) card `3` se mila aur phir card `5` se bhi.
2. **Card ne khud se joda banaya.** Har card `4` ne box `4` me dekha aur 2 cards paaye, jinme ek **wo khud** tha.

Hum ise theek kar sakte hain: har us card ke liye `1` ghatao jisme `x + x = T`, phir `2` se bhaag do. Isse `(8 - 2) / 2 = 3` milta hai. Ye chalta hai, par do me se ek sudhaar bhoolna aasan hai, aur learners bhoolte hain: ghatate hain par aadha karna bhool jaate hain, ya aadha karte hain par ghatana bhool jaate hain. **Seekh: agar pehle gino aur baad me dekho, to har card khud ko dekh sakta hai aur har joda dono taraf se.**

**Behtar: jodne se pehle dekho.** Cards ko baayen se daayen chalo, aur count array me sirf wo cards rakho jo hum **paar kar chuke** hain. Har card `x` ke liye:

1. Dekho: `need = T - x`. Agar `0 <= need <= top`, to `cnt[need]` jawab me jodo. Ye wo pichhle cards hain jo `x` ke saath joda banate hain.
2. Jodo: `cnt[x] += 1`, taaki baad ke cards is card ke saath joda bana sakein.

In do lines ka kram hi poori chaal hai. Jab hum dekhte hain, maujooda card **abhi** kisi box me nahi hai, to wo khud ko nahi dhoondh sakta. Aur har joda tabhi ginta hai jab hum uske **daayen** card par khade hain, to wo ek baar ginta hai.

Chalo `3 5 4 4 5 1`, `T = 8` par index 0 se haath se chalate hain. Yahan `top = 5`, to boxes `0` se `5` tak hain, sab `0`, aur `pairs = 0`.

- `i = 0`, card `3`: `need = 5`, `cnt[5] = 0`. `pairs = 0`. Phir `cnt[3] = 1`.
- `i = 1`, card `5`: `need = 3`, `cnt[3] = 1`. `pairs = 1`. Phir `cnt[5] = 1`.
- `i = 2`, card `4`: `need = 4`, `cnt[4] = 0`. `pairs = 1`. Phir `cnt[4] = 1`. **Card ne khud ko nahi dhoondha, kyunki wo abhi box me nahi tha.**
- `i = 3`, card `4`: `need = 4`, `cnt[4] = 1`, ye pehla `4` hai. `pairs = 2`. Phir `cnt[4] = 2`.
- `i = 4`, card `5`: `need = 3`, `cnt[3] = 1`. `pairs = 3`. Phir `cnt[5] = 2`.
- `i = 5`, card `1`: `need = 7`, `top = 5` se bada, to padhne ko koi box nahi. `pairs = 3`. Phir `cnt[1] = 1`.

Jawab `3` hai. Har joda theek ek baar, apne daayen card se, mila: (`3`, `5`) `i = 1` par, (`4`, `4`) `i = 3` par, (`3`, `5`) `i = 4` par.

Ye hamesha theek sahi kyun hai, sirf hamare example par nahi? Positions `i < j` par koi bhi lucky joda lo. Jab walk `j` par khada hai, `i` wala card pehle se apne box me hai, kyunki `i` pehle aaya, aur us par `T - a[j]` hai. To joda step `j` par `1` jodta hai. Step `i` par `j` wala card abhi kisi box me nahi hai, to joda wahan kuch nahi jodta. Aur kisi aur step par ye joda shaamil hi nahi hai. To har joda theek `1` jodta hai, aur koi aur cheez kuch nahi jodti. Yahi poora saboot hai.

Chalo saare-`4` wala example bhi jaanchte hain, `T = 8`. Cards `0`, `1`, `2` aur `3` pichhle `4` paate hain, to jawab `0 + 1 + 2 + 3 = 6` hai. Ye `4 * 3 / 2 = 6` se milta hai.

**Ek aur galat raasta: jawab ka type.** Agar `pairs` ek `int` hai, to upar ka sab kuch chhote tests par phir bhi chalta hai. Phir `500000` ke `10^5` cards aur `T = 1000000` wala test aata hai. Sahi jawab `4999950000` hai, `2^31 - 1` se zyada. Java me `int` chupchaap ghoom jaata hai aur ajeeb number print karta hai. C++ me `int` overflow undefined behaviour hai, jo aur bhi bura hai. **Seekh: type likhne se pehle sabse bade jawab ka andaaza lagao. `n = 10^5` ke saath `n * n / 2` ko 64 bits chahiye.**

Chalo jo mila uska recap karte hain:

1. **Ab tak** dekhe cards ka count array, `top + 1` size ka.
2. Har card ke liye **pehle dekho** (`cnt[T - x]`, agar wo asli box ho), **phir jodo** (`cnt[x]++`).
3. Jawab ek 64-bit integer hai.

Pseudocode me:

```text
top = largest card
cnt = top + 1 boxes of 0
pairs = 0                      (64-bit)
for x in a, from left to right:
    need = T - x
    if 0 <= need <= top: pairs += cnt[need]
    cnt[x] += 1
```

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya count array ka size sabse bada card **+ 1** hai? Haan, `top + 1`.
- Kya `cnt[need]` padhne se pehle `need >= 0` aur `need <= top` jaanchte hain? Haan, dono taraf.
- Kya dekhna jodne se **pehle** aata hai? Haan, taaki koi card khud ko na dhoondhe.
- Kya `pairs` 64-bit hai? Haan, C++ me `long long`, Java me `long`. Python me har integer kaafi bada hai, aur JavaScript me normal number `5 * 10^9` ko theek-theek rakhta hai.
- Kya har `cnt[need]` ek `int` hai? Haan, ye zyada se zyada `10^5` hai. Sirf jod ko 64 bits chahiye.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhein. Har card ke liye pehle box `T - x` me dekhna, phir card apne box me jaata hai.

[[visual:pairs-walk-dry-run]]

### Time complexity kya hai?

`top` dhoondhna aur walk `O(n)` lete hain, har card par `O(1)` kaam. Count array banana `O(top)` leta hai. To Time complexity `O(n + top)` hai.

### Space complexity kya hai?

Count array ke liye `O(top)` extra, `top = 1000000` par lagbhag 4 MB `int`.

### Dilchasp observations

- "Dekho, phir jodo" har jode ko uske daayen card se ginta hai. Ye `n * n` jodon ko `n` look-ups me badal deta hai.
- Wahi loop lines ulat kar (jodo, phir dekho) har card ko khud ke saath ginta hai jab `x + x = T`. Ek ulti line ek asli bug hai.
- Count array **beete hue** cards rakhta hai, poora input nahi. Count array ko use karne se pehle bharna zaroori nahi.
- Walk kabhi bhavishya me nahi dekhta. Isiliye wahi idea tab bhi chalta hai jab cards ek-ek karke aate hain, jaise live counter par: har naye card ke baad hume ab tak ka jawab pata hota hai.
- Jawab `n * (n - 1) / 2` tab dikhta hai jab saare cards `T / 2` ke barabar hon: koi bhi do cards joda banate hain.

### Aam galtiyan

- Pehle saare cards se count array bharna, to har joda do baar ginta hai.
- `x + x = T` par card ko khud se joda banane dena.
- Jawab ko `int` me rakhna.
- `cnt[T - x]` padhna jab `T - x` negative ho ya `top` se bada. Java me ye exception deta hai; C++ me kachra padhta hai.
- Count array sirf `T + 1` boxes ka, ya sirf `1000000` boxes ka banana: hamesha use sabse bade padhe ja sakne wale card se size do.

### Hamare tests kaunse edge cases jaanchte hain

Ek card; `T = 0` ke saath do cards `0`; sabse bade cards aur `T = 2000000`; koi joda hi nahi; har card `T / 2` ke barabar; aise partners jo negative hain ya aakhri box ke paar; `10^5` cards jo lagbhag `5 * 10^9` jode banate hain (`int` jaal ke liye); aur lambe random inputs.

### Related problems

- `first-repeated-roll`: wahi "beete hue ko dekho, phir jodo" walk, jo pehle se dekhe card par rukta hai.
- `kth-smallest-by-counting`: ek baar bhara count array, phir walk.
- `values-seen-k-times`: ek baar bhara count array, phir box-box test.

### Interview follow-ups

- "Numbers `10^9` tak jaate hain." Har number ka ek box namumkin hai; wahi walk hash map ke saath chalta hai (stage S3).
- "Ginti nahi, ek joda print karo." Usi walk me har value wale ek pichhle card ki position bhi yaad rakho; jab `cnt[T - x] > 0` ho, tumhe joda mil gaya.
- "Wo jode gino jinme `a[i] - a[j] = D`." `x` ka partner `x - D` ya `x + D` hai; wahi dekho-phir-jodo walk chalta hai.

**Reflection naye idea ko purane se jodta hai: beete hue cards ka count array "kya koi partner hai?" ko ek box bana deta hai, aur kram "dekho, phir jodo" har jode ko ek baar ginta hai.**
