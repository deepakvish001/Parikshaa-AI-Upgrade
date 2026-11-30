## Samasya

**Hume players ke final scores milte hain. Function `topTwoSum(a)` ke andar, ek walk me, hume do alag players ke do sabse bade scores ka sum lautana hai.**

```text
Input                Output
6                    164
45 82 67 82 30 71
```

Do players ne `82` banaye, jo top score hai. Wo do alag players hain, isliye dono final me jaate hain, aur `82 + 82 = 164`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Second largest" ke do matlab hote hain, aur sawaal batata hai ki kaunsa.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai aur phir `n` **scores**.
- Hume **do alag boxes se do sabse badi values** chahiye. Top score ka repeat doosre ke roop me ginta hai. Ye zaroori hai.
- Hume **unka sum lautana** hai. Print harness karta hai.
- Ek walk: chalte hue hum top do ko rakhte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long topTwoSum(const vector<long long>& a) {
    long long first = ..., second = ...;
    // walk the rest and keep the two biggest
    return first + second;
}
```

Abhi nahi pata ki `first` aur `second` kaise shuru karne hain. Neeche ke sawaal ye tay karte hain.

### List ke baare me sawaal

- Kam se kam kitne players? **2**, isliye `a[0]` aur `a[1]` hamesha hote hain.
- Zyada se zyada kitne? **10^5.**
- Kya scores dohra sakte hain? **Haan**. Aur repeat ek asli doosra player hai.

### Scores ke baare me sawaal

- Kya score negative ho sakta hai? **Haan**. Galat jawab points kaat lete hain.
- Kya har score negative ho sakta hai? **Haan**. Tab jawab bhi negative hai.
- Kitne bade? **-10^9 se 10^9 tak.** Sum `-2000000000` aur `2000000000` ke beech hai. Ye `int` me bas aa jaata hai, par hum ise 64 bits me rakhte hain taaki kabhi jaanchna na pade.

> **Note:** Lesson ke worked example me "do sabse bade" ka matlab do **distinct** values tha. Yahan iska matlab do **players** hai. Shabd same, niyam alag. Code dobara use karne se pehle padho ki statement kaunsa chahta hai.

### Output ke baare me sawaal

- Kya jawab hamesha hota hai? **Haan**, kam se kam do players.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
45 82 67 82 30 71   ->  164
```

**Kyun ye example?** Top score do baar aata hai, aur ek chhota score, `71`, galti se doosra samjha ja sakta hai. Sirf `82 + 82` sahi hai.

```text
-15 -40 -8 -22      ->  -23
```

**Kyun ye example?** Har score negative hai. Sabse achhe do `-8` aur `-15` hain, aur `0` jaisi koi bhi shuruaati value in sabko beat kar degi.

```text
5 5                 ->  10
```

**Kyun ye example?** Sabse chhota input, aur dono players ka score same hai. Jawab dono boxes leta hai.

Hand run ke liye hum pehla example lenge. Isme dohraya hua top score hai aur second place ke dono taraf values hain.

Kuch observations:

- Ye lesson ka do-variable walk hai: `first` ab tak ka sabse bada hai, `second` uske baad wala.
- Jab nayi value `first` ko beat karti hai, to purana `first` **neeche khisak kar** `second` ban jaata hai. Use khona nahi hai.
- Jab value `first` ko beat nahi karti par `second` ko karti hai, to wo `second` ban jaati hai. `first` ke **barabar** value bhi yahin aati hai, aur hume yahi chahiye.
- Hum **asli boxes** se shuru karte hain: `a[0]` aur `a[1]` me jo bada hai wo `first`, doosra `second`.

### Brute force

Sabse seedha idea: do alag players ki har jodi aazmao aur sabse bada sum rakho.

```python
best = None
for i in range(n):
    for j in range(i + 1, n):
        s = scores[i] + scores[j]
        if best is None or s > best:
            best = s
```

Ye sahi hai, aur `j`, `i + 1` se shuru hota hai, isliye ye kisi player ko khud se nahi jodta. Par ye lagbhag `n * n / 2` jodiyan jaanchta hai. `10^5` players ke liye ye lagbhag `5·10^9` sums hain, bahut dheema.

### Optimal

Hum `first` aur `second` boxes 0 aur 1 se set karte hain, phir `i = 2` se chalte hain:

- agar `a[i] > first`: `second = first`, phir `first = a[i]`;
- warna agar `a[i] > second`: `second = a[i]`.

```python
def top_two_sum(a):
    if a[1] > a[0]:
        first, second = a[1], a[0]
    else:
        first, second = a[0], a[1]
    for i in range(2, len(a)):
        if a[i] > first:
            second = first
            first = a[i]
        elif a[i] > second:
            second = a[i]
    return first + second
```

Chalo `45 82 67 82 30 71` par haath se chalate hain, index 0 se shuru karke:

- `i = 0` aur `i = 1`: `82 > 45`, isliye `first = 82`, `second = 45`.
- `i = 2`: `67 > 82`? Nahi. `67 > 45`? Haan: `second = 67`.
- `i = 3`: `82 > 82`? Nahi. `82 > 67`? Haan: `second = 82`. Doosra top player.
- `i = 4`: `30` kisi ko beat nahi karta.
- `i = 5`: `71 > 82`? Nahi. `71 > 82`? Nahi.

Jawab `82 + 82 = 164` hai, expected output jaisa hi.

Ek galat raasta jo dekhna chahiye: lesson ka second-largest walk top ke repeats chhodne ke liye `a[i] < first && a[i] > second` leta hai. Yahan wo doosre `82` ko chhod deta hai, `second` `71` par khatam hota hai, aur hum `153` print karte hain. `5 5 5` par `second` kabhi set hi nahi hota. Ek aur fisalna hai dono ko `0` se shuru karna: `-15 -40 -8 -22` par kuch bhi `0` ko beat nahi karta, aur hum `0` print karte hain. **Seekh: koi pattern dobara use karne se pehle dekho ki wo ties par kya karta hai. Aur asli boxes se shuru karo, andaaze se nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `first` aur `second` boxes 0 aur 1 se, sahi kram me, shuru hote hain? Haan.
- Kya loop `i = 2` se shuru hota hai, taaki koi box do baar na lage? Haan.
- Kya naya top, purane `first` ko overwrite karne se **pehle** `second` me dhakelta hai? Haan.
- Kya doosra test seedha `a[i] > second` hai, taaki top ka repeat rahe? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har score, aur kab `first` ya `second` badalta hai.

[[visual:top-two-sum-dry-run]]

### Time complexity kya hai?

Ek walk, har score par zyada se zyada do comparisons, isliye Time complexity `O(n)` hai. Brute force `O(n^2)` tha.

### Space complexity kya hai?

`O(1)` extra: `first` aur `second`.

### Dilchasp observations

- Do lines `second = first; first = a[i];` ka kram maayne rakhta hai. Inhe palto to dono `a[i]` ban jaate hain.
- "Do sabse bade players" aur "do sabse badi distinct values" me fark sirf ek condition ka hai, `a[i] < first`.
- `a[0]` aur `a[1]` se shuru karna code ko kisi bhi values ke liye sahi banata hai, negatives bhi.

### Aam galtiyan

- `first` ke barabar value chhod dena, jaise distinct version me.
- `first` aur `second` ko `0` se shuru karna, jo scores negative hone par fail hota hai.
- `second = first` se pehle `first = a[i]` likhna, jisse purana top kho jaata hai.

### Hamare tests kaunse edge cases jaanchte hain

Do players, do barabar players, har score barabar, har score negative, kai players me banta top score, badhte scores, girte scores, extremes `-1000000000` aur `1000000000`, aur `75000` players ki lambi lists.

### Interview follow-ups

- "Sum nahi, dono scores print karo." Dono variables lautao.
- "Ab top do **alag** scores hone chahiye." Doosre test me `a[i] < first` jodo, aur tay karo ki har score barabar ho to kya print karna hai.

**Reflection naye idea ko purane se jodta hai: ye lesson ka do-variable walk hai, aur ek chhoti condition tay karti hai ki top par tie ginta hai ya nahi.**
