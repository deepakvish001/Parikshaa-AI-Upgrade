## Samasya

**Har ticket number `n` (10^18 tak) ke digits jodo, aur agar wo digit sum prime hai to `LUCKY` print karo, warna `PLAIN`. Do functions use karo: `digitSum(n)` aur `isPrime(x)`.**

```text
Input                  Output
4                      LUCKY
2003                   PLAIN
10                     PLAIN
121                    LUCKY
98
```

`2003` se `2 + 0 + 0 + 3 = 5` milta hai, aur 5 prime hai. `10` se 1 milta hai, aur 1 prime nahi hai. `121` se 4 milta hai, jo `2 × 2` hai. `98` se 17 milta hai, jo prime hai.

## Samasya samjho

Turant code par mat koodo. Ye revision problem hai: dono tools hum pehle bana chuke hain. Asli kaam ye dekhna hai ki samasya ko **kaunse do tools** chahiye, aur unhe sahi kram me kaise jodna hai.

> **Note:** Interview me likhne se pehle plan bol kar batao: "pehle digit sum, phir us sum par prime test". Ye do chhote vaakya dikhate hain ki tumne samasya ko hisson me toda.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **tickets** milte hain, har line me ek number.
- Har ticket ke liye hum **digit sum** nikaalte hain, number khud nahi. Hum `n` ko kabhi prime ke liye test nahi karte.
- Hum **digit sum** ko prime ke liye test karte hain aur **ek shabd** print karte hain: `LUCKY` ya `PLAIN`.
- **1 prime nahi hai.** Statement ye bold me kehta hai, kyunki yahan sabse aam jaal yahi hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int digitSum(long long n) {
    // add the digits of n
}

bool isPrime(int x) {
    // true if x is prime
}

// in main: verdict = isPrime(digitSum(n)) ? "LUCKY" : "PLAIN"
```

Hume pata hai ki har function me kya jaata hai aur kya bahar aata hai. `digitSum` ka output hi `isPrime` ka input hai.

### Ticket numbers ke baare me sawaal

- `n` kitna bada ho sakta hai? **10^18 tak.** Ye 32-bit `int` me nahi aata (uski limit lagbhag 2.1·10^9 hai), isliye C++ me `n` ko `long long` aur Java me `long` hona chahiye. JavaScript me normal number sirf lagbhag 9·10^15 tak exact rehta hai, isliye hum `n` ko `BigInt` ki tarah padhte hain.
- Kya `n` 0 ho sakta hai? **Nahi**, `n ≥ 1`, to digit sum kam se kam 1 hai.
- Kya ticket ke andar zero ho sakte hain? **Haan**, jaise `2003`. Zero sum me kuch nahi jodta.

### Digit sum ke baare me sawaal

- Digit sum kitna bada ho sakta hai? **Zyada se zyada 162**: atharah nau se `18 × 9 = 162` banta hai. To prime test ek chhote number par chalta hai, aur sum ke liye `int` kaafi hai.
- Kya digit sum 1 ho sakta hai? **Haan**: `10`, `100`, `10^18`. Aur 1 par `PLAIN` print hona chahiye.

> **Note:** `n` ka size aur digit sum ka size bahut alag hain. Sirf `n` ko 64 bits chahiye. Sirf input ke liye nahi, har variable ke liye "ye kitna bada hai?" poochhna achhi aadat hai.

### Output ke baare me sawaal

- Har line me ek shabd, input ke kram me. Jawab hamesha hota hai.

## Hal tak pahuncho

Chalo kuch examples dekhte hain.

```text
2003  ->  sum 5   ->  LUCKY
```

**Kyun ye example?** Ye normal case hai jiske andar zero hain. Zero kuch nahi jodte, aur 5 saaf prime hai.

```text
10    ->  sum 1   ->  PLAIN
```

**Kyun ye example?** Ye niyam "1 prime nahi hai" jaanchta hai. Kai prime tests ise bhool jaate hain aur 1 ko prime kehte hain.

```text
121   ->  sum 4   ->  PLAIN
```

**Kyun ye example?** 4 ek perfect square hai, `2 × 2`. Jo prime test ek kadam pehle ruk jaata hai, wo `d * d == 4` wala `d = 2` kabhi try nahi karta, aur 4 ko prime keh deta hai.

Haath se hum pehla sample chalayenge. Uske chaar tickets me teeno jaal hain.

Kuch observations:

- `digitSum` ko **har digit** dekhna hai, zero aur pehla digit bhi.
- `isPrime` ko jo value milti hai wo zyada se zyada 162 hai, to yahan sabse dheema prime test bhi tez hai.
- Dono functions ek doosre ke baare me nahi jaante. Har ek ko alag se test kar sakte hain.

### Brute force

Sabse seedha idea: ticket ko text ki tarah lo, har character ko digit ki tarah jodo, aur phir sum `s` ke liye 2 se `s - 1` tak **har** number ko divisor ki tarah try karo.

```python
s = sum(int(ch) for ch in ticket_text)
prime = s >= 2 and all(s % d != 0 for d in range(2, s))
```

Ye sahi hai, aur `s ≤ 162` hone se tez bhi hai. Par ye seekh chhod deta hai: hume do dobara use hone wale tools chahiye, kisi bhi number ke liye `digitSum` aur pichhle chapter ke tez `d * d <= x` niyam wala `isPrime`.

### Optimal

**Tool 1: `digitSum(n)`.** `n` ka aakhri digit `n % 10` hai, aur `n / 10` use hata deta hai. Jab tak `n > 0` hai, ye dohrao:

```python
def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total
```

**Tool 2: `isPrime(x)`.** 2 se chhote numbers prime nahi hote. Phir, agar `x` ka koi divisor hai, to ek aisa bhi hai jisme `d * d <= x` ho, isliye hum sirf wahi try karte hain:

```python
def is_prime(x):
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True
```

**Dono ko jodo:** `isPrime(digitSum(n))`.

Chalo `121` ko haath se chalate hain, loop ka ek round ek baar, pehle round se:

- `total = 0`, `n = 121`. Aakhri digit `1`: `total = 1`, `n = 12`.
- Aakhri digit `2`: `total = 3`, `n = 1`.
- Aakhri digit `1`: `total = 4`, `n = 0`. Loop khatam, `digitSum` 4 lautata hai.
- `isPrime(4)`: 4, 2 se chhota nahi. `d = 2`: `2 * 2 = 4 <= 4`, aur `4 % 2 == 0`, to ye false lautata hai. Hum `PLAIN` print karte hain.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar loop ko `while d * d < x` likhte hain. `x = 4` ke liye loop kabhi nahi chalta (`4 < 4` false hai), aur function true lauta deta hai. **Seekh: jab loop ki limit "d guna d" se aati hai, to barabar wala case andar aata hai. Prime function par bharosa karne se pehle use 4, 9 aur 25 par test karo.**

> **Note:** Pehle har tool ko alag se test karo. `isPrime(1)`, `isPrime(2)`, `isPrime(4)`, `isPrime(97)` aur `digitSum(2003)` print karo. Agar paanchon tumhare haath ke jawab se milein, to unhe jodo.

## Code likho

Agar plan ho gaya, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n` 64-bit type (`long long` / `long` / `BigInt`) hai? Haan. `digitSum` ka parameter bhi, sirf `main` ka variable nahi.
- Kya `isPrime` 1 ke liye false lautata hai? Haan, `x < 2` wala check sabse pehle aata hai.
- Kya loop ki limit `d * d <= x` hai, barabar ke nishaan ke saath? Haan.
- Kya hum theek `LUCKY` ya `PLAIN` capitals me print karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam tools chunne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har ticket ka digit sum, prime test, aur print hua shabd.

[[visual:prime-tickets-dry-run]]

### Time complexity kya hai?

`digitSum` har digit ke liye ek baar chalta hai: zyada se zyada 19 kadam. `isPrime` zyada se zyada `√162 ≈ 12` kadam chalta hai. To har ticket `O(1)` hai (aur theek kahen to `O(digits ki ginti)`), aur kul Time complexity `O(t)` hai.

### Space complexity kya hai?

Logic ke liye `O(1)` extra, aur output ka text.

### Dilchasp observations

- Ek function ka output agle function ka input hai. Tools jodne ka ye sabse aam tareeka hai.
- Bada number sirf `digitSum` me maayne rakhta hai. Uske baad sab kuch chhota hai.
- 162 tak ke numbers ke liye `d * d <= x` niyam zaroorat se zyada hai, par use har baar sahi likhna hi wo aadat hai jo hume chahiye.

### Aam galtiyan

- 1 ko prime kehna (`x < 2` check nahi).
- `d * d < x` likhna, jo 4, 9, 25, 49 aur 121 ko prime keh deta hai.
- `int digitSum(int n)` likhna. Function shuru hone se pehle hi ticket 32 bits me kat jaata hai, aur koi doosra number test hota hai.
- Ticket ko JavaScript ke normal number me padhna, jisse bade tickets ke aakhri digits kho jaate hain.

### Edge cases jo hamare tests jaanchte hain

Digit sum 1 wale tickets (`1`, `10`, `10^18`), prime ke square wale digit sums (4, 9, 25, 49, 121), `2^31` se thode upar ke tickets, ek digit wale tickets, sabse bada ticket `999999999999999999`, aur ek input me 30,000 tickets.

### Interview follow-ups

- "Agar ticket me 1,000 digits hon to?" Use string ki tarah padho aur characters jodo; sum phir bhi chhota hai.
- "Agar 1 se `N` tak har ticket ka jawab dena ho to?" Tab 162 tak ke kaunse sums prime hain, ye ek baar pehle nikaal lo aur table dobara use karo.

**Reflection naye idea ko purane se jodta hai: badi samasya aksar do chhote tools hoti hai jo tumhare paas pehle se hain, aise jode hue ki ek tool ka jawab doosre tool ka sawaal bane.**
