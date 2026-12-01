## Samasya

**`n` numbers diye hain, jinme kuch negative hain. Unka sum aur unme se kitne even hain, ye print karo. Dono jawab ek hi function se wapas aane chahiye.**

```text
Input              Output
6                  15 3
14 -3 0 7 -8 5
```

Sum `14 - 3 + 0 + 7 - 8 + 5 = 15` hai. Even numbers `14`, `0` aur `-8` hain, isliye ginti `3` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal ("kya value negative ho sakti hai?") tay karta hai ki tumhara even wala check sahi hai ya galat.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` numbers ki **ek list** milti hai.
- Hum **ek line me do jawab** print karte hain: pehle sum, phir even ginti.
- Dono jawab **ek function** se aate hain. Yahi is samasya ki asli seekh hai: function me sirf ek `return` hota hai, to wo do numbers kaise wapas de?

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
void stats(const vector<long long>& a, long long& total, int& evens) {
    // write the sum into total and the even count into evens
}
```

Is signature ko dheere padho, kyunki har symbol ka ek kaam hai:

- `const vector<long long>& a`: list **copy nahi hoti** (`&` ki wajah se), aur function use **badal nahi sakta** (`const` ki wajah se).
- `long long& total` aur `int& evens`: ye **caller ke variables ke doosre naam** hain. Jab function `total = 15` likhta hai, to `main` ka variable `15` ho jaata hai.
- Return type `void` hai. `return` se kuch wapas nahi aata; jawab references ke raaste jaate hain.

Java me `long&` nahi hota. Java ka tareeka hai ek chhota array lautana: `return new long[] {total, evens};`, aur `main` `r[0]` aur `r[1]` padhta hai. Python me function pair lauta sakta hai: `return total, evens`.

### Numbers ke baare me sawaal

- Kya number negative ho sakta hai? **Haan**. Refund negative hota hai.
- Kya number zero ho sakta hai? **Haan**. Free try `0` hai.
- Sum kitna bada ho sakta hai? **5·10^4 × 10^9 = 5·10^13 tak.** Ye 2^31 − 1 se bahut upar hai, isliye `total` ko `long long` (C++) ya `long` (Java) chahiye.
- Kya list kabhi khaali hoti hai? **Nahi**, `n ≥ 1`.

### Output ke baare me sawaal

- Kya `0` even hai? **Haan**. `0 % 2 == 0`.
- Kya `-8` even hai? **Haan**. Har bhasha me `-8 % 2 == 0`.
- Kya `-3` odd hai? **Haan**, par dhyaan do: C++ aur Java me `-3 % 2` ka jawab `-1` hai, `1` nahi.

> **Note:** Ye aakhri jawab hi is samasya ka jaal hai. "Even" ki jaanch `x % 2 == 0` se karo. "Odd" ko `x % 2 == 1` se jaanch kar phir ghataana kabhi mat karo, kyunki negative odd numbers `-1` dete hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1 2 3 4    ->  10 2
```

**Kyun ye example?** Ye sabse aasan case hai: chhote positive numbers, even aur odd baari-baari. Ise dimaag me hi jaanch sakte hain.

```text
-1 -3 -5   ->  -9 0
```

**Kyun ye example?** Har number negative aur odd hai. Even ginti `0` honi chahiye. Jo hal `x % 2 == 1` jaanchta hai, wo sochta hai ki inme koi odd nahi hai aur `3` bolta hai.

```text
14 -3 0 7 -8 5   ->  15 3
```

**Kyun ye example?** Isme ek positive even, ek negative odd, ek zero aur ek negative even hai. Chhe numbers me lagbhag har jaal aa jaata hai, isliye haath se chalane ke liye yahi lenge.

Kuch observations:

- Har number sum me judta hai, chahe wo kuch bhi ho. Hume **har number ek baar dekhna** hai.
- Even ki jaanch aur sum ek doosre par nirbhar nahi hain. Dono **ek hi loop** me ho sakte hain.
- Jawab ke do hisse hain, isliye function ko do values wapas dene ka raasta chahiye.

### Brute force

Sabse seedha idea: sum ke liye ek pass, even ginti ke liye doosra pass.

```python
total = sum(a)
evens = len([x for x in a if x % 2 == 0])
```

Ye sahi hai. Ye list par do baar chalta hai aur even values ki ek extra list banata hai jise hum sirf ginte hain. `5·10^4` numbers ke saath bhi ye tez hai, par dono kaam ek hi chakkar me ho sakte hain.

### Optimal

Ek loop, do chalte hue jawab. Dono ko **function ke andar** `0` se shuru karo, phir har `x` ke liye: `x` ko `total` me jodo, aur agar `x % 2 == 0` hai to `evens` me `1` jodo.

```python
def stats(a):
    total = 0
    evens = 0
    for x in a:
        total += x
        if x % 2 == 0:
            evens += 1
    return total, evens
```

Chalo `14 -3 0 7 -8 5` par haath se chalate hain, index 0 se shuru karke:

- index 0, `x = 14`: `total = 14`. `14 % 2 = 0`, to `evens = 1`.
- index 1, `x = -3`: `total = 11`. `-3` odd hai, `evens` `1` hi rehta hai.
- index 2, `x = 0`: `total = 11`. `0 % 2 = 0`, to `evens = 2`.
- index 3, `x = 7`: `total = 18`. Odd.
- index 4, `x = -8`: `total = 10`. `-8 % 2 = 0`, to `evens = 3`.
- index 5, `x = 5`: `total = 15`. Odd.

Function `15` aur `3` wapas deta hai, aur `main` `15 3` print karta hai.

Ek galat raasta jo dekhna chahiye: C++ me pehli koshish aksar aisi dikhti hai: `void stats(const vector<long long>& a, long long total, int evens)`. Ye compile hota hai, aur function ke andar `total` sach me `15` ban jaata hai. Par wahan `total` ek **copy** hai. Call khatam hote hi copy phenk di jaati hai, aur `main` wahi `0 0` print karta hai jisse usne shuru kiya tha. **Seekh: agar function ko caller ka variable badalna hai, to parameter par `&` chahiye. Uske bina function sirf apna dabba badalta hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya dono jawab function ke andar `0` se shuru hote hain? Haan.
- Kya C++ me reference parameters par `&` hai? Haan, `total` aur `evens` dono par.
- Kya `total` 64-bit hai? Haan: C++ me `long long`, Java me `long`.
- Kya even ki jaanch `x % 2 == 0` hai? Haan, isliye har bhasha me negatives sahi chalte hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: har jod, aur har baar jab `evens` badhta hai.

[[visual:sum-even-dry-run]]

### Time complexity kya hai?

`n` numbers par ek loop, har number par `O(1)` kaam, to time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: do variables, list kitni bhi badi ho. List khud reference se jaati hai, isliye copy nahi hoti.

### Dilchasp observations

- Do jawab, teen tareeke: C++ **reference parameters** me likhta hai, Java **chhota array lautata** hai, Python **pair lautata** hai. Teeno me idea ek hi hai.
- `const vector<long long>&` ek saath do vaade deta hai: copy nahi (tez) aur badlaav nahi (surakshit).
- `x % 2 == 0` hi wo even check hai jo har bhasha me negatives ke liye sahi hai.

### Aam galtiyan

- `total` ya `evens` par `&` bhool jaana. Program shuru wali values print karta hai.
- Odd values `x % 2 == 1` se ginna aur `n - odd` lautana. Negative odd values chhoot jaati hain.
- Ye sochna ki `0` even nahi hai.
- `total` ko `int` me rakhna. `10^9` ki teen values hi use overflow kar deti hain.

### Edge cases jo hamare tests jaanchte hain

Akela `0`, akela negative odd value, saari negative odd values, saare zero, aise refunds jo aaya paisa kaat dein, 2^31 − 1 se upar aur −2^31 se neeche ke sum, aur `5·10^4` numbers wale lambe inputs.

### Interview follow-ups

- "Sum, even ginti aur odd ginti teeno lautao." Ek aur `int&` jodo (ya array me ek aur jagah). Odd ginti `n - evens` bhi hai, jo `evens` sahi hone ke baad surakshit hai.
- "Kya reference parameters ke bina kar sakte ho?" Haan: naam wale fields ke saath ek chhota struct lautao. Wo agle chapter me aata hai.

**Reflection naye idea ko purane se jodta hai: reference parameter bas us dabbe ka doosra naam hai jo caller ke paas pehle se hai.**
