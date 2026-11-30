## Samasya

**Hume `n` poore numbers milte hain, jo negative ya zero bhi ho sakte hain. Hume ginna hai ki kitne even hain aur kitne odd, do counting functions `countEven(a)` aur `countOdd(a)` ke saath.**

```text
Input                 Output
6                     3 3
12 -7 0 15 -4 9
```

`12`, `0` aur `-4` even hain. `-7`, `15` aur `9` odd hain. To jawab `3 3` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ek sawaal, "kya number negative ho sakta hai?", tay karta hai ki ek bahut aam test sahi hai ya galat.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` milta hai, yaani **numbers ki ginti**, aur phir `n` numbers.
- Hume ek line me **do counts** print karne hain: **pehle even, phir odd**.
- **Even** ka matlab hai 2 se bhaag dene par remainder 0. **Odd** ka matlab hai jo even nahi hai.
- Har number ko ek point milta hai, chahe wo dohraya gaya ho.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countEven(const vector<int>& a) {
    int even = 0;
    // add 1 for every even number
    return even;
}

int countOdd(const vector<int>& a) {
    int odd = 0;
    // add 1 for every odd number
    return odd;
}
```

Tests abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array), bahar kya aata hai (har function se ek count), aur har counter 0 se shuru hota hai, kyunki koi number dekhne se pehle humne kuch nahi gina.

### Numbers ke baare me sawaal

- Kya number negative ho sakta hai? **Haan**, `-10^9` tak.
- Kya number zero ho sakta hai? **Haan**.
- Kya numbers `int` me aate hain? **Haan**. Wo size me zyada se zyada `10^9` hain, aur hum unhe jodte nahi, sirf ginte hain.
- Kya numbers dohra sakte hain? **Haan**. Har ek ginta hai.

### Output ke baare me sawaal

- Kya koi count 0 ho sakta hai? **Haan**. Agar har number even hai, to odd count `0` hai.
- Kya dono counts ka jod `n` hota hai? **Haan**, hamesha. Har number dono me se theek ek hota hai. Ye hume ek muft jaanch deta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
12 -7 0 15 -4 9      ->  3 3
```

**Kyun ye example?** Isme sab kuch hai: dono tarah ke positive aur negative numbers, aur ek zero. Chhe numbers aankh se jaanchna aasan hai.

```text
0 0 0 0              ->  4 0
```

**Kyun ye example?** Sirf zeros. Kuch log sochte hain zero na even hai na odd. Ye even hai: `0 % 2` ka jawab `0` hai.

```text
-1 -3 -5 -7 -9       ->  0 5
```

**Kyun ye example?** Sirf negative odd numbers. Ye wahi example hai jo sabse aam test ko tod deta hai, jaise hum dekhenge.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Har number even ya odd hai, kabhi dono nahi. To `even + odd = n`.
- Even ka test `a[i] % 2 == 0` hai.
- `-7 % 2` kya hai? Python me ye `1` hai. C++, Java aur JavaScript me ye `-1` hai, kyunki remainder baayein number ka sign leta hai. To **"odd" aur "remainder 1" ek baat nahi hai**.

### Brute force

Sabse seedha idea: even numbers ko ek list me daalo aur odd numbers ko doosri list me, phir dono ki lambai print karo.

```python
evens = [x for x in nums if x % 2 == 0]
odds = [x for x in nums if x % 2 != 0]
print(len(evens), len(odds))
```

Ye sahi hai. Par ye `10^5` tak numbers sirf ginne ke liye store karta hai. Hume numbers nahi chahiye, sirf ye ki kitne test me paas hue.

### Optimal

Ginti **1s ka jod** hai. Counter 0 se shuru karo aur har us number par 1 jodo jo test paas kare. `countEven` test `a[i] % 2 == 0` leta hai. `countOdd` test `a[i] % 2 != 0` leta hai, jiska matlab hai "even nahi".

```python
def count_even(a):
    even = 0
    for i in range(len(a)):
        if a[i] % 2 == 0:
            even += 1
    return even
```

`count_odd` wahi walk hai `!= 0` ke saath. Chalo dono ko `12 -7 0 15 -4 9` par haath se chalate hain, index 0 se shuru karke.

`countEven`:

- `i = 0`: `12 % 2 = 0`, even. `even = 1`.
- `i = 1`: `-7 % 2` 0 nahi hai. Chhodo.
- `i = 2`: `0 % 2 = 0`, even. `even = 2`.
- `i = 3`: `15 % 2 = 1`. Chhodo.
- `i = 4`: `-4 % 2 = 0`, even. `even = 3`.
- `i = 5`: `9 % 2 = 1`. Chhodo. To `even = 3`.

`countOdd` baaki teen ginta hai: `i = 1` par `-7`, `i = 3` par `15` aur `i = 5` par `9`. To `odd = 3`, aur `3 + 3 = 6 = n`. Jawab `3 3` hai.

Ek galat raasta jo dekhna chahiye: bahut log odd ka test `a[i] % 2 == 1` likhte hain. Hamare example par C++ ya Java me `-7 % 2` ka jawab `-1` hai, `1` nahi, isliye `-7` chhoot jaata hai aur odd count `2` aata hai. Output `3 2` ka jod `6` bhi nahi banta. **Seekh: jab numbers negative ho sakte hain, to "odd" ko `% 2 != 0` se jaancho, kabhi `% 2 == 1` se nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har counter 0 se shuru hota hai? Haan.
- Kya zero even me gina jaata hai? Haan, `0 % 2 == 0`.
- Kya odd ka test `!= 0` hai, taaki `-7` gina jaaye? Haan.
- Kya dono jawab ka jod `n` hai? Haan, har example par.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: jab bhi koi counter badhta hai, hum dekhte hain ki kaunsa box jaancha gaya.

[[visual:even-odd-dry-run]]

### Time complexity kya hai?

Har function array par ek baar chalta hai aur har box par ek `%` karta hai, to time complexity `O(n)` hai. Do walks bhi `O(n)` hi hain.

### Space complexity kya hai?

`O(1)` extra: do counters aur ek loop index. Array khud input hai.

### Dilchasp observations

- Ek test aur uska ulta array ko do groups me baant dete hain. Unke size ka jod hamesha `n` hota hai.
- Yahi remainder wala idea kisi bhi divisor ke liye chalta hai: "3 ka multiple" yaani `a[i] % 3 == 0`, negatives se koi dikkat nahi.
- Hum dono ko do counters ke saath ek hi walk me gin sakte the. Do chhote functions har kaam ko saaf rakhte hain.

### Aam galtiyan

- Odd ko `% 2 == 1` se jaanchna, jo C++, Java aur JavaScript me negative odd numbers chhod deta hai.
- Ye sochna ki zero even nahi hai, jisse har `0` galat team me chala jaata hai.
- Even ko "`% 2 == 1` nahi" likhna, jisse `-7` even team me chala jaata hai.

### Edge cases jo hamare tests jaanchte hain

Akela `0`, akela `-1`, sirf zeros, sirf negative odd numbers, koi odd number nahi, sabse chhoti aur sabse badi values `-10^9` aur `10^9`, aur `100000` numbers ki lambi lists.

### Interview follow-ups

- "`k` se divide hone wale numbers gino." Wahi walk `a[i] % k == 0` ke saath.
- "Kya ek hi walk me kar sakte ho?" Haan: ek loop, even ke liye `if` aur odd ke liye `else`, kyunki har number dono me se theek ek hota hai.

**Reflection: counting walk utni hi achhi hai jitna uska test, isliye test par bharosa karne se pehle use zero aur ek negative number par jaancho.**
