## Samasya

**Hume `n` match margins milte hain. Positive wale (jeet) ek list me aur negative wale (haar) doosri me daalo, dono input ke kram me. 0 draw hai aur kisi me nahi jaata. Har list apni line par print karo, ya `EMPTY`.**

```text
Input              Output
7                  3 5 1
3 -2 0 5 -8 0 1    -2 -8
```

Jeet `3`, `5` aur `1` hain. Haar `-2` aur `-8` hain. Dono draws bahar rehte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan asli sawaal us value ka hai jo dono me se kuch nahi: "0 kahan jaata hai?" Jawab hai **kahin nahi**, aur ek galat sign (`>` ki jagah `>=`) ise tod deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume margins ki **ek list** milti hai.
- Hum **do lists** banate hain: jeet (`> 0`) aur haar (`< 0`), dono **input ke kram** me.
- **0** **kisi bhi** list me nahi jaata.
- Khaali list shabd **`EMPTY`** print karti hai, khaali line nahi.
- Function **caller ki di hui lists** bharta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void splitBySign(const vector<long long>& v,
                 vector<long long>& pos, vector<long long>& neg) {
    // add each value to pos or neg
}

string lineOf(const vector<long long>& w) {
    // values with single spaces, or EMPTY
}
```

Function kuch nahi lautata. Uska jawab `pos` aur `neg` ke raaste wapas jaata hai, isiliye unpar `&` laga hai.

### Margins ke baare me sawaal

- Kya margin 0 ho sakta hai? **Haan**: draw.
- Kya saare margins 0 ho sakte hain? **Haan**, aur tab dono lines `EMPTY` hain.
- Kitne margins? **1 se 10^5 tak.**
- Kitne bade? **-10^9 se 10^9 tak**, isliye `long long` / `long`.

> **Note:** "Kya mujhe har list ka size pata hai?" **Nahi.** Hume `n` pata hai, yaani kul, par ye nahi ki wo kaise bantega. Theek isi waqt dynamic array sahi auzaar hai.

### Output ke baare me sawaal

- Line 1 jeet hai, line 2 haar, hamesha do lines.
- Khaali list `EMPTY` print karti hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
3 -2 0 5 -8 0 1   ->  3 5 1 / -2 -8
```

**Kyun ye example?** Isme jeet, haar aur do draws mile hue hain. Itna chhota hai ki haath se chala sakein.

```text
4 0 9   ->  4 9 / EMPTY
```

**Kyun ye example?** Koi haar nahi, to line 2 `EMPTY` honi chahiye. Draw ye bhi jaanchta hai ki 0 jeet me na ghus jaaye.

```text
0 0 0 0   ->  EMPTY / EMPTY
```

**Kyun ye example?** Har match draw hai. Dono lists khaali rehti hain, aur hamara code phir bhi do lines print kare.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Har margin theek **teen me se ek kism** ka hai: positive, negative ya zero.
- Dono lists ke size milkar `n` minus draws ki ginti hain, par pass se pehle unhe jaan nahi sakte.
- Ant me jodne se **dono** lists me ek saath input ka kram bana rehta hai.

### Brute force

Sabse aasan sahi idea: list par do baar chalo.

```python
wins = [x for x in v if x > 0]
losses = [x for x in v if x < 0]
```

Ye sahi hai aur padhne me aasan. Par ye har value do baar padhta hai, aur is chapter ke hunar ka abhyaas nahi karata: ek function jo caller ki lists bhare.

### Optimal

Ek pass kaafi hai. Har value se hum ek sawaal poochhte hain jiske **teen jawab** hain:

```cpp
for (int i = 0; i < (int)v.size(); i++) {
    long long x = v[i];
    if (x > 0) pos.push_back(x);
    else if (x < 0) neg.push_back(x);
    else continue;
}
```

Chalo `3 -2 0 5 -8 0 1` par haath se chalate hain, box 0 se shuru karke:

- `i = 0`: `x = 3 > 0`, to `pos = [3]`.
- `i = 1`: `x = -2 < 0`, to `neg = [-2]`.
- `i = 2`: `x = 0`, draw: chhodo.
- `i = 3`: `x = 5`, to `pos = [3, 5]`.
- `i = 4`: `x = -8`, to `neg = [-2, -8]`.
- `i = 5`: draw, chhodo. `i = 6`: `x = 1`, to `pos = [3, 5, 1]`.

Phir `lineOf(pos)` se `3 5 1` milta hai aur `lineOf(neg)` se `-2 -8`.

> **Note:** C++ me bina `&` ke `vector<long long> pos` function ko ek **copy** par chalata hai. Wo copy bharta hai, ant me copy phenk di jaati hai, aur caller ka `pos` khaali rehta hai. Java me `ArrayList` bhejne se method ko wahi list milti hai, isliye `pos.add(x)` caller tak pahunchta hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar likhte hain `if (x >= 0) pos.push_back(x); else neg.push_back(x);`. Ye chhota hai, par `4 0 9` par `4 0 9` print karta hai: draw jeet ban gaya. **Seekh: jab samasya me teen kism hon, to teen branches likho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya tests strict hain, `>` aur `<`? Haan, to 0 kahin nahi jaata.
- Kya C++ me `pos` aur `neg` par `&` hai? Haan.
- Kya `lineOf` **pehle** khaali list check karta hai? Haan, wo `EMPTY` lautata hai.
- Kya hamesha do output lines hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par function ko kadam-kadam chalte dekhte hain: har margin aur wo kis list me jaata hai.

[[visual:split-by-sign-dry-run]]

### Time complexity kya hai?

Har margin par `O(1)` kaam ke saath ek pass, to time complexity `O(n)` hai.

### Space complexity kya hai?

Dono lists milakar `O(n)` extra: har value zyada se zyada ek baar rakhi jaati hai.

### Dilchasp observations

- Function kuch nahi lautata, phir bhi do lists wapas deta hai. Reference se bhejna hi wo tareeka hai jisse ek function **ek se zyada** nateeje wapas de.
- Teen raaste wala `if` / `else if` / `else` margin ki teen kismon se theek mel khaata hai.
- `EMPTY` output ka niyam hai, isliye wo baantne se alag `lineOf` me rehta hai.

### Aam galtiyan

- Jeet ke liye `x >= 0`, jo draws ko galat list me daal deta hai.
- `&` bhool jaana, jisse function ke andar bhari lists `main` tak kabhi nahi pahunchti.
- `EMPTY` ki jagah khaali line print karna.
- Java method ke andar `pos = new ArrayList<>()` banana: caller ke paas ab bhi purani list hai.

### Edge cases jo hamare tests jaanchte hain

Har margin draw, sirf jeet, sirf haar, ek jeet aur ek haar ke aas-paas draws, dohraye margins, extreme values, aur bahut saare zeros wale 10^5 tak margins ke lambe inputs.

### Interview follow-ups

- "Kya draws bhi gin sakte ho?" Haan: `else` branch me ek counter, ya `n - pos.size() - neg.size()`.
- "Agar do ki jagah paanch groups hon to?" Lists ki ek list lo aur index se group chuno.

**Reflection naye idea ko purane se jodta hai: `pos` aur `neg` ko reference se bhejna wahi niyam hai jo humne akele variables ke liye seekha tha, ab poori lists ke liye.**
