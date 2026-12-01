## Samasya

**Hume `n` shelves ki kitabon ki ginti aur `q` swap orders milte hain. Function `swapAt(a, i, j)` ko caller ke array ke do boxes aapas me badalne hain, aur kuch return nahi karna. Saare orders ke baad `main` array print karta hai.**

```text
Input                Output
5                    30 5 7 12 0
12 0 7 30 5
3
1 4
2 5
3 3
```

Shelf 1 aur 4 swap hoti hain, phir shelf 2 aur 5. Shelf 3 khud se swap hoti hai, isliye uski 7 kitabein wahin rehti hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya dono positions ek hi ho sakti hain?" chhota sawaal hai jo bahut se swap functions tod deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **kitabon ki ginti** milti hai aur phir `q` **orders** `i j`.
- Orders **1 se gine shelf numbers** dete hain, par `swapAt` ko **0 se gine box numbers** milte hain. Harness pehle se `i - 1` aur `j - 1` bhejta hai.
- Function **kuch return nahi karta**. Ye zaroori hai: swap **caller ke boxes me** hona chahiye, warna `main` ko kuch nahi dikhega.
- Orders **ek ke baad ek** chalte hain. Har swap pichhle swap ke nateeje par kaam karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
void swapAt(vector<int>& a, int i, int j) {
    // box i gets the old a[j], box j gets the old a[i]
}
```

Teen lines abhi nahi pata. Par ye pata hai ki `&` ki wajah se `a` **`main` ke vector ka hi doosra naam** hai, aur `i` aur `j` do numbers ki seedhi copies hain, jo theek hai: unhe badalna hi nahi hai.

### Shelves ke baare me sawaal

- Kya sirf 1 shelf ho sakti hai? **Haan**. Tab har order `1 1` hota hai.
- Kya shelf khaali ho sakti hai? **Haan**. Ginti 0 ho sakti hai.
- Kitni shelves aur orders? **Dono 3·10^4 tak.**

### Orders ke baare me sawaal

- Kya `i`, `j` se bada ho sakta hai? **Haan**. Swap ko dono ke kram se fark nahi padta.
- Kya `i` aur `j` barabar ho sakte hain? **Haan**. Tab kuch nahi badalna chahiye.
- Kya ek hi jodi do baar aa sakti hai? **Haan**. Doosra swap pehle ko ulat deta hai.

> **Note:** Jitne bhi "Haan" mile, sab likh lo. Har ek ek test hai jo submit se pehle haath se chalana chahiye.

### Output ke baare me sawaal

- Ek line, `n` gintiyan, single spaces. Ye harness print karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12 0 7 30 5, swaps 1 4 / 2 5 / 3 3   ->  30 5 7 12 0
```

**Kyun ye example?** Do asli swaps aur ek shelf ka khud se swap, sab ek chhote test me.

```text
4 9 2, swaps 1 2 / 1 2               ->  4 9 2
```

**Kyun ye example?** Ek hi swap do baar. Jawab input jaisa hai, jo jaanchta hai ki swap bilkul sahi hai aur kuch nahi khota.

```text
7, swap 1 1                          ->  7
```

**Kyun ye example?** Ek shelf, khud se swap. Sabse chhota test, aur wahi jo chalaak tricks ko pakadta hai.

Haath se chalane ke liye hum pehla example lenge. Isme asli swaps bhi hain aur self swap bhi, aur ye dimaag me rakhne layak chhota hai.

Kuch observations:

- Swap **do boxes** me likhta hai. Jisme bhi pehle likho, uski purani value kho jaati hai jab tak use sambhal kar na rakha ho.
- Isliye hume us value ko thodi der rakhne ke liye **ek extra variable** chahiye.
- Har order sirf do boxes ko chhoota hai. Baaki array waisa hi rehta hai.

### Brute force

Sabse seedha idea: har order ke liye ek poori nayi list banao. Box `i` box `j` ki ginti leta hai, box `j` box `i` ki, aur baaki har box waisa hi copy hota hai.

```python
new_shelves = []
for box in range(n):
    if box == i:
        new_shelves.append(shelves[j])
    elif box == j:
        new_shelves.append(shelves[i])
    else:
        new_shelves.append(shelves[box])
shelves = new_shelves
```

Ye sahi hai, `i = j` ke liye bhi. Par har order saare `n` boxes copy karta hai: `3·10^4` shelves par `3·10^4` orders lagbhag `9·10^8` kadam hain. Aur ye chapter ka idea, caller ka array badalna, use hi nahi karta.

### Optimal

Hum ek temporary ke saath **in place** swap karte hain:

```python
def swap_at(a, i, j):
    temp = a[i]
    a[i] = a[j]
    a[j] = temp
```

Chalo `12 0 7 30 5` par haath se chalate hain. Harness order `1 4` ko boxes `0` aur `3` bana deta hai:

- `temp = a[0] = 12`. Phir `a[0] = a[3] = 30`, aur `a[3] = temp = 12`. Ab `30 0 7 12 5`.
- Order `2 5` boxes `1` aur `4` hai: `temp = 0`, `a[1] = 5`, `a[4] = 0`. Ab `30 5 7 12 0`.
- Order `3 3` boxes `2` aur `2` hai: `temp = 7`, `a[2] = a[2] = 7`, `a[2] = temp = 7`. Kuch nahi badalta.

Jawab `30 5 7 12 0` hai.

Ek galat raasta jo dekhna chahiye: `temp` ke bina hum `a[i] = a[j]` aur phir `a[j] = a[i]` likhte hain. Boxes `0` aur `3` par pehli line `a[0] = 30` karti hai, aur doosri line wahi `30` wapas box `3` me copy kar deti hai. Ab dono boxes me `30` hai aur `12` kho gaya. Ek aur jaal hai "bina temporary" wali trick `a[i] = a[i] + a[j]; a[j] = a[i] - a[j]; a[i] = a[i] - a[j];`. Ye do alag boxes ke liye chalti hai, par `i = j` par pehli line box `2` ko `14` bana deti hai, doosri use `0`, aur shelf apni saari 7 kitabein kho deti hai. **Seekh: swap ko temporary chahiye, aur har swap ko ek baar `i = j` ke saath jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya C++ parameter `a` me `&` hai? Haan.
- Kya hum khud `a[i]` aur `a[j]` me likhte hain, unki copies me nahi? Haan.
- Kya box `i` ke upar likhne se pehle purana `a[i]` bacha liya? Haan, `temp` me.
- Kya `i = j` par box waisa hi rehta hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har order me pehle `temp` box `i` ko sambhalta hai, phir dono boxes ko nayi ginti milti hai.

[[visual:swap-shelves-dry-run]]

### Time complexity kya hai?

Har swap teen assignments hai, to time complexity har order ke liye `O(1)` hai, aur padhne-print karne ke saath poore program ke liye `O(n + q)`.

### Space complexity kya hai?

`O(1)` extra: ek `temp`. Brute force har order par `n` boxes ki nayi list banata tha.

### Dilchasp observations

- Function `swapTwo(int x, int y)` sirf apni copies swap karta hai. C++ me ise `int& x, int& y` chahiye; Java me do `int` variables ke liye ye likha hi nahi ja sakta, isliye hum **array** aur do **positions** bhejte hain.
- Caller ka array shared hai, par `i` aur `j` copies hain. Ye theek hai, kyunki hum unhe sirf padhte hain.
- Ek jodi ko do baar swap karo to shuruaat wapas mil jaati hai. Ye achha self-test hai.

### Aam galtiyan

- Copies swap karna (`&` ke bina `int x, int y`), to kuch nahi badalta.
- Temporary nahi, to dono boxes me ek hi ginti reh jaati hai.
- `+` aur `-` wali trick, jo `i = j` par box ko `0` bana deti hai.

### Edge cases jo hamare tests jaanchte hain

Ek shelf, `i = j` wale orders, ek hi jodi do baar, khaali shelves, gintiyan `0` aur `1000`, aur `30000` shelves par `30000` orders.

### Interview follow-ups

- "Shelves ki poori line ko in place ulta karo." Box `k` ko box `n - 1 - k` se swap karo, sirf pehle aadhe hisse ke liye.
- "Shelf 1 ki kitabein aakhir me le jao aur baaki ko baayein khiskao." Ye ek se rotation hai, swaps ki ek chain ya ek bachi value se banta hai.

**Reflection naye idea ko purane se jodta hai: teen line ka swap jo tum pehle se jaante the, array aur do positions milte hi caller ke array ka auzaar ban jaata hai.**
