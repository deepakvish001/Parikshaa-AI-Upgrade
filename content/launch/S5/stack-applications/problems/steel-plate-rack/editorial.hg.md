## Samasya

**Size `cap` ke array aur ek ginti `sz` par plates ka stack banao. `put x` ka jawab `OK` ya `FULL` do, aur `take` aur `top` ka jawab plate number ya `EMPTY`.**

```text
Input      Output
2 8        OK
put 7      OK
put 4      FULL
put 9      4
top        4
take       7
take       EMPTY
take       OK
put 5
```

Rack me 2 plates aati hain, isliye 9 mana ho jaata hai. `top` 4 dikhata hai aur use rakhta hai. Teen take 4, 7 aur phir `EMPTY` dete hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal zaroori hain: "full rack par kya hota hai?" aur "khaali rack par kya hota hai?". Dono ka jawab tay hai aur dono kuch nahi badalte.

Chalo statement ko uske **key hisson** me todte hain:

- Plates sirf **upar** se andar jaati hain aur bahar aati hain. Ye ek **stack** hai.
- Rack ka **size fixed** hai, `cap`. Full rack par put mana hota hai.
- `take` upar wali plate **nikaalta** hai. `top` use sirf **dekhta** hai.
- Har command theek **ek line** print karta hai.

Koi logic likhne se pehle, chalo functions ka dhaancha likh lete hain jise hum bharenge:

```cpp
int a[100000];
int sz = 0, cap = 0;

bool pushPlate(int x);   // false when full
int popPlate();          // -1 when empty
int topPlate();          // -1 when empty
```

Har line abhi nahi pata. Par ye pata hai ki rack ki poori haalat bas `a` aur `sz` hai.

### Input ke baare me sawaal

- Kya `cap` 1 ho sakta hai? **Haan.** Tab doosra put hi `FULL` hai.
- Kya pehla command `take` ho sakta hai? **Haan**, aur jawab `EMPTY` hai.
- Kya plate numbers dohra sakte hain? **Haan.** Hum numbers rakhte hain, alag-alag plates nahi.
- Kitne commands? **5 · 10^4 tak.**

### Output ke baare me sawaal

- Kya mana hua put kuch print karta hai? **Haan**, `FULL`.
- Kya khaali rack par `top` print karta hai? **Haan**, `EMPTY`.
- Kya jawab `-1` kabhi print ho sakta hai? **Nahi.** Hamare functions "koi plate nahi" batane ke liye `-1` lautate hain, aur main loop use `EMPTY` bana deta hai. Ye sirf isliye chalta hai kyunki asli plate numbers kam se kam 1 hain.

> **Note:** `-1` jaisi special return value function aur uske caller ke beech ek chhota sa contract hai. Ye tabhi surakshit hai jab wo value kabhi asli jawab na ho sake. Koi value chunne se pehle hamesha constraints dekho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
cap 1: put 5, put 6, take   ->  OK, FULL, 5
```

**Kyun ye example?** Sabse chhota rack. Ye full check turant dikhata hai: doosra put plate 5 ke upar nahi likhna chahiye.

```text
cap 3: take, top, put 9   ->  EMPTY, EMPTY, OK
```

**Kyun ye example?** Ye khaali rack se shuru hota hai. Wahan take ya top ko array bilkul nahi padhna chahiye.

```text
cap 2: put 1, put 2, top, top   ->  OK, OK, 2, 2
```

**Kyun ye example?** Lagaatar do top ek hi plate dete hain. Sirf `take` `sz` badalta hai.

Kuch observations:

- Rack ki plates hamesha `a[0]`, `a[1]`, …, `a[sz - 1]` hain, neeche se upar. **Top** `a[sz - 1]` hai.
- **Pehla khaali slot** `a[sz]` hai. Agli plate wahin jaati hai.
- `sz == cap` ka matlab full. `sz == 0` ka matlab khaali.

### Brute force

Jaldi wala idea hai language ki apni badhti list use karna, jaise `vector` ya Python list:

```python
if len(rack) == cap:
    out.append("FULL")
else:
    rack.append(x)
```

Ye chalta hai. Par list hamare liye khud badhti aur ghatti hai, aur task chahta hai ki hum dekhein ki stack memory me asal me kaise baithta hai. List is samasya ka jaal bhi chhupa deti hai: asli fixed array me end ke aage likhna bug hai, dheema append nahi.

### Optimal

`a` aur `sz` rakho aur teeno functions likho:

```python
def push_plate(x):
    global sz
    if sz == cap:
        return False
    a[sz] = x
    sz += 1
    return True


def pop_plate():
    global sz
    if sz == 0:
        return -1
    sz -= 1
    return a[sz]
```

`top_plate` bilkul `pop_plate` jaisa hai bas `sz -= 1` ke bina: ye `a[sz - 1]` lautata hai.

Chalo pehla sample haath se chalate hain. `cap = 2`.

```text
put 7   sz 0 != 2    a[0] = 7, sz = 1     OK
put 4   sz 1 != 2    a[1] = 4, sz = 2     OK
put 9   sz 2 == 2    refused              FULL
top     sz 2         a[1] = 4             4
take    sz 2 -> 1    a[1] = 4             4
take    sz 1 -> 0    a[0] = 7             7
take    sz 0         nothing to take      EMPTY
put 5   sz 0 != 2    a[0] = 5, sz = 1     OK
```

Dhyan do ki take `a[1]` ko saaf **nahi** karta. 4 abhi bhi memory me hai, par wo `sz` ke upar hai, isliye rack par nahi hai. Agla put bas uske upar likh deta hai.

Ek galat mod jo dekhne layak hai: "rack tab full hai jab `sz > cap`". `cap = 2` ke saath, do plates ke baad `sz = 2`, aur `2 > 2` false hai, to teesri plate `a[2]` me likh di jaati hai. Wo slot hai hi nahi. C++ me ye chupchaap memory bigaad deta hai; Java me exception phenkta hai. **Seekh: full ka matlab `sz == cap`, kyunki `sz` ginti hai aur aakhri slot `cap - 1` hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya har function **pehle check** karta hai aur array ko baad me chhoota hai? Haan.
- Kya top `a[sz - 1]` hai, aur agla khaali slot `a[sz]`? Haan.
- Kya `top` `sz` ko nahi chhedta? Haan.
- Kya hum **har** command ke liye ek line print karte hain, mana hue commands ke liye bhi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain: array bharta hai, ek plate mana karta hai, aur phir khaali hota hai.

[[visual:plate-rack-dry-run]]

### Time complexity kya hai?

Har command ek check aur zyada se zyada ek array access karta hai, to wo `O(1)` hai. Saare commands ke liye Time complexity `O(q)` hai.

### Space complexity kya hai?

Array me `cap` slots hain, to `O(cap)`.

### Dilchasp observations

- `sz` do kaam karta hai: wo plates ki **ginti** hai aur agle khaali slot ka **index** bhi.
- Pop kabhi kuch mitaata nahi. "Stack par hai" ka matlab "`sz` ke neeche hai".
- `std::vector` aur `ArrayList` andar se aise hi kaam karte hain, bas `FULL` kehne ki jagah wo bade array me badh jaate hain.

### Aam galtiyan

- Full check `sz > cap`: ek plate zyada.
- `take` me empty check nahi: `sz` `-1` ban jaata hai aur agla read `a[-1]` hai.
- `top` ke liye `a[sz]` padhna: wo khaali slot hai, top nahi.
- Mana hue put ke liye kuch print na karna.

### Hamare tests kaunse edge cases jaanchte hain

`cap = 1`, khaali rack par take aur top, theek `cap` tak bhara rack aur phir ek aur put, dohraaye plate numbers, aur `5 · 10^4` commands.

### Interview follow-ups

- "FULL kehne ki jagah rack ko badhao." Array ko double karo aur copy karo; tab push amortized `O(1)` hai.
- "Ek array me do stacks." Ek ko left se badhao aur ek ko right se; wo tabhi full hai jab dono milte hain.

**Reflection: stack bas ek array aur ek number hai. Is samasya ka har bug "kitne" aur "kaunsa index" ke beech ka off-by-one hai, isliye koi check likhne se pehle zor se bolo ki `sz` ka matlab kya hai.**
