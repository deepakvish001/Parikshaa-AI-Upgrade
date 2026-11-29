## Samasya

**Har hill station `n` ghante ke taapmaan deta hai, aur wo negative bhi ho sakte hain. Har station ka swing print karo: sabse oonchi reading minus sabse neechi reading. Loop me `maxOfTwo` aur `minOfTwo` lagao, aur ek station ke liye function `solve()`.**

```text
Input              Output
2                  6
4                  0
-3 -7 -1 -5
1
12
```

Station 1: sabse oonchi `-1`, sabse neechi `-7`, to swing `-1 - (-7) = 6`. Station 2 me ek hi reading hai, to swing `0`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya saari values negative ho sakti hain?" aur "Kya sirf ek value ho sakti hai?" yahi do sawaal tay karte hain ki chalta hua maximum kaise shuru ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **stations** milte hain. Har station me ek line par `n`, phir ek line par `n` readings.
- Har station ke liye hum **ek number print karte hain: sabse ooncha minus sabse neecha**.
- Readings hum **ek-ek karke** padhte hain. Hume kabhi saari ek saath nahi chahiye, isliye koi list nahi chahiye.
- Samasya **teen functions** maangti hai: `maxOfTwo`, `minOfTwo` aur `solve`. Do chhote wale auzaar hain; `solve` unhe loop me use karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int maxOfTwo(int x, int y) {
    // return the bigger of x and y
}

int minOfTwo(int x, int y) {
    // return the smaller of x and y
}

void solve() {
    // read n, then n readings; keep hi and lo; print hi - lo
}
```

Har line abhi nahi pata. Par ye pata hai ki har function kya leta hai, kya lautata hai, aur `solve` har reading par dono chhote functions ko ek baar bulata hai.

### Readings ke baare me sawaal

- Kya reading negative ho sakti hai? **Haan**, -50 tak.
- Kya station ki saari readings negative ho sakti hain? **Haan**.
- Kya saari readings positive ho sakti hain? **Haan**, 50 tak.
- Kya `n` 1 ho sakta hai? **Haan**, aur tab swing 0 hai.
- Kya ek hi reading do baar aa sakti hai? **Haan**. Isse jawab nahi badalta.

> **Note:** Har ek-shabd wala jawab ek galat idea khatam karta hai. "Saari negative" khatam karta hai "hi ko 0 se shuru karo". "Saari positive" khatam karta hai "lo ko 0 se shuru karo". "`n` 1 ho sakta hai" khatam karta hai "reading hi print kar do".

### Output ke baare me sawaal

- Har station ke liye ek line, input ke kram me.
- Swing kabhi negative nahi hota, kyunki sabse ooncha kabhi sabse neeche se neeche nahi hota. Sabse bada swing `50 - (-50) = 100` hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4 9 2 9 6   ->  7
```

**Kyun ye example?** Ye ek seedha random din hai. Sabse oonchi, 9, do baar aati hai, aur sabse neechi, 2, beech me hai. Jawab `9 - 2 = 7` hai.

```text
-3 -7 -1 -5 ->  6
```

**Kyun ye example?** Har reading negative hai. Agar hamara sabse ooncha 0 se shuru ho, to wo kabhi nahi badlega, aur 6 ki jagah `0 - (-7) = 7` aayega.

```text
12          ->  0
```

**Kyun ye example?** Isme sirf ek reading hai. Sabse oonchi aur sabse neechi dono 12 hain, to swing 0 hai, 12 nahi.

Haath se chalane ke liye hum doosra aur teesra example lenge, kyunki dono jaal inhi me hain.

Kuch observations:

- Hume **har** reading dekhni hai, kyunki sabse oonchi ya neechi kahin bhi ho sakti hai.
- Kai numbers me sabse bada do-do karke nikal sakta hai: ab tak ka best rakho aur use agle number se milao.
- Pehli reading ek **asli** reading hai, isliye `hi` aur `lo` dono ke liye hamesha surakshit shuruaat hai.

### Brute force

Sabse seedha idea: saari readings rakho, har jodi aazmao, aur sabse bada antar rakho.

```python
best = 0
for i in range(n):
    for j in range(n):
        best = max(best, temps[i] - temps[j])
```

Ye sahi hai, kyunki sabse bada antar theek sabse ooncha minus sabse neecha hai. Par isme saari readings ki list chahiye, jo humne abhi nahi seekhi, aur ye `n × n` ghatav karta hai. `n = 1000` par har station me das lakh kadam, jabki ek pass kaafi hai.

### Optimal

**Key insight: hume saari readings ek saath nahi chahiye. Sirf ab tak ki sabse oonchi aur ab tak ki sabse neechi chahiye.**

Har nayi reading `x` sirf in do values ko badal sakti hai, aur `maxOfTwo` aur `minOfTwo` batate hain kaise:

```python
def solve(tokens, out):
    n = int(next(tokens))
    first = int(next(tokens))
    hi = first
    lo = first
    for _ in range(n - 1):
        x = int(next(tokens))
        hi = max_of_two(hi, x)
        lo = min_of_two(lo, x)
    out.append(str(hi - lo))
```

Chalo `-3 -7 -1 -5` par haath se chalate hain, pehli reading se shuru karke:

- Pehli reading `-3`: `hi = -3`, `lo = -3`.
- Reading `-7`: `hi = maxOfTwo(-3, -7) = -3`, `lo = minOfTwo(-3, -7) = -7`.
- Reading `-1`: `hi = maxOfTwo(-3, -1) = -1`, `lo = minOfTwo(-7, -1) = -7`.
- Reading `-5`: `hi` `-1` hi rehta hai, `lo` `-7` hi rehta hai.
- Swing: `-1 - (-7) = 6`.

Aur `12` par: `hi = 12`, `lo = 12`, loop `n - 1 = 0` baar chalta hai, aur swing `12 - 12 = 0` hai. `n = 1` ke liye kisi alag `if` ki zaroorat nahi.

> **Note:** Minus sign se savdhaan. `lo = -7` ke saath `hi - lo` matlab `hi + 7`. Haath se jaanchte waqt bracket likho: `-1 - (-7)`.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar loop se pehle `hi = 0` aur `lo = 0` likhte hain, "kyunki total 0 se shuru hota hai". `-3 -7 -1 -5` aazmao: `hi` kabhi 0 se upar nahi jaata, to 0 hi rehta hai aur swing 7 aata hai. `12 3 8 20` aazmao: `lo` kabhi 0 se neeche nahi jaata, to swing 17 ki jagah 20 aata hai. **Seekh: chalta hua maximum ya minimum kisi asli value se shuru hona chahiye, 0 jaise andaaze se kabhi nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `hi` aur `lo` dono **pehli reading** se shuru hote hain? Haan.
- Kya loop theek `n - 1` aur readings padhta hai? Haan, isliye agla station sahi jagah se shuru hota hai.
- Kya `minOfTwo` sach me `<` use karta hai, `>` wale `maxOfTwo` ki copy nahi? Haan.
- Kya har station ke liye ek line print hoti hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har reading ke saath `hi` aur `lo` kaise badalte hain, aur kya print hota hai.

[[visual:temperature-swing-dry-run]]

### Time complexity kya hai?

Har reading par do function calls lagte hain, to ek station `O(n)` hai, aur kul time complexity `O(total readings)` hai, yahan zyada se zyada 2·10^5. Brute force har station ke liye `O(n^2)` hai.

### Space complexity kya hai?

`O(1)` extra: sirf `hi`, `lo`, `x` aur `n`. Hum readings kabhi store nahi karte.

### Dilchasp observations

- Pichhli samasya `top-of-three-scores` wala `maxOfTwo` yahan bina badle dobara use hua. Chhote auzaar kaam aate hain.
- "Ab tak ka sabse ooncha" wahi idea hai jo "teen me sabse bada", bas loop me har reading par ek baar bulaya gaya.
- Pehli value se shuru karne se do jaal ek saath hal ho gaye: saari negative aur saari positive.

### Aam galtiyan

- `hi` ko 0 se shuru karna. Jab har reading negative ho, fail hota hai.
- `lo` ko 0 se shuru karna. Jab har reading positive ho, fail hota hai.
- `n = 1` par reading print kar dena. Swing 0 hai.
- Pehli reading padhne ke baad loop me phir se `n` readings padhna, jisse ek value zyada padh li jaati hai.

### Edge cases jo hamare tests jaanchte hain

Saari negative, saari positive, ek hi reading, saari readings barabar, sabse oonchi shuru me aur end me, -50 se 50 tak poori range, aur 200 stations jinme 1,000 readings hain.

### Interview follow-ups

- "Kya sabse oonchi reading ka ghanta bhi print kar sakte ho?" `hi` ke saath uski jagah bhi rakho, aur tie par kya karna hai ye tay karo.
- "Kya pehle ghante se baad ke ghante tak sabse bada uchhaal nikaal sakte ho?" Ab tak ki sabse neechi rakho, aur har nayi reading ko usse milao.

**Reflection naye idea ko purane se jodta hai: chalta hua sabse ooncha aur sabse neecha bas baar-baar bulaye gaye `maxOfTwo` aur `minOfTwo` hain, ek asli value se shuru karke.**
