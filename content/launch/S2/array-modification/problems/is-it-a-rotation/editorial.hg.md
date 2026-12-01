## Samasya

**Hume same lambai `n` ke do arrays `a` aur `b` milte hain. Tay karna hai ki kya `b` = `a` ko kisi `k` se left rotate kiya hua hai, aur agar haan, to sabse chhota aisa `k` print karna hai. Iske liye ek function `matchesAt(a, b, k)` jo ek `k` jaanche, aur ek function `findRotation(a, b)` jo sab aazmaaye.**

```text
Input              Output
2                  YES 2
6                  NO
4 7 4 9 2 7
4 9 2 7 4 7
4
1 2 3 4
1 3 2 4
```

Ride 1 me `4 7 4 9 2 7` ko `2` se left ghumaane par `4 9 2 7 4 7` milta hai, aur koi chhota `k` nahi chalta. Ride 2 me `2` aur `3` ne jagah badli hai, aur wheel ka koi ghumaav aisa nahi kar sakta.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya values repeat ho sakti hain?" chhota sawaal lagta hai, par yahan wahi tay karta hai ki kai jawab ho sakte hain ya nahi, aur samasya unme se ek maangti hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **rides** milti hain, aur har ride ka apna `n`, `a` aur `b` hai.
- "`b` = `a` ko `k` se left rotate kiya hua" ka matlab hai **har `i` ke liye `b[i] = a[(i + k) % n]`**. `b` ka box `i` wo value rakhta hai jo `a` me `k` jagah aage thi, aakhir par ghoom kar.
- `k` `0` se `n - 1` tak jaata hai. `n` se rotate karne par wapas `a` milta hai, jo `k = 0` jaisa hai, isliye bade `k` kuch naya nahi dete.
- Hum **sabse chhote `k` ke saath `YES k`** print karte hain, ya **`NO`**. Ye zaroori hai: "koi" `k` kaafi nahi, sabse chhota chahiye.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool matchesAt(const vector<int>& a, const vector<int>& b, int k) {
    // true if b[i] == a[(i + k) % n] for every i
}

int findRotation(const vector<int>& a, const vector<int>& b) {
    // try k = 0, 1, ..., n - 1; return the first k that matches, else -1
}
```

Loops abhi nahi pata. Par bantwaara saaf hai: ek function **ek** `k` ke baare me chhota haan/na sawaal ka jawab deta hai, aur doosra wahi sawaal baar-baar poochhta hai. Dono arrays ko sirf padhte hain, isliye unhe `const&` se lete hain.

### Arrays ke baare me sawaal

- Kya `a` aur `b` hamesha ek hi lambai ke hain? **Haan**, dono me `n` values hain.
- Kya `n` `1` ho sakta hai? **Haan**. Tab sirf `k = 0` hai, aur jawab `YES 0` hai agar ek sticker same hai, warna `NO`.
- Kitne lambe ho sakte hain? **2000 tak.** Aur saari rides par `n^2` ka jod zyada se zyada `4·10^6` hai.
- Kya values repeat ho sakti hain? **Haan**. Tab `b` kai `k` se rotation ho sakta hai, aur humein sabse chhota chahiye.
- Value kitni badi hai? **1 se 10^6 tak.** Hum values sirf milaate hain, isliye `int` kaafi hai.

> **Note:** "`n^2` ka jod zyada se zyada `4·10^6` hai" problem setter ka ek mazboot ishaara hai. Ye kehta hai: har ride me lagbhag `n^2` kadam wala algorithm umeed ke mutaabik hai aur kaafi tez hai. Constraints aksar bata dete hain ki kaunsi complexity allowed hai.

### Output ke baare me sawaal

- Har ride ki ek line: `YES k` (space ke saath) ya `NO`.
- Kya jawab hamesha hota hai? **Nahi**. `NO` ek normal jawab hai.
- Agar `a` aur `b` barabar hain, to jawab `YES 0` hai, kyunki `k = 0` sabse chhota mumkin hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
a = 4 7 4 9 2 7,  b = 4 9 2 7 4 7   ->  YES 2
```

**Kyun ye example?** Isme jawab hai, jawab `0` ya `1` nahi hai, aur value `4` do baar aati hai, isliye `b[0] = 4` `k = 0` aur `k = 2` dono me fit hota hai. Ye pehle sample ki pehli ride hai, aur haath se chalane ke liye hum isi ko lenge.

```text
a = 1 2 3 4,  b = 1 3 2 4   ->  NO
```

**Kyun ye example?** Koi jawab nahi hai. `b` me wahi values hain jo `a` me, aur wo usi value se shuru bhi hota hai, par do values ne jagah badli hai. Jo jaanch sirf kuch boxes dekhti hai, wo galti se `YES` keh sakti hai.

```text
a = 5 8 5 8,  b = 8 5 8 5   ->  YES 1
```

**Kyun ye example?** Do alag `k` chalte hain: `1` aur `3`. Jo loop aakhri match yaad rakhta hai, wo `3` print karta hai. Humein pehla chahiye.

```text
a = 6 6 6,  b = 6 6 6   ->  YES 0
```

**Kyun ye example?** Har `k` chalta hai. Sabse chhota `0` hai. Ye wahi case bhi hai jisme `a` aur `b` barabar hain.

Kuch observations:

- Agar `k` tay kar lein, to use jaanchna aasan hai: `i = 0, 1, ..., n - 1` ke liye `b[i]` ko `a[(i + k) % n]` se milao.
- Jaise hi ek box alag nikle, ye `k` galat hai, aur hum ise jaanchna rok sakte hain.
- Sirf `n` mumkin `k` hain. To "har `k` aazmao" ek seemit plan hai.
- Agar hum `k` ko `0, 1, 2, ...` ke kram me aazmaayein aur pehle chalne wale par ruk jaayein, to wo `k` apne aap sabse chhota hai.

### Brute force

Sabse seedha idea: har ghumaya hua array banao aur use poore `b` se milao.

```python
for k in range(n):
    if a[k:] + a[:k] == b:
        answer = k
        break
```

`a[k:] + a[:k]` lesson wala "`k` se left rotate karke naye array me" hai. Ye sahi hai, aur `break` ki wajah se sabse chhota `k` deta hai. Par har koshish `n` values ka poora naya array banati hai, tab bhi jab `b[0]` pehle hi dikha deta hai ki ye `k` galat hai. Time `O(n^2)` hai, neeche wale plan jitna hi, par har `k` par `n` copies aur `O(n)` extra memory ke saath.

### Optimal

Humein ghumaya hua array chahiye hi nahi. Lesson ne ek formula diya tha: `k` se left rotate karne par result ka box `i` `a[(i + k) % n]` rakhta hai. To hum **in place** milaa sakte hain, box-dar-box, aur pehle fark par ruk sakte hain.

```python
def matches_at(a, b, k):
    n = len(a)
    for i in range(n):
        if b[i] != a[(i + k) % n]:
            return False
    return True
```

Phir hum har `k` kram se aazmaate hain:

```python
def find_rotation(a, b):
    n = len(a)
    for k in range(n):
        if matches_at(a, b, k):
            return k
    return -1
```

Loop ke andar ka `return k` hi jawab ko **sabse chhota** banata hai: ek `k` chal jaane ke baad loop bade `k` ko dekhta bhi nahi.

Chalo ride 1 par haath se chalate hain: `a = 4 7 4 9 2 7`, `b = 4 9 2 7 4 7`, `n = 6`. Hum index `0` se shuru karte hain:

- `k = 0`: `i = 0`: `b[0] = 4`, `a[0] = 4`, barabar. `i = 1`: `b[1] = 9`, `a[1] = 7`. Alag, isliye `k = 0` fail.
- `k = 1`: `i = 0`: `b[0] = 4`, `a[(0 + 1) % 6] = a[1] = 7`. Turant alag, isliye `k = 1` fail.
- `k = 2`: `i = 0`: `a[2] = 4`, barabar. `i = 1`: `a[3] = 9`, barabar. `i = 2`: `a[4] = 2`, barabar. `i = 3`: `a[5] = 7`, barabar. `i = 4`: `a[(4 + 2) % 6] = a[0] = 4`, barabar, aur yahan `% n` ghoom kar shuru par aata hai. `i = 5`: `a[1] = 7`, barabar. Saare `6` boxes match.

`findRotation` `2` lautata hai, aur hum `YES 2` print karte hain.

Ab ride 2: `a = 1 2 3 4`, `b = 1 3 2 4`, `n = 4`:

- `k = 0`: `b[0] = a[0] = 1`, par `b[1] = 3` aur `a[1] = 2`. Fail.
- `k = 1`: `b[0] = 1`, `a[1] = 2`. Fail.
- `k = 2`: `b[0] = 1`, `a[2] = 3`. Fail.
- `k = 3`: `b[0] = 1`, `a[3] = 4`. Fail.

Koi `k` nahi chalta, `findRotation` `-1` lautata hai, aur hum `NO` print karte hain.

> **Note:** Dekho zyaadatar fail koshishein kitni sasti hain. Ride 2 me `k = 1, 2, 3` ke liye humne sirf ek box dekha. Sabse bura case tab hai jab kai `k` lambe hisse tak match karein aur der se fail hon, jaise `a = 1 1 1 ... 1 2`. Wo case bhi zyada se zyada `n^2` tulna hai, jo constraints allow karte hain.

**Galat raaste jo dekhne chahiye.** Ye wo teen galtiyan hain jinhe pakadne ke liye ye samasya bani hai.

1. **Sirf `k = 0` aur `k = 1` aazmaana.** "Wheel thoda sa ghooma" sochkar sirf chhote ghumaav jaanchna aasan hai. Ride 1 ko `k = 2` chahiye, isliye ye `NO` kehta hai. `0` se `n - 1` tak **har** `k` aazmaana hai.
2. **Sabse bada `k` lautana.** `for k ...: if matchesAt(...): answer = k` jaisa loop match ke baad bhi chalta rehta hai aur chalne wale **aakhri** `k` par khatam hota hai. `5 8 5 8` aur `8 5 8 5` par ye `YES 1` ki jagah `YES 3` print karta hai, aur `6 6 6` par `YES 0` ki jagah `YES 2`. Pehle match par ruko, ya chhote se bade ki taraf loop chalao aur break karo.
3. **Sirf pehla box milaana.** "`a[k] == b[0]` wala `k` dhoondho" ek chatur shortcut lagta hai. Ride 1 par ye `a[0] = 4 = b[0]` dhoondh kar `YES 0` print karta hai, par `k = 0` box `1` par fail hota hai. Ride 2 par ye aise `b` ke liye `YES 0` print karta hai jo rotation hai hi nahi. Fit hone wala pehla box sirf ek **ummeedwaar** hai; baaki `n - 1` boxes bhi jaanchne hain.

**Seekh: jab samasya "sabse chhota `k` jiske liye ..." maange, to `k` ko badhte kram me aazmao, har `k` ke liye poori shart jaancho, aur jo pehla paas ho uspar ruk jao.**

Chalo jo mila uska recap karte hain:

1. `k` se rotation formula `b[i] = a[(i + k) % n]` hai, isliye ek `k` ek loop se jaancha jaata hai, bina naye array ke.
2. `k` ki `n` values hain; unhe `0, 1, 2, ...` ke kram me aazmaane se sabse chhota jawab muft me milta hai.
3. Pehle alag box par rukne se zyaadatar fail koshishein chhoti ho jaati hain.

Final code likhne se pehle, plan par bharosa karne ka ek aur tareeka: ise brute force ke khilaaf test karo. `1` se `3` tak ki values wala ek chhota random `a` banao, taaki repeats aam hon, ek random `k` chuno, `b = a[k:] + a[:k]` banao, aur kabhi-kabhi `b` ki ek value badal do. Brute force aur `findRotation` dono chalao, aur jawab milao. Chhoti values zaroori hain: `10^6` tak ki values ke saath do random arrays me pattern lagbhag kabhi repeat nahi hota, aur kai sahi `k` wale mushkil cases kabhi saamne nahi aate. Aisi kuch sau runs ek second se kam leti hain aur index formula ki zyaadatar choti galtiyan pakad leti hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `matchesAt` `(i + k) % n` use karta hai, taaki index ghoom jaaye aur kabhi `n` tak na pahunche? Haan.
- Kya `matchesAt` ek box alag hote hi `false` lautata hai, aur `true` sirf loop ke baad? Haan.
- Kya `findRotation` `0` se `n - 1` tak **har** `k` aazmaata hai? Haan.
- Kya wo pehle match par `return k` karta hai, taaki jawab sabse chhota ho? Haan.
- Kya wo `-1` sirf tab lautata hai jab saare `k` fail ho jaayein? Haan, loop ke baad.
- Kya `main` space ke saath `YES k`, ya `NO` print karta hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har aazmaaya gaya `k`, wo box jahan wo fail hota hai, aur wo `k` jo match karta hai.

[[visual:rotation-check-dry-run]]

### Time complexity kya hai?

`matchesAt` zyada se zyada `n` tulna karta hai, aur `findRotation` use zyada se zyada `n` baar bulata hai, isliye sabse bure case me ek ride `O(n^2)` hai. Saari rides par kaam zyada se zyada `n^2` ka jod hai, yaani zyada se zyada `4·10^6` tulna: har bhasha me tez. Zyaadatar inputs par ye kahin tez hai, kyunki galat `k` aksar pehle kuch boxes par hi fail ho jaata hai.

### Space complexity kya hai?

`O(1)` extra: indexes `k` aur `i`. Hum kabhi ghumayi hui copy nahi banate. Arrays khud `O(n)` lete hain.

### Dilchasp observations

- Formula `(i + k) % n` humein array ko bina kuch hilaaye ek ghere ki tarah dekhne deta hai. Ghere me padhna aksar ghumaane se sasta hota hai.
- Ummeedwaaron ko badhte kram me aazmaana aur pehli safalta par rukna ek aisa pattern hai jo bina extra kaam ke "sabse chhota" jawab deta hai. Ye tumhe bahut problems me phir milega.
- Agar `b`, `a` ka rotation hai, to dono me wahi values utni hi baar hain. To agar, maan lo, `a` me teen `4` hain aur `b` me do, to bina koi `k` aazmaaye jawab `NO` hai. `YES` ke liye akela ye check kaafi nahi, jaisa ride 2 dikhati hai.
- Jab kai `k` chalte hain, to wo barabar doori par hote hain: `5 8 5 8` me pattern `5 8` har `2` boxes par repeat hota hai, isliye `k = 1` aur `k = 3` dono chalte hain. Sabse chhota jawab hamesha repeat hone wale block ki lambai se chhota hota hai.

### Aam galtiyan

- Sirf kuch `k` aazmaana (sirf `0` aur `1`, ya sirf `n / 2` tak).
- Pehle par rukne ki jagah aakhri match hone wala `k` yaad rakhna.
- Sirf `b[0]` ko `a[k]` se milaana.
- `% n` ke bina `a[i + k]` likhna, jo bade `i + k` par `a` ke aakhir ke aage padhta hai.
- `k` ke bina `YES` print karna, ya `YES` ki jagah `Yes`: checker text ko bilkul waisa hi milata hai.
- Left ki jagah right rotate karna: `a[(i - k + n) % n]` alag sawaal ka jawab deta hai aur `k` ki jagah `n - k` deta hai.

### Edge cases jo hamare tests jaanchte hain

Same aur alag sticker wala ek cabin, do cabins, `k = 0`, sabse bada `k = n - 1`, ulta `b` jo rotation nahi hai, barabar stickers ke beech ek alag sticker, repeat hone wale patterns jinme kai `k` chalte hain, aisa `b` jo `a` jaisa shuru hota hai par baad me badalta hai, saare stickers barabar, sabse bada sticker `1000000`, `n = 2000` wali ek ride jisme har `k` lambe hisse tak match karta hai, aur ek cabin wali `10000` rides.

### Interview follow-ups

- "Kya tum ise `O(n^2)` se tez kar sakte ho?" Haan: `b`, `a` ka rotation theek tab hai jab `b` do baar likhe `a` (`a + a`) ke andar dikhe. KMP jaise tez pattern-search algorithm se ye `O(n)` leta hai. Ye aage ka topic hai, par ye jaanna achha hai ki aisa hota hai.
- "Right rotation ka kya?" `k` se right rotate karna `(n - k) % n` se left rotate karna hai, isliye jawab badalta hai, par jaanch wahi hai.
- "Har chalne wala `k` lautao." Pehle match par mat ruko; sab ikattha karo. Ye ab bhi `O(n^2)` hai.

Hamare bank ke related problems: `rotate-left-by-k` aur `rotate-right-by-k` rotation banate hain, `rotate-huge-k` `% n` se bahut bade `k` ko sambhaalta hai, aur ye samasya ulti disha me jaati hai: result diya hai, `k` dhoondho.

**Reflection naye idea ko purane se jodta hai: rotation formula `a[(i + k) % n]`, jisne lesson me ghumaya hua array banaya tha, wahi humein box-dar-box rotation jaanchne deta hai, bina kuch banaye.**
