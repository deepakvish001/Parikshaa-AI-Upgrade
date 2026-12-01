## Samasya

**Har jersey number `x` team `x % k` me jaata hai. Ek function `groupByRemainder(v, k)` likho jo `k` nayi lists lautaye, har team ki ek, aane ke kram me, aur har team print karo, khaali wali bhi.**

```text
Input                 Output
7 3                   0: 12 9 15
12 7 4 9 1 8 15       1: 7 4 1
                      2: 8
```

`12 % 3`, `9 % 3` aur `15 % 3` sab 0 hain, isliye team 0 `12 9 15` hai. `7`, `4` aur `1` ka remainder 1 bachta hai. Sirf `8` ka 2 bachta hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Khaali group ke liye kya print karun?" aisa sawaal hai jo bahut log bhool jaate hain, aur aksar hidden tests wahi hote hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` jersey numbers aur teams ki ginti `k` milti hai.
- `x` ki team **remainder `x % k`** hai. Teams `0` se `k - 1` tak hain: yaani **`k` teams**, `k - 1` nahi.
- Team ke andar **aane ka kram** bana rehta hai.
- Hum **saari `k` lines** print karte hain, team 0 se upar. Khaali team `r: -` print karti hai.

Koi logic likhne se pehle function ka dhaancha ye hai:

```cpp
vector<vector<long long>> groupByRemainder(const vector<long long>& v, int k) {
    vector<vector<long long>> groups(k);
    // put each x into groups[x % k]
    return groups;
}
```

Jawab ek **lists ki list** hai. Bahar wali list ka size pata hai, `k`. Har andar wali list khaali shuru hoti hai aur badhti hai, aur jab tak har student na dekh lo, uska size nahi pata.

### Numbers ke baare me sawaal

- Kya jersey number 0 ho sakta hai? **Haan.** `0 % k` 0 hai, isliye wo team 0 me jaata hai.
- Kya negative ho sakta hai? **Nahi.** Ye maayne rakhta hai: C++ aur Java me `-7 % 3` `-1` hai, jo koi team nahi.
- Kitna bada? **10^9 tak.** Ye `int` me aa jaata hai, par aadat ke liye hum `long long` / `long` lete hain.

### k ke baare me sawaal

- Kya `k` 1 ho sakta hai? **Haan.** Har remainder 0 hai, isliye sab team 0 me hain.
- Kya `k` har jersey number se bada ho sakta hai? **Haan.** Tab `x % k` bas `x` hai, aur kai teams khaali hoti hain.

> **Note:** Chhote `k` ke liye remainders ki list likhna unhe ginne ka sabse tez tareeka hai. `k = 3` ke liye: 0, 1, 2. Teen values. Sabse badi `k - 1` hai, par ginti `k` hai.

### Output ke baare me sawaal

- Theek `k` lines, team ke kram me. Values single spaces ke saath.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
k = 3:   12 7 4 9 1 8 15   ->   0: 12 9 15 / 1: 7 4 1 / 2: 8
```

**Kyun ye example?** Har team me koi hai, aur teams mile-jule kram me bharti hain, to hum dekh sakte hain ki team ke andar kram aane ka kram hai.

```text
k = 5:   10 3 25   ->   0: 10 25 / 1: - / 2: - / 3: 3 / 4: -
```

**Kyun ye example?** Paanch me se teen teams khaali hain, aakhri team `k - 1` bhi. Ye `-` wali lines aur bahar wali list ka size dono jaanchta hai.

```text
k = 1:   3 0 7 7   ->   0: 3 0 7 7
```

**Kyun ye example?** Ek team ho to jawab input ki copy hai. Isme ek 0 aur ek repeat bhi hai.

Haath se chalane ke liye hum pehla example lenge.

Kuch observations:

- Student ki team sirf `x` aur `k` par tiki hai, doosre students par nahi.
- Har student **theek ek** team me jaata hai.
- Teams ke size jodo to `n` aata hai.

### Brute force

Seedha idea: har team `r` ke liye poora input padho aur `x % k == r` wale students uthao.

```python
for r in range(k):
    picked = [str(x) for x in v if x % k == r]
    print(str(r) + ": " + (" ".join(picked) if picked else "-"))
```

Ye sahi hai, par ye saare `n` numbers `k` baar padhta hai. `n = 50000` aur `k = 1000` par ye paanch crore checks hain, zaroorat se bahut zyada kaam.

### Optimal

Chalo input par ek baar chalte hain aur har student ko seedha sahi list me daalte hain. Pehle `k` khaali lists banate hain. `12 7 4 9 1 8 15`, `k = 3` par haath se, index 0 se:

- `i = 0`, `x = 12`. `12 % 3 = 0`. groups[0] = `12`.
- `i = 1`, `x = 7`. `7 % 3 = 1`. groups[1] = `7`.
- `i = 2`, `x = 4`. `4 % 3 = 1`. groups[1] = `7 4`.
- `i = 3`, `x = 9`. `9 % 3 = 0`. groups[0] = `12 9`.
- `i = 4`, `x = 1`. groups[1] = `7 4 1`. `i = 5`, `x = 8`. `8 % 3 = 2`. groups[2] = `8`.
- `i = 6`, `x = 15`. groups[0] = `12 9 15`.

```python
def group_by_remainder(v, k):
    groups = [[] for _ in range(k)]
    for i in range(len(v)):
        x = v[i]
        r = x % k
        groups[r].append(x)
    return groups
```

Ek galat raasta jo dekhna chahiye: "remainders `k - 1` tak jaate hain, to mujhe `k - 1` lists chahiye". Java me ye `for (int r = 0; r < k - 1; r++) groups.add(new ArrayList<>());` hai. Pehle example me sirf lists 0 aur 1 bani hain, aur `8` ke liye `groups.get(2)` `IndexOutOfBoundsException` phenkta hai. **Seekh: sabse bada index `k - 1` hai, isliye size `k` hai. Values gino, sabse badi value nahi.**

> **Note:** C++ ki ek chhupi fisalan hai `&` ke bina helper `void addTo(vector<vector<long long>> groups, ...)`. Ye ek copy me push karta hai, call ke ant me copy mar jaati hai, aur har team `-` print karti hai. Caller ki list badalni ho to use reference se bhejo.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Kuch sanity checks:

- Kya bahar wali list me `k` lists hain? Haan, C++ me `groups(k)`, Java me `add` ke `k` calls.
- Kya hum khud `groups[x % k]` me push karte hain, copy me nahi? Haan.
- Kya print loop `r = 0` se `k - 1` tak chalta hai, aur khaali team ke liye `-` print karta hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: har student, remainder, aur badhti hui team.

[[visual:group-remainder-dry-run]]

### Time complexity kya hai?

Har student par ek `%` aur ek push, aur print karne ko `k` lines, isliye Time complexity `O(n + k)` hai.

### Space complexity kya hai?

`O(n + k)`: `k` lists me kul `n` values hain.

### Dilchasp observations

- Jab groups pata hon par unke size nahi, tab lists ki list sabse sahi shakal hai.
- Remainder ek index hai, jaise frequency array me value index thi. Yahan har box me ginti ki jagah poori list hai.
- Lists ke size remainders ka frequency array hain.

### Aam galtiyan

- `k - 1` lists banana.
- Sirf bhari hui teams print karna.
- Lists ko helper me value se bhejna.
- Negative numbers par `%` lagana (yahan mumkin nahi, par doosri jagah idea tod deta hai).

### Hamare tests kaunse edge cases jaanchte hain

`k = 1`, ek student ke saath `k = 1000`, har value team 0 me, har value aakhri team me, zeros, kai khaali teams, aur 50,000 students.

### Interview follow-ups

- "Agar jersey numbers negative ho sakte to?" 0 se `k - 1` ka remainder paane ke liye `((x % k) + k) % k` lo.
- "Kya ise ek flat array se, bina lists ki list ke, kar sakte ho?" Haan: pehle har team gino, phir har team ko ek bade array ka apna hissa do. Hamara C solution theek yahi karta hai.

**Reflection naye idea ko purane se jodta hai: remainder se grouping ek frequency array hai jiske boxes me ginti ki jagah lists hain.**
