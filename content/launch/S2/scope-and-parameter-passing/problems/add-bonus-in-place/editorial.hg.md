## Samasya

**Hume marks ki ek list milti hai. Function `addBonus(marks)` ko caller ke apne array ke andar 40 se kam har mark me 5 jodne hain, aur lautana hai ki kitne marks badle. `main` array aur phir ginti print karta hai.**

```text
Input                       Output
8                           43 72 20 40 44 5 55 41
38 72 15 40 39 0 55 36      5
```

Paanch marks 40 se kam hain aur har ek ko 5 aur milte hain. 40 wahi rehta hai, kyunki 40, 40 se kam nahi hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Ginti badlaav se pehle tay hoti hai ya baad me?" bilkul waisa sawaal hai jo ek galat jawab se bacha leta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **marks** milte hain, har ek 0 se 100 tak.
- Function ke **do kaam** hain: ye **caller ka array badalta hai**, aur ek **ginti return karta hai**. Badlaav array ke through jaata hai; ginti `return` ke through.
- "40 se kam" ka matlab hai **sakhti se 40 se chhota**. Khud 40 nahi badalta.
- Faisla **purane mark** se hota hai. Ye zaroori hai: 38 ban jaata hai 43, aur phir bhi badla hua gina jaata hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int addBonus(vector<int>& marks) {
    int changed = 0;
    // for every box: if the old mark is below 40, add 5 and count it
    return changed;
}
```

Loop abhi nahi pata. Par ye pata hai ki `&` ki wajah se `marks` **`main` ka apna vector** hai, aur `changed` ek **local variable** hai jo return hone tak sirf function ke andar jeeta hai.

### List ke baare me sawaal

- Kya list khaali ho sakti hai? **Nahi**. Kam se kam 1 student.
- Kitni lambi? **10^5 students tak.**
- Kya do marks barabar ho sakte hain? **Haan**. Har box ka faisla alag hota hai.

### Marks ke baare me sawaal

- Range? **0 se 100 tak.** Bonus ke baad badla hua mark zyada se zyada 44.
- Kya mark theek 40 ho sakta hai? **Haan**. Wo nahi badalta.
- Kya bonus se koi mark 40 ke paar ja sakta hai? **Haan**. 35 se 39 tak ka har mark jaata hai.

> **Note:** Jab koi niyam kahe "agar X, to badlo", hamesha poochho ki X purani value par check hota hai ya nayi par. Dono jawab alag programs dete hain.

### Output ke baare me sawaal

- Line 1: saare marks, single spaces. Line 2: ginti, jo 0 bhi ho sakti hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
38 72 15 40 39 0 55 36   ->  43 72 20 40 44 5 55 41 / 5
```

**Kyun ye example?** Isme 40 se kam, theek us line par, aur usse upar ke marks hain, ek 0 hai, aur do marks (38 aur 39) jo bonus ke baad 40 paar karte hain.

```text
40 41 90 100             ->  40 41 90 100 / 0
```

**Kyun ye example?** Koi nahi badalta. List waisi hi wapas aati hai aur ginti 0 hai.

```text
35 36 37                 ->  40 41 42 / 3
```

**Kyun ye example?** Har mark 40 ya zyada par pahunch jaata hai. Jo program badlaav ke baad check karta hai, wo yahan 3 ki jagah 0 ginta hai.

Haath se chalane ke liye hum pehla example lenge. Ye aath boxes me har tarah ka mark dhak leta hai.

Kuch observations:

- Har box ka faisla sirf **uski apni purani value** se hota hai.
- Badlaav aur ginti **bilkul unhi boxes** ke liye hote hain. Isliye dono **ek hi `if`** me aate hain.
- Ek baar box badal diya, to use dobara kabhi nahi dekhte.

### Brute force

Sabse seedha idea: purani list rakho, bonus ke saath ek nayi list banao, phir wo boxes gino jahan dono lists alag hain.

```python
new = []
for m in old:
    if m < 40:
        new.append(m + 5)
    else:
        new.append(m)
changed = 0
for k in range(n):
    if new[k] != old[k]:
        changed += 1
```

Ye sahi hai: badla hua box hamesha apni purani value se alag hota hai, kyunki bonus kabhi 0 nahi. Par isme `n` marks ki doosri list aur do loops lagte hain, aur caller ki apni list kabhi nahi badalti.

### Optimal

Caller ke array par ek pass, badlaav aur ginti ek hi `if` me:

```python
def add_bonus(marks):
    changed = 0
    for i in range(len(marks)):
        if marks[i] < 40:
            marks[i] += 5
            changed += 1
    return changed
```

Chalo `38 72 15 40 39 0 55 36` par haath se chalate hain, index 0 se shuru karke:

- `i = 0`: `38 < 40`, to `marks[0] = 43`, `changed = 1`.
- `i = 1`: `72 < 40` false hai. Chhodo.
- `i = 2`: `15 < 40`, to `marks[2] = 20`, `changed = 2`.
- `i = 3`: `40 < 40` false hai. Chhodo.
- `i = 4`: `39 < 40`, to `marks[4] = 44`, `changed = 3`.
- `i = 5`: `0 < 40`, to `marks[5] = 5`, `changed = 4`.
- `i = 6`: `55 < 40` false hai. Chhodo.
- `i = 7`: `36 < 40`, to `marks[7] = 41`, `changed = 5`.

Function `5` lautata hai, aur `main` ka array ab `43 72 20 40 44 5 55 41` hai.

Ek galat raasta jo dekhna chahiye: kuch log badlaav ek `if` me aur ginti uske neeche doosre `if` me likhte hain: `if marks[i] < 40: marks[i] += 5` aur phir `if marks[i] < 40: changed += 1`. Doosra check **naya** mark dekhta hai. Box 0 par use 43 dikhta hai, to 38 badalta hai par gina nahi jaata. Hamare example me 36 bhi 41 bankar chhoot jaata hai: ye sirf 15 aur 0 ginta hai aur 5 ki jagah 2 lautata hai. **Seekh: jab badlaav aur ginti ek hi shart par tike hon, to faisla ek baar karo, phir dono kaam usi ek `if` ke andar karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya C++ parameter me `&` hai? Haan.
- Kya test `< 40` hai, `<= 40` nahi? Haan.
- Kya `marks[i] += 5` aur `changed++` ek hi `if` ke andar hain? Haan.
- Kya `changed` 0 se shuru hota hai, aur return hota hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har frame 40 se kam ek mark hai jise bonus milta hai, aur saath me ginti badhti hai.

[[visual:add-bonus-dry-run]]

### Time complexity kya hai?

`n` marks par ek loop, har ek par thoda sa fixed kaam, to time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: bas `i` aur `changed`. Brute force ek doosri list rakhta tha, `O(n)`.

### Dilchasp observations

- Ek function do tarah ke jawab de sakta hai: badla hua array **aur** ek return value.
- `changed` local hai. Har call use phir se 0 se shuru karti hai, aur `main` use sirf `return` se dekhta hai.
- C++ me `&` ke bina ginti phir bhi sahi aati hai. Sirf print hue marks galat hote hain, isliye ye bug aasani se chhoot jaata hai.

### Aam galtiyan

- C++ me `&` nahi, to bonus copy me jaata hai.
- Badlaav ke baad dobara "40 se kam" check karna, to 35 se 39 gine nahi jaate.
- `< 40` ki jagah `<= 40`, to 40 ko bhi bonus mil jaata hai.

### Edge cases jo hamare tests jaanchte hain

Ek student, theek 40 ka mark, 35 se 39 tak ke marks, har mark 0, koi bhi 40 se kam nahi, sab 40 se kam, aur `100000` students.

### Interview follow-ups

- "Grace ki wajah se koi mark 40 ke paar na jaaye: sirf utna do jitna chahiye, 5 tak." Tab naya mark `old + 5` aur 40 me se chhota hai; ginti wahi rehti hai.
- "Kul kitne grace marks diye, ye bhi lautao." Doosra jawab jodo: C++ me reference parameter, ya Java me do numbers ka array lautao.

**Reflection naye idea ko purane se jodta hai: loop ke andar ginna purana hai, aur nayi savdhaani ye hai ki ginti us value se karo jo badalne se pehle thi.**
