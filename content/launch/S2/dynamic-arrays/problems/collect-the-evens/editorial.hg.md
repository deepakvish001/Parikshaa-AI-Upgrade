## Samasya

**Hume `n` scores milte hain, kuch negative bhi. Ek function likho jo sirf even scores ki nayi list unke kram me lautaye. Us list ka size aur list print karo.**

```text
Input                Output
6                    3
14 -7 0 9 -20 33     14 0 -20
```

`14`, `0` aur `-20` even hain. `-7`, `9` aur `33` odd hain aur bahar rehte hain. Even scores throws ka kram rakhte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya value negative ho sakti hai?" chhota sawaal lagta hai, par yahan yahi tay karta hai ki sabse aam even/odd test sahi hai ya galat.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` **scores** milte hain, ek list.
- Hum **sirf even** rakhte hain, **usi kram** me.
- Function ek **nayi list** lautata hai. Ye `v` ko **badalta nahi**.
- Hum **do lines** print karte hain: nayi list ka size, phir list.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<long long> collectEvens(const vector<long long>& v) {
    // return a NEW list with the even values of v
}
```

`const &` do baatein kehta hai: `v` ki koi copy nahi banti, aur function vaada karta hai ki use badlega nahi. Andar ka code abhi nahi pata, par ye pata hai ki jawab ek list hai jiska size sirf aakhir me pata chalta hai.

### Scores ke baare me sawaal

- Kya score negative ho sakta hai? **Haan.**
- Kya score zero ho sakta hai? **Haan**, aur zero **even** hai.
- Kitne scores? **1 se 10^5 tak.**
- Kitne bade? **-10^9 se 10^9 tak**, isliye C++ me `long long` aur Java me `long`.
- Kya scores dohra sakte hain? **Haan**, aur har copy rakhi jaati hai.

> **Note:** Kya `-4` even hai? Haan: `-4 = 2 × (-2)`, kuch nahi bachta. Kya `-7` even hai? Nahi. Even aur odd negative numbers par bhi waise hi kaam karte hain. Sirf `%` ka sign mushkil hai, jaisa hum dekhenge.

### Output ke baare me sawaal

- Kitne even scores ho sakte hain? **0 se `n` tak.**
- 0 even scores par line 1 `0` hai aur line 2 **khaali** hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
14 -7 0 9 -20 33   ->  3 / 14 0 -20
```

**Kyun ye example?** Isme dono sign hain, ek zero hai, aur even values ke beech odd values hain. Itna chhota hai ki haath se chala sakein.

```text
3 -5 7 -1   ->  0 / (empty line)
```

**Kyun ye example?** Koi value even nahi, to jawab khaali list hai. Isme negative odd values bhi hain, jo asli jaal hain.

```text
2 4 6 8 10   ->  5 / 2 4 6 8 10
```

**Kyun ye example?** Har value even hai, to nayi list poori copy hai. Ye jaanchta hai ki hum galti se kuch chhod to nahi rahe.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Hume **har** score ek baar dekhna hai. Even score kahin bhi ho sakta hai.
- Jawab ka size aakhir tak **pata nahi**, isliye badhti hui list theek baithti hai.
- Kram aasan hai: agar box 0 se upar chalo aur ant me jodo, to kram apne aap bana rehta hai.

### Brute force

Ek pehla idea jo `%` se poori tarah bachta hai: aakhri digit dekho. Number even hai jab uska aakhri digit 0, 2, 4, 6 ya 8 ho, sign kuch bhi ho.

```python
picked = [t for t in words if t[-1] in "02468"]
```

Ye sahi hai, aur negative wale jaal se bhi bach jaata hai. Par ye numbers par nahi, text par kaam karta hai, aur asli hunar ka abhyaas nahi karata: ek function jo list banaye aur lautaye.

### Optimal

Chalo list function ke andar banate hain. Ek **khaali** list se shuru karo, `v` par chalo, aur har even value ko `push_back` / `add` karo:

```cpp
vector<long long> evens;
for (int i = 0; i < (int)v.size(); i++) {
    long long x = v[i];
    if (x % 2 != 0) continue;
    evens.push_back(x);
}
return evens;
```

Test hai **`x % 2 != 0` matlab odd**. Ye har sign ke liye surakshit hai, kyunki odd number `1` ya `-1` chhodta hai, aur dono "0 nahi" hain.

Chalo `14 -7 0 9 -20 33` par haath se chalate hain, box 0 se shuru karke:

- `i = 0`: `x = 14`, `14 % 2 = 0`, even. `evens = [14]`.
- `i = 1`: `x = -7`, odd, chhodo.
- `i = 2`: `x = 0`, even. `evens = [14, 0]`.
- `i = 3`: `x = 9`, odd, chhodo.
- `i = 4`: `x = -20`, even. `evens = [14, 0, -20]`.
- `i = 5`: `x = 33`, odd, chhodo. Loop khatam aur hum size `3` ki list lautate hain.

> **Note:** C++ aur Java me `%` baayen number ka sign rakhta hai: `-7 % 2` `-1` hai. Python me `-7 % 2` `1` hai. To `x % 2 == 1` Python me odd values par chalta hai par C++ aur Java me negative odd values par **fail** hota hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar likhte hain "`x % 2 == 1` ho to chhodo". C++ me `-7` par `-7 % 2 == -1`, to `-7` **nahi** chhoota aur `evens` me pahunch jaata hai. **Seekh: jab value negative ho sakti hai, to remainder ki tulna 0 se karo, 1 se nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya function **nayi** list lautata hai aur `v` ko nahi chhoota? Haan.
- Kya even test negative values ke liye surakshit hai? Haan: `x % 2 != 0` matlab odd.
- Kya zero rakha jaata hai? Haan: `0 % 2` `0` hai.
- Kya khaali jawab surakshit hai? Haan: list khaali rehti hai aur line 2 khaali hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par function ko kadam-kadam chalte dekhte hain: har score, chhoda gaya ya joda gaya.

[[visual:collect-evens-dry-run]]

### Time complexity kya hai?

`n` scores par ek pass, har ek par `O(1)` kaam, to time complexity `O(n)` hai.

### Space complexity kya hai?

Sabse bure case me `O(n)` extra, jab har score even ho aur nayi list `v` jitni lambi ho.

### Dilchasp observations

- List lautana fixed array bharne aur ginti lautane se saaf hai: list apna size khud saath rakhti hai.
- C++ me `v` ko `const &` se bhejne se 10^5 tak values ki copy bachti hai aur vaada hota hai ki `v` nahi badlega.
- Kram muft me mila: aage chalo, ant me jodo.

### Aam galtiyan

- C++ ya Java me odd test ke liye `x % 2 == 1`. Negative odd values nikal jaati hain.
- Test ulta kar dena aur odd values lautana.
- Jab nayi list maangi gayi ho tab `v` ko hi badalna (usme se odd values hatana).
- Bhool jaana ki `0` even hai.

### Edge cases jo hamare tests jaanchte hain

Koi even score nahi, har score even, har score negative aur odd, zeros, zero ke aar-paar chalti values, dohraav, sabse badi aur sabse chhoti values, aur 10^5 tak scores wale lambe inputs.

### Interview follow-ups

- "Kya ek hi pass me odd values bhi lauta sakte ho?" Haan: do lists, aur har value theek ek me jaati hai.
- "Agar extra memory na le sako to?" Even values ko `v` ke aage le aao aur use chhota karo: isse `v` badalta hai, to pehle ye bata do.

**Reflection naye idea ko purane se jodta hai: list me filter karna wahi ginti wala loop hai jo hum jaante hain, bas `count++` ki jagah `push_back`.**
