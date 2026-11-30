## Samasya

**Har `n` ke liye `fib(n)` print karo, aur wo ginti bhi jitni calls seedha recursive `fib` use nikaalne me karta hai.**

```text
Input    Output
3        2 5
3        1 1
1        0 1
0
```

`fib(3)` `fib(2)` aur `fib(1)` ko bulata hai, aur `fib(2)` `fib(1)` aur `fib(0)` ko. Kul 5 calls, aur jawab 2. `n = 1` aur `n = 0` ke liye sirf pehli call hoti hai, jo base case hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code se pehle poochho. "Kya pehli call ginti me aati hai?" aur "kya base-case wali calls ginti me aati hain?" yahan poora jawab tay karte hain, aur dono ka jawab **haan** hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **sawaal** milte hain, har line me ek `n`.
- Har ek ke liye hum **do numbers** print karte hain: `fib(n)` aur **calls ki ginti**.
- Call ki ginti **har us baar hoti hai jab `fib` chalna shuru karta hai**: pehli call, andar ki calls aur base cases. Ye zaroori hai.
- Counter **har sawaal** ke liye phir se 0 se shuru hona chahiye.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long calls = 0;

long long fib(int n) {
    // count this call
    // base case: n <= 1
    // recursive case: fib(n - 1) + fib(n - 2)
}
```

Recursion hume lesson se pata hai. Naya hissa sahi tarah se ginna hai.

### Input ke baare me sawaal

- Kya `n` 0 ho sakta hai? **Haan.** `fib(0) = 0`, aur isme 1 call lagti hai.
- `n` kitna bada ho sakta hai? **30.**
- Kitne sawaal? **Zyada se zyada 10.**

### Output ke baare me sawaal

- `fib(30)` kitna bada hai? **832040**, ye `int` me aa jaata hai.
- `n = 30` ke liye kitni calls? **2692537**, lagbhag 2.7 million. Ye bhi `int` me aata hai, par surakshit rehne ke liye hum 64-bit lete hain.
- Stack kitna gehra jaata hai? **Zyada se zyada 30 frames**, kyunki har call ek baar me zyada se zyada ek level neeche jaati hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
0   ->  0 1
```

**Kyun ye example?** Sabse chhota input. Sirf pehli call chalti hai, aur wo base case hai. Jo code base cases ginna bhool jaata hai wo yahan 0 calls print karta hai.

```text
4   ->  3 9
```

**Kyun ye example?** Itna chhota ki poora tree kaagaz par ban jaaye: `fib(4)` `fib(3)` aur `fib(2)` ko bulata hai, aur tree me 9 dabbe hain.

```text
29  ->  514229 1664079
```

**Kyun ye example?** Ye dikhata hai ki ginti kitni tezi se badhti hai: `n` 25 se badha aur calls 9 se badh kar dedh million se zyada ho gayi.

Haath se chalane ke liye hum `n = 3` lenge.

Kuch observations:

- Har call ya to base case hai (tree ka **leaf**) ya theek **do** calls karti hai.
- `calls(n) = 1 + calls(n - 1) + calls(n - 2)`: ek is call ke liye, aur do chhoti calls ke andar ki saari calls.
- Ginti lagbhag Fibonacci numbers ki tarah hi badhti hai: asal me `calls(n) = 2 · fib(n + 1) - 1`.

### Brute force

Seedha idea hai ki ginti ki recursion ko apna alag function bana do:

```python
def count_calls(n):
    if n <= 1:
        return 1
    return 1 + count_calls(n - 1) + count_calls(n - 2)
```

Ye sahi hai, par ye wahi bada tree doosri baar chalata hai, sirf use ginne ke liye. `fib` aur `count_calls` dono ke saath har sawaal dugna kaam karta hai.

### Optimal

Chalo nikaalte **waqt hi** ginte hain. Global counter `calls` `fib` ki bilkul shuruaat me, base case check se pehle, 1 badhta hai. Tab har call theek ek baar gini jaati hai, chahe wo kisi bhi tarah ki ho.

```python
def fib(n):
    global calls
    calls += 1
    if n <= 1:
        return n
    total = fib(n - 1) + fib(n - 2)
    return total
```

**Base case** `n <= 1` `n` lautata hai, to `fib(0) = 0` aur `fib(1) = 1`. **Recursive case** **leap of faith** use karta hai: bharosa karo ki `fib(n - 1)` aur `fib(n - 2)` sahi values lautate hain aur apni calls khud ginte hain. Hum bas unhe jodte hain, aur counter me pehle se sab kuch hai.

Chalo `n = 3` par haath se chalate hain, pehli call se shuru karke:

```text
fib(3)            calls = 1
  fib(2)          calls = 2
    fib(1) -> 1   calls = 3
    fib(0) -> 0   calls = 4
  fib(2) returns 1
  fib(1) -> 1     calls = 5
fib(3) returns 2
```

- `fib(3)` khud ko ginta hai (1) aur `fib(2)` ko bulata hai.
- `fib(2)` khud ko ginta hai (2) aur `fib(1)` ko bulata hai, jo ginta hai (3) aur 1 lautata hai, phir `fib(0)` ko, jo ginta hai (4) aur 0 lautata hai.
- `fib(2)` 1 lautata hai. Ab `fib(3)` `fib(1)` ko bulata hai, jo ginta hai (5) aur 1 lautata hai.
- `fib(3)` 1 + 1 = 2 lautata hai. Hum `2 5` print karte hain.

> **Note:** Yahan stack kabhi 3 frames se zyada gehra nahi hua, par calls 5 hui. Gehraai aur calls ki ginti alag cheezein hain. Gehraai `n` hai; calls lagbhag `1.6^n` hain.

Ek galat raasta jo dekhna chahiye: sirf tab gino jab call base case tak pahunche. `n = 3` ke liye isse 3 aata hai, 5 nahi, kyunki andar ki do calls `fib(3)` aur `fib(2)` kabhi gini hi nahi gayi. **Seekh: counter function ki pehli line par rakho, kisi bhi `if` se pehle, taaki koi bhi call use chhod na sake.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `calls` base case check se pehle badhta hai? Haan, pehli line par.
- Kya har sawaal se pehle `calls` 0 hota hai? Haan, `main` me.
- Kya `fib(0)` 0 lautata hai, 1 nahi? Haan, `return n`.
- Kya counter 64-bit number hai? Haan, `long long` / `long`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye tay karna tha ki call kise kehte hain.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: `fib(3)` ki paanch calls, phir `n = 1` aur `n = 0` ki ek-ek call.

[[visual:fibonacci-calls-count-dry-run]]

### Time complexity kya hai?

Ek sawaal `calls(n)` calls karta hai, har ek me `O(1)` kaam, yaani lagbhag `1.6^n`. `n = 30` ke liye ye 2.7 million hai, to time complexity har sawaal ke liye `O(1.6^n)` hai: 30 ke liye theek, 60 ke liye bilkul nahi.

### Space complexity kya hai?

Stack me zyada se zyada `n` frames hote hain, to `O(n)`. Tree bahut bada hai, par kisi bhi pal uska sirf ek raasta stack par hota hai.

### Dilchasp observations

- `calls(n) = 2 · fib(n + 1) - 1`. Tree me `fib(n + 1)` leaves hain aur andar ki calls unse ek kam.
- `fib(n)` ke andar `fib(n - 2)` do baar nikalta hai, `fib(n - 3)` teen baar, aur aise hi aage. Yahi dohraaya gaya kaam poora kharch hai.
- Do-variable loop `fib(30)` ko 2.7 million calls ki jagah 30 kadamon me nikaal deta hai. S6 me memoization recursion ke liye yahi karta hai.

### Aam galtiyan

- Sirf base-case wali calls (leaves) ginna.
- `fib(0) = 1`: har jawab ek jagah khisak jaata hai.
- Sawaalon ke beech `calls` reset karna bhoolna, to doosre jawab me pehle wale ki calls bhi jud jaati hain.

### Edge cases jo hamare tests jaanchte hain

`n = 0` aur `n = 1` (ek-ek call), `n = 2` (andar ki calls wala pehla tree), ek hi `n` kai baar poochha gaya (reset bhoolne ko pakadne ke liye), aur `n = 30` wale dus sawaal, sabse badi ginti.

### Interview follow-ups

- "`n = 50` ke liye kitni calls?" Lagbhag 4 · 10^10: chalane ke liye bahut zyada, par formula `2 · fib(51) - 1` turant jawab deta hai.
- "`fib(n)` ke andar `fib(1)` kitni baar call hota hai?" `n ≥ 1` ke liye theek `fib(n)` baar.

**Reflection naye idea ko purane se jodta hai: pehli line par rakha counter lesson ke recursion tree ko tasveer se ek number bana deta hai jo hum print kar sakte hain, aur wo number dikhata hai ki loop kyun jeetta hai.**
