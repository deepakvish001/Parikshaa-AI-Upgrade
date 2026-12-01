## Samasya

**Triangle numbers `T(1), T(2), ..., T(n)` ek line me print karo, jahan `T(k) = T(k − 1) + k`, ek recursive function se jo har value wapas upar aate waqt print kare.**

```text
Input    Output
4        1 3 6 10
```

`T(1) = 1`, `T(2) = 1 + 2 = 3`, `T(3) = 3 + 3 = 6`, `T(4) = 6 + 4 = 10`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan main sawaal kram ka hai: kaunsi value pehle print hoti hai? Jawab tay karta hai ki print kahan jaayega.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek number** `n` milta hai.
- Hum **`n` numbers** print karte hain: `T(1)` pehle, `T(n)` aakhir me, **ek line** me.
- `T(0) = 0` shuruaat hai, par ye **print nahi** hota.
- **Ek recursive function** dono kaam karta hai: `T(k)` lautata hai aur use print karta hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long triangle(int k) {
    // base case: k == 0, return 0, print nothing
    // recursive case: get T(k - 1), add k, print T(k), return T(k)
}
```

Har line abhi nahi pata. Par ye pata hai ki ye ek number lautata hai aur ek number print karta hai, aur `main` ise sirf ek baar, `n` ke saath, bulata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan**: line bas `1` hai.
- `n` kitna bada ho sakta hai? **3000.** To recursion zyada se zyada 3001 frames gehri hai.
- `T(3000)` kitna bada hai? **4501500.** Ye `int` me aa jaata hai, par jod ke liye `long long` / `long` surakshit aadat hai.

### Output ke baare me sawaal

- Sabse chhota pehle ya sabse bada pehle? **Sabse chhota pehle**: `T(1)`, phir `T(2)`, ...
- Kya `0` print hota hai? **Nahi.**
- Ek line, single spaces, aakhir me space nahi.

> **Note:** Koi value tabhi print ho sakti hai jab wo pata ho. `T(k)` tabhi pata hota hai jab `triangle(k − 1)` lautaa chuka ho. Yahi ek baat print ko sahi jagah rakh deti hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 1   ->  1
```

**Kyun ye example?** Ye sabse chhota hai. `triangle(1)`, `triangle(0)` bulata hai, 0 paata hai, 1 jodta hai, 1 print karta hai.

```text
n = 4   ->  1 3 6 10
```

**Kyun ye example?** Ye itna chhota hai ki har frame dekh sakein, aur itna lamba ki prints ka kram dikhe.

```text
n = 10  ->  1 3 6 10 15 21 28 36 45 55
```

**Kyun ye example?** Ye pattern jaanchta hai: har value pichhli badhat se ek zyada badhti hai (2, 3, 4, ...).

Haath se chalane ke liye hum `n = 4` lenge.

Kuch observations:

- `T(k)` ko `T(k − 1)` chahiye. To `k` ka kaam chhoti call poori hone tak rukna chahiye.
- Frames `k = 1, 2, 3, ...` ke kram me lautate hain: sabse chhota pehle khatam hota hai.
- To call ke **baad** print karne se badhte kram me print hota hai, jo hume chahiye.

### Brute force

Sabse seedha idea: 1 se `n` tak har `k` ke liye ek andar ke loop se `1 + 2 + ... + k` dobara jodo.

```python
for k in range(1, n + 1):
    s = 0
    for i in range(1, k + 1):
        s += i
    print(s)
```

Ye sahi hai, par wahi numbers baar-baar jodta hai: lagbhag `n²/2` jod. Ye har baar `T(k − 1)` ko phenk bhi deta hai, jabki `T(k)` ko bas ek aur jod chahiye.

### Optimal

Chalo **leap of faith** lete hain. Maan lo `triangle(k − 1)` pehle se kaam karta hai: wo `T(1), ..., T(k − 1)` print karta hai aur `T(k − 1)` lautata hai. To `triangle(k)` ko bas `k` jodna hai, nayi value print karni hai, aur use lautana hai.

- **Base case:** `k == 0`. `0` lautao. Kuch print mat karo.
- **Recursive case:** `before = triangle(k − 1)`, `t = before + k`, `t` print karo, `t` lautao.

```python
def triangle(k):
    if k == 0:
        return 0
    before = triangle(k - 1)
    t = before + k
    print(t)
    return t
```

Chalo `n = 4` par haath se chalate hain aur call stack banate hain:

```text
triangle(4)  waits
  triangle(3)  waits
    triangle(2)  waits
      triangle(1)  waits
        triangle(0)  base case, returns 0
      triangle(1)  t = 0 + 1 = 1, prints 1
    triangle(2)  t = 1 + 2 = 3, prints 3
  triangle(3)  t = 3 + 3 = 6, prints 6
triangle(4)  t = 6 + 4 = 10, prints 10
```

Neeche jaate waqt kuch nahi hota: har frame `T(k − 1)` ka intezaar karta hai. Upar aate waqt har frame apni value nikaalta hai, print karta hai, aur neeche wale frame ko de deta hai. **Calls ki ek hi chain saari `n` values nikaalti hai, har ek ek jod se.**

> **Note:** Ye function value **lautata bhi hai** aur print bhi karta hai. Return value neeche wale frame ke kaam ki hai; print hamare liye hai. Dono call ke baad hote hain.

Ek galat raasta jo dekhna chahiye: "bada wala print karo, phir chhote wale sambhalo".

```python
def rows(k):
    if k == 0:
        return
    print(triangle_value(k))
    rows(k - 1)
```

Ye **neeche jaate waqt** print karta hai, to `n = 4` ke liye `10 6 3 1` deta hai: ulta. Aur har `triangle_value(k)` calls ki ek poori nayi chain hai, to ye phir se `n²/2` jod karta hai. **Seekh: jab value chhoti call par nirbhar ho, use call ke baad print karo, aur calls ki ek hi chain ko saara kaam karne do.**

Ek aur jaal base case ka hai. "Pehla hi base hai" soch kar `T(1) = 0` likhne se har value ek kam aati hai: `0 2 5 9`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `k == 0` hai, jo bina print kiye `0` lautata hai? Haan.
- Kya print recursive call ke **baad** hai? Haan, to kram badhta hua hai.
- Kya function `t` **lautata** hai, taaki neeche wala frame use kar sake? Haan.
- Kya line ke aakhir me space nahi? Hum space sirf us value se pehle lagate hain jo pehli nahi.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: base case, phir har frame wapas aate waqt apni value nikaal kar print karta hai.

[[visual:triangle-dry-run]]

### Time complexity kya hai?

`n + 1` calls, har ek me ek jod aur ek print: Time complexity `O(n)` hai. Andar ke loop wala brute force `O(n²)` hai.

### Space complexity kya hai?

Sabse gehri jagah par `n + 1` frames, to stack ke liye `O(n)`, aur output line.

### Dilchasp observations

- Return value jaankari ko stack me **neeche** le jaati hai (`T(k − 1)` se `T(k)` tak), aur prints **usi kram me aate hain jis kram me frames khatam hote hain**.
- Formula se jaancho: `T(k) = k(k + 1)/2`. `T(4) = 4 · 5 / 2 = 10`. Hum ise code me use nahi karte, par ye ek jaldi test hai.
- Padosiyon ka farq har baar ek badhta hai: 2, 3, 4, ... Yahi `+ k` hai.

### Aam galtiyan

- Call se pehle print karna: value abhi hai hi nahi, ya kram ulta aata hai.
- Base case `T(1) = 0`: har value ek kam.
- `return t` bhool jaana: neeche wala frame `k` ko kachre (C++) ya `None` (Python) me jodta hai.
- `main` se har `k` ke liye alag `triangle(k)` bulana: sahi, par `O(n²)`.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, `n = 2`, 10 tak chhote values, random sizes, aur sabse bada `n = 3000` sabse badi value `4501500` ke saath.

### Interview follow-ups

- "Calls ki ek chain se `T(n)` se `T(1)` tak print karo." Upar aate waqt values jama karo, phir list ulti print karo, ya values ko doosre parameter se neeche bhejo.
- "Isi tarah square numbers print karo." `S(k) = S(k − 1) + 2k − 1`.

**Reflection naye idea ko purane se jodta hai: loop me chalta jod aur ye recursion dono "ab tak ka total" rakhte hain; recursion me ye return values ke raaste wapas aata hai.**
