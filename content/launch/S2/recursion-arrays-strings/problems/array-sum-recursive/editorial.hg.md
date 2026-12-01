## Samasya

**`n` cash-book entries di hain (positive, negative ya zero). Unka total print karo, ek recursive function `sumFrom(a, i)` se jo `a[i]` ko uske baad wali har cheez ke total me jodta hai.**

```text
Input                  Output
5                      310
120 -45 300 -75 10
```

`120 - 45 + 300 - 75 + 10 = 310`. Aane wala aur jaane wala paisa ek doosre ko kuch had tak kaat dete hain, aur 310 rupees bachte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Sum ke liye do sawaal sabse zaroori hain: "kya values negative ho sakti hain?" aur "total kitna bada ho sakta hai?". Doosra sawaal data type tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` entries ka **ek array** ek line me milta hai.
- Hum **ek number print karte hain: total**.
- Hume `sumFrom(a, i)` **recursively** likhna hai, **ek index** `i` ke saath jo batata hai ki array ka baaki hissa kahan se shuru hota hai.
- Array **reference se** jaata hai. Agli call ke liye hum kabhi chhoti copy nahi banate.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
long long sumFrom(const vector<long long>& a, int i) {
    // base case: nothing left
    // recursive case: a[i] plus the total of the rest
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (array aur ek index), bahar kya aata hai (ek total), aur pehli call `sumFrom(a, 0)` hai.

### Array ke baare me sawaal

- Kya array khaali ho sakta hai? **Nahi.** `n ≥ 1`.
- Kitna lamba ho sakta hai? **5000**, to recursion zyada se zyada 5001 calls gehri hai.
- Kya entry negative ho sakti hai? **Haan.** Jaane wala paisa negative hai.
- Kya entry zero ho sakti hai? **Haan.**

### Total ke baare me sawaal

- Total kitna bada ho sakta hai? **`5000 · 10^9 = 5 · 10^12` tak**, aur `-5 · 10^12` jitna chhota.
- Kya ye 32-bit `int` me aata hai? **Nahi.** Teen entries `10^9` ki hi `2^31 - 1` ke paar chali jaati hain. Hum C++ me `long long` aur Java me `long` lete hain.

> **Note:** Har entry `int` me aa jaati hai, par total nahi aata. "Har input fit hota hai" ka matlab "har jawab fit hota hai" nahi hai. Jawab ki range ke baare me bhi hamesha poochho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
1
7        ->  7
```

**Kyun ye example?** Ye sabse chhota array hai. Sirf ek call kuch jodti hai: `sumFrom(a, 0) = 7 + sumFrom(a, 1)`, aur `sumFrom(a, 1)` ko 0 hona chahiye.

```text
3
1 2 1000 ->  1003
```

**Kyun ye example?** Sabse badi value **aakhri** hai. Jo base case ek kadam pehle ruk jaata hai wo 3 deta hai, jo 1003 se bahut door hai, to galti turant dikh jaati hai.

```text
5
120 -45 300 -75 10  ->  310
```

**Kyun ye example?** Isme aane aur jaane wala dono paisa hai, ye haath se chalane laayak chhota hai, aur wapas aate waqt hisson ke totals ka sign badalta hai. Hum ise haath se chalane ke liye lenge.

Kuch observations:

- `a[i ..]` ka total = `a[i]` + `a[i + 1 ..]` ka total. Bada sawaal thode chhote sawaal se banta hai.
- Har call `i` ko ek kadam right le jaati hai, to calls hamesha `i == n` tak pahunchti hain.
- Jab `i == n`, hissa **khaali** hai, aur khaali hissa 0 jodta hai.

### Brute force

Sabse seedha idea ek loop hai, bilkul arrays chapter jaisa:

```python
total = 0
for x in a:
    total += x
```

Ye sahi hai aur `O(n)` hai. Contest code me tum yahi likhoge. Par ye problem recursive roop ki practice hai, aur yahi "index aur baaki hissa" wala idea palindrome, fast power aur aage trees tak kaam aayega. To chalo ise banate hain.

### Optimal

Hum **leap of faith** lagate hain. Maan lo `sumFrom(a, i + 1)` pehle se `a[i + 1 ..]` ka total lautata hai. To `sumFrom(a, i)` ko bas `a[i]` jodna hai:

```python
def sum_from(a, i):
    if i == len(a):
        return 0
    rest = sum_from(a, i + 1)
    return a[i] + rest
```

**Base case** `i == n` hai: kuch nahi bacha, 0 lautao. **Recursive case** `i + 1` wali call par bharosa karta hai aur ek value jodta hai. Hum poori chain dimaag me nahi chalate; bas ye jaanchte hain ki ek kadam sahi hai aur base case sahi hai.

Chalo ise `120 -45 300 -75 10` par haath se chalate hain, pehli call se shuru karke:

```text
sumFrom(a, 0) waits for sumFrom(a, 1)            returns 120 + 190 = 310
  sumFrom(a, 1) waits for sumFrom(a, 2)          returns -45 + 235 = 190
    sumFrom(a, 2) waits for sumFrom(a, 3)        returns 300 + -65 = 235
      sumFrom(a, 3) waits for sumFrom(a, 4)      returns -75 + 10 = -65
        sumFrom(a, 4) waits for sumFrom(a, 5)    returns 10 + 0 = 10
          sumFrom(a, 5): base case               returns 0
```

- `sumFrom(a, 5)` base case hai aur 0 lautata hai.
- `sumFrom(a, 4)` ko `rest = 0` milta hai aur ye 10 lautata hai.
- `sumFrom(a, 3)` ko `rest = 10` milta hai aur ye -65 lautata hai.
- `sumFrom(a, 2)` ko `rest = -65` milta hai aur ye 235 lautata hai.
- `sumFrom(a, 1)` ko `rest = 235` milta hai aur ye 190 lautata hai.
- `sumFrom(a, 0)` ko `rest = 190` milta hai aur ye 310 lautata hai. Hum 310 print karte hain.

> **Note:** In 6 calls me se kisi me bhi array copy nahi hota. Har frame me sirf usi array ka reference aur apna `i` hota hai. Jo version khud ko `a[1:]` par bulata hai wo 4, phir 3, phir 2 values copy karega: kul lagbhag `n²/2` values, jo 5000 entries ke liye 12.5 million copies hain.

Ek galat raasta jo dekhna chahiye: bahut log base case `if i == n - 1: return 0` likhte hain, kyunki "aakhri index `n - 1` hai". Ye natural lagta hai, par ye kehta hai ki aakhri index se **shuru** hone wala hissa khaali hai. Wo khaali nahi hai: usme `a[n - 1]` hai. `1 2 1000` par ye 3 print karta hai. **Seekh: base case is baare me hai ki kya bacha hai. "Kuch nahi bacha" matlab `i == n`; "ek value bachi" matlab `i == n - 1`, aur tab `a[n - 1]` lautana hai, 0 nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `i == n` use karta hai, `i == n - 1` nahi? Haan.
- Kya total 64-bit type (`long long` / `long`) me hai? Haan.
- Kya C++ me array reference se jaata hai (`const vector<long long>&`)? Haan, to koi call use copy nahi karti.
- Kya gehraai surakshit hai? Zyada se zyada 5001 frames. Python me hum `sys.setrecursionlimit(20000)` se limit badhaate hain.
- JavaScript me kya normal number exact hai? Haan: har beech ka total size me zyada se zyada `5 · 10^12` hai, jo `2^53` se bahut neeche hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam base case aur type me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: calls base case tak neeche jaati hain, aur totals ek-ek frame karke upar wapas aate hain.

[[visual:array-sum-recursive-dry-run]]

### Time complexity kya hai?

`n + 1` calls hoti hain, aur har ek `O(1)` kaam karti hai: ek tulna, ek jod. To time complexity `O(n)` hai.

### Space complexity kya hai?

Sabse gehre point par call stack me `n + 1` frames tak hote hain, to `O(n)` extra space. Loop version ko sirf `O(1)` chahiye. Ye recursion ki keemat hai.

### Dilchasp observations

- Recursion values ko **wapas aate waqt** jodta hai: `a[4]` pehle judta hai, `a[0]` aakhir me. Sum ke liye kram se farq nahi padta, par print karne me padega.
- Base case `i == n` jod ki **identity** 0 lautata hai. Product 1 lautaata, count 0 lautaata.
- Yahan asli limit recursion ki gehraai hai. Isiliye `n` 5000 par rukta hai; `n = 10^6` ke liye tum loop lete.

### Aam galtiyan

- Base case `i == n - 1` jo 0 lautata hai: aakhri value kho jaati hai.
- `int` total: `2^31 - 1` ke paar jaate hi wrap ho jaata hai.
- Har call me `a[1:]` ya naya vector bhejna: sahi hai, par `O(n²)` time aur memory.
- Base case bhool jaana: index end ke paar chala jaata hai aur program crash hota hai.

### Edge cases jo hamare tests jaanchte hain

Ek entry, sab zero, sab negative, sabse badi value end me, theek `2^31` aur `-2^31 - 1` wale totals, `±5 · 10^12` wale totals, aur 5000 entries wale arrays sabse gehri recursion ke liye.

### Interview follow-ups

- "Recursion ko end se chalao, `sumUpTo(a, i)` = `sumUpTo(a, i - 1) + a[i]`." Tab base case `i < 0` ban jaata hai.
- "Agar `n` 10^6 ho to?" Loop lo, ya array ko aadhe-aadhe me todo taaki gehraai lagbhag 20 rahe.

**Reflection naye idea ko purane se jodta hai: jo loop values ko `total` me jodta hai aur jo recursion `a[i]` ko baaki hisse me jodta hai, dono ek hi cheez nikaalte hain; loop chalta hua total ek variable me rakhta hai, recursion use call stack par rakhta hai.**
