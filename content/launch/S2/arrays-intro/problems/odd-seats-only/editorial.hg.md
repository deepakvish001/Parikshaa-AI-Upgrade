## Samasya

**Seats 1 se gine jaate hain, boxes 0 se. Seats 1, 3, 5, ... ke roll numbers ka naya array lautao, jo boxes 0, 2, 4, ... hain, aur iske liye function `oddSeats(a)` ke andar 2 ki chhalaang wala loop chalao.**

```text
Input                                          Output
10                                             4417 8820 7701 3398 5274
4417 2093 8820 1356 7701 6045 3398 9162 5274 1180
```

Seat 1 (box `0`) me `4417` hai, seat 3 (box `2`) me `8820`, aur aise hi seat 9 (box `8`) tak, jisme `5274` hai. Seat 10 even hai, isliye `1180` print nahi hota.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan asli sawaal ginti ka hai: "seat 1 box 0 hai ya box 1?"

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` aur phir `n` **roll numbers** milte hain, seat 1 pehle.
- Hume **odd seats** chahiye: seat 1, 3, 5, .... Seats **story numbers hain jo 1 se shuru hote hain**.
- Seat `s` **box `s - 1`** me rehti hai. To odd seats **even boxes** `0, 2, 4, ...` hain. Yahi hissa galat hona aasan hai.
- Hum size `(n + 1) / 2` ka **naya array lautate hain**. Print harness karta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> oddSeats(const vector<int>& a) {
    int n = a.size();
    vector<int> res((n + 1) / 2);
    // copy boxes 0, 2, 4, ... of a into res
    return res;
}
```

Loop abhi nahi pata. Par uska size pata hai: har odd seat ke liye `res` ka ek box.

### Row ke baare me sawaal

- Kya row khaali ho sakti hai? **Nahi**. Kam se kam 1 seat hai.
- Kitni lambi ho sakti hai? **10^5 seats tak.**
- Kya `n` odd ho sakta hai? **Haan**. Tab aakhri seat, seat `n`, bhi odd hai aur print honi chahiye.
- Kya `n` even ho sakta hai? **Haan**. Tab aakhri seat even hai, aur hamara aakhri print hone wala box `n - 2` hai.

### Roll numbers ke baare me sawaal

- Range kya hai? **1 se 10^6 tak.** Seedha `int` kaafi hai.
- Kya do barabar ho sakte hain? **Haan**. Hum seat se print karte hain, to dohraav theek hai.

> **Note:** "Kitne jawab hain?" ye sawaal har us problem me achha hai jo naya array banati hai. Yahan ye `(n + 1) / 2` hai: `n = 10` par `5`, `n = 5` par `3`, `n = 1` par `1`.

### Output ke baare me sawaal

- Ek line, single spaces, seat ke kram me. Print harness karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 10: 4417 2093 8820 1356 7701 6045 3398 9162 5274 1180  ->  4417 8820 7701 3398 5274
```

**Kyun ye example?** Even row. Aakhri seat even hai, to loop ko box `10` se pehle rukna hai, jo hota hi nahi.

```text
n = 5: 1000000 3 1 8 1000000  ->  1000000 1 1000000
```

**Kyun ye example?** Odd row. Aakhri seat, seat 5, odd hai aur shaamil honi chahiye. Isme dohraav bhi hai.

```text
n = 1: 7  ->  7
```

**Kyun ye example?** Sabse chhoti row. Seat 1 odd hai, isliye jawab kabhi khaali nahi hota.

Haath se chalane ke liye hum pehla example lenge, kyunki iske aakhir me jaal hai.

Kuch observations:

- Seat `s` aur box `i` `i = s - 1` se jude hain. Odd `s` matlab even `i`.
- Jo boxes chahiye wo `0` se shuru hote hain aur `2` se badhte hain.
- Odd seats ki ginti `(n + 1) / 2` hai, neeche round karke.

### Brute force

Sabse seedha idea: har seat par ek seat counter ke saath chalo jo `1` se shuru ho, aur jab seat number odd ho to roll number rakh lo.

```python
seat = 1
for r in rolls:
    if seat % 2 == 1:
        picked.append(r)
    seat += 1
```

Ye sahi hai. Par ye har seat par jaata hai, un par bhi jinhe hum phenk dete hain, aur box index ke saath ek doosra counter chahiye. Hum seedhe chahiye wale boxes par kood sakte hain.

### Optimal

Hum lesson wala "har doosra box" loop lete hain: `i = 0` se shuru karo, jab tak `i < n` chalo, aur kadam `i += 2`. Ek doosra index `j` `res` ko ek-ek box bharta hai.

```python
def odd_seats(a):
    n = len(a)
    res = [0] * ((n + 1) // 2)
    j = 0
    for i in range(0, n, 2):
        res[j] = a[i]
        j += 1
    return res
```

C++ aur Java me loop `for (int i = 0; i < n; i += 2)` hai. Chalo pehle example par haath se chalate hain, jahan `n = 10`, index 0 se shuru karke:

- `i = 0`, `j = 0`: `res[0] = a[0] = 4417` (seat 1).
- `i = 2`, `j = 1`: `res[1] = a[2] = 8820` (seat 3).
- `i = 4`, `j = 2`: `res[2] = a[4] = 7701` (seat 5).
- `i = 6`, `j = 3`: `res[3] = a[6] = 3398` (seat 7).
- `i = 8`, `j = 4`: `res[4] = a[8] = 5274` (seat 9). Ab `i = 10`, aur `10 < 10` false hai, to loop ruk jaata hai.

Jawab `4417 8820 7701 3398 5274` hai, paanch numbers, jo `(10 + 1) / 2 = 5` hai.

Ek galat raasta jo dekhna chahiye: "odd seats, to odd indexes", aur loop `i = 1` se shuru hota hai. Hamare example par ye `2093 1356 6045 9162 1180` print karta hai, yaani **even** seats. Doosri galti hai `i <= n`: `n = 10` par loop `i = 10` tak pahunchta hai aur `a[10]` padhta hai, jo box hai hi nahi. **Seekh: pehle story number ko box number me badlo (`i = s - 1`), aur uske baad hi loop likho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `i` `0` se shuru hota hai, `1` se nahi? Haan.
- Kya condition `i < n` hai, `i <= n` nahi? Haan.
- Kya `i` `2` se aur `j` `1` se badhta hai? Haan.
- Kya `res` ka size `(n + 1) / 2` hai, taaki odd `n` apni aakhri seat rakhe? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `a` ka kaunsa box chuna gaya aur wo `res` me kahan gaya.

[[visual:odd-seats-dry-run]]

### Time complexity kya hai?

Loop `(n + 1) / 2` baar chalta hai, aur har kadam ek copy hai, to time complexity `O(n)` hai. Input padhna bhi `O(n)` hai.

### Space complexity kya hai?

`res` ke liye `O(n)` extra, `a` ka lagbhag aadha.

### Dilchasp observations

- Story ka "odd" code me "even" hai. Seats aur boxes ke beech ka `- 1` parity ulat deta hai.
- Loop ka kadam `1` hi ho, zaroori nahi. `i += 2` theek wahi boxes dekhta hai jo chahiye, aur kuch nahi.
- Size `(n + 1) / 2` aur loop `i < n` aapas me milte hain: dono odd seats ginte hain, odd aur even `n` dono ke liye.

### Aam galtiyan

- `i = 1` se shuru karna, jo even seats chunta hai.
- `i <= n` lagana, jo even `n` par box `n` padhta hai. Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai.
- `res` ka size `n / 2` rakhna, jisse odd `n` par aakhri seat chhoot jaati hai.

### Edge cases jo hamare tests jaanchte hain

1 seat ki row, 2 seats, 3 aur 4 seats, odd aur even lambai ki lambi rows, har roll number barabar, aur sabse bada roll number `1000000`.

### Interview follow-ups

- "Ab even seats print karo." Is baar `i = 1` se shuru karo, jo theek pehle wala bug hai.
- "Seat 1 se shuru karke har teesri seat print karo." `i = 0` se shuru karo aur kadam `i += 3`; ginti `(n + 2) / 3` hai.

**Reflection naye idea ko purane se jodta hai: kadam wala loop wahi normal loop hai, aur nayi soch bas itni hai ki wo kahan shuru hota hai aur kahan rukta hai.**
