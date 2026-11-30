## Samasya

**Teen buses ek depot se har `a`, `b` aur `c` minute me nikalti hain (har ek 1 se 10^6 tak), aur teeno minute 0 par saath nikalti hain. Har depot ke liye 0 ke baad wo pehla minute print karo jab teeno phir saath nikalein: `lcmOf(lcmOf(a, b), c)`, 64 bits me, ek `solve()` function ke andar.**

```text
Input          Output
3              60
4 6 10         7
7 7 7          45
5 3 9
```

`4 6 10` ke liye teeno routes ke nikalne ke time pehli baar 60 par milte hain. 7 ke teen barabar gaps har 7 minute me milte hain. `5 3 9` ke liye 5 aur 3, 15 par milte hain, aur 15 aur 9, 45 par milte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code sochne se pehle batao ki jawab kis tarah ka number hai: "ek time jo `a`, `b` aur `c` teeno ka multiple ho, unme sabse chhota". Jaise hi tum "sabse chhota common multiple" kehte ho, tool ka naam mil jaata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **depots** milte hain, har ek me teen gaps `a b c`.
- Pehle route ki bus `a` ke **har multiple** par nikalti hai. `b` aur `c` ke saath bhi yahi.
- Hume **0 se upar sabse chhota time** chahiye jo teeno ka multiple ho. Wahi `a`, `b` aur `c` ka **lcm** hai.
- Samasya **teen functions** maangti hai: `gcdOf`, `lcmOf`, aur ek test case ke liye `solve()`.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long gcdOf(long long a, long long b) {
    // Euclid's rule
}

long long lcmOf(long long a, long long b) {
    // a / gcdOf(a, b) * b
}

void solve() {
    // read a b c, print lcmOf(lcmOf(a, b), c)
}
```

`main` sirf `t` padhta hai aur `solve()` ko `t` baar bulata hai. Har function ka ek kaam hai.

### Gaps ke baare me sawaal

- Kya gap 1 ho sakta hai? **Haan.** Har minute wali bus har doosre route se usi route ke gap par milti hai.
- Kya do ya teen gaps barabar ho sakte hain? **Haan**, jaise `7 7 7`. Tab jawab bas 7 hai.
- Gap kitna bada ho sakta hai? **10^6 tak.** Chhota hai, par agla sawaal dekho.

### Jawab ke baare me sawaal

- Jawab kitna bada ho sakta hai? **10^18 ke kareeb.** `1000000 999999 999997` ke teeno gaps koi factor share nahi karte, to jawab unka product hai, `999996000003000000`. Ye lagbhag 2.1·10^9 ki 32-bit limit se bahut aage hai, isliye C++ me `long long`, Java me `long` aur JavaScript me `BigInt` lete hain.
- Kya jawab hamesha hota hai? **Haan**: `a · b · c` hamesha ek common multiple hai, to lcm zyada se zyada utna hai.

> **Note:** "Jawab kitna bada ho sakta hai?" sawaal "input kitna bada hai?" se alag hai. Yahan input chhota hai aur jawab bahut bada.

## Hal tak pahuncho

Chalo kuch examples dekhte hain.

```text
4 6 10  ->  60
```

**Kyun ye example?** Har pair ek factor 2 share karta hai, par alag-alag tarah se. Ye wo example hai jo sabse aam galat formula tod deta hai, jaise hum dekhenge.

```text
7 7 7   ->  7
```

**Kyun ye example?** Saare gaps barabar hain. Jawab khud gap hai, aur achhe tareeke ko iske liye alag case nahi chahiye.

```text
5 3 9   ->  45
```

**Kyun ye example?** 3, 9 ko baantta hai, to teesri bus sirf 3 ka ek factor jodti hai. Ye dikhata hai ki jawab hamesha product (`5 · 3 · 9 = 135`) nahi hota.

Haath se hum `4 6 10` chalayenge. Ye itna chhota hai ki nikalne ke times ki list se check ho sake, aur isme jaal bhi hai.

Kuch observations:

- Jis time pehle do routes milte hain, wo `lcm(a, b)` ka multiple hai. To **teeno theek `lcm(lcm(a, b), c)` ke multiples par milte hain**.
- Kram se fark nahi padta: `lcm(lcm(a, b), c) = lcm(a, lcm(b, c))`.
- Jawab kam se kam sabse bada gap hai, aur zyada se zyada `a · b · c`.

### Brute force

Sabse seedha idea: sabse bade gap wale route ke nikalne ke times par chalo, aur pehle us time par ruko jise baaki do gaps bhi baantte hon.

```python
step = max(a, b, c)
time = step
while time % a != 0 or time % b != 0 or time % c != 0:
    time += step
```

Ye sahi hai, par kadam gino: `1000000 999999 999997` ke liye ye lagbhag 10^12 baar chalta hai. Bahut dheema. Doosra sahi idea school wala tareeka hai: har gap ko primes me todo aur har prime ko uski sabse badi power ke saath lo. 10^6 tak ke gaps ke liye ye tez hai, aur hamara checker yahi use karta hai, par likhne me lamba hai. Hamare paas pehle se behtar tool hai.

### Optimal

Pichhle chapter se: `lcm(a, b) = a / gcd(a, b) · b`. **Pehle divide, phir multiply**: `a / gcd` ek poora number hai, to product kabhi jawab se aage nahi badhta.

```python
def lcm_of(a, b):
    return a // gcd_of(a, b) * b
```

Teen numbers ke liye observation use karo: pehle do ka lcm, phir uska teesre ke saath lcm.

```python
def solve(tokens, out):
    a, b, c = int(next(tokens)), int(next(tokens)), int(next(tokens))
    ab = lcm_of(a, b)
    answer = lcm_of(ab, c)
    out.append(str(answer))
```

Chalo `4 6 10` ko haath se chalate hain, pehli call se shuru karke:

- `lcm_of(4, 6)`: `gcd_of(4, 6) = 2`, to `4 // 2 * 6 = 12`. Check: route 1 4, 8, **12** par nikalta hai; route 2 6, **12** par. Haan, `ab = 12`.
- `lcm_of(12, 10)`: `gcd_of(12, 10) = 2`, to `12 // 2 * 10 = 60`. To `answer = 60`.
- Hum 60 print karte hain.

Ek galat raasta jo dekhna chahiye: do numbers ke liye `lcm = a · b / gcd` hai, to teen ke liye `a · b · c / gcd(a, b, c)` likhne ka mann karta hai. `4 6 10` ke liye teeno ka gcd 2 hai, aur `240 / 2 = 120`. **Lekin buses 60 par milti hain, 120 par nahi!** Har pair ek factor 2 share karta hai, aur 2 se ek baar bhaag dene par unme se sirf ek hatta hai. **Seekh: do numbers ka formula ek letter jodne se teen par nahi khinchta. Teen numbers ka jawab do numbers wale tool se banao.**

> **Note:** Doosra jaal type ka hai. Formula bilkul sahi hokar bhi kachra print kar sakta hai agar `lcmOf` `int` use kare: akela `lcmOf(a, b)` hi 10^12 ho sakta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `gcdOf` aur `lcmOf` ke parameters aur return type 64-bit hain? Haan, sirf `main` ka variable nahi.
- Kya `lcmOf` me multiply se pehle divide karte hain? Haan.
- Kya `solve()` theek teen numbers padhta hai aur theek ek line print karta hai? Haan.
- Kya `main` `solve()` ko theek `t` baar bulata hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam do lcm jodne ka sahi tareeka dhoondhne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: pehle do gaps ka lcm, phir teesre ke saath, phir print.

[[visual:three-buses-dry-run]]

### Time complexity kya hai?

Har `lcmOf` ek baar Euclid bulata hai, jo zyada se zyada `O(log 10^12)` rounds leta hai (doosri call ka pehla argument 10^12 ho sakta hai). To har depot `O(log 10^12)` hai aur kul Time complexity `O(t · log 10^12)` hai.

### Space complexity kya hai?

Logic ke liye `O(1)` extra, aur output ka text.

### Dilchasp observations

- `lcm` do numbers ke liye bana hai, aur humne use do baar bulakar teen ka jawab paaya. Yahi trick `n` numbers deti hai.
- Pehle divide karne se beech ki har value final jawab se zyada nahi hoti, to yahan 64 bits hamesha kaafi hain.
- `solve()` `main` ko chhota kar deta hai: `t` padho, `solve()` ko `t` baar bulao.

### Aam galtiyan

- `a · b · c / gcd(a, b, c)` use karna, jo galat hai jab bhi pairs alag tarah se factors share karte hain.
- `lcmOf` ko `int` se likhna, ya divide se pehle multiply karna.
- Minute-dar-minute chalna, jisme 10^12 tak kadam lagte hain.
- `main` me `a`, `b`, `c` ko 64-bit padhna par `lcmOf` me `int` parameters likhna.

### Edge cases jo hamare tests jaanchte hain

Saare gaps 1, saare gaps barabar, do gaps barabar, ek gap jo baakiyon ko baantta hai, pairs jo alag factors share karte hain, 10^6 ke paas bina common factor wale teen gaps (jawab 10^18 ke kareeb), aur ek input me 20,000 depots.

### Interview follow-ups

- "Agar `n` routes hon to?" `answer = 1` se shuru karo aur har route ke liye `answer = lcmOf(answer, gap)` karo.
- "Agar jawab 10^18 se aage ja sake to?" Tab 64 bits bhi kaafi nahi; multiply se pehle ek division se check karo, ya big integers use karo.

**Reflection naye idea ko purane se jodta hai: teen numbers ka lcm bas do numbers wala tool do baar use karna hai, aur bharose ka chhota tool naye formula se zyada surakshit hai.**
