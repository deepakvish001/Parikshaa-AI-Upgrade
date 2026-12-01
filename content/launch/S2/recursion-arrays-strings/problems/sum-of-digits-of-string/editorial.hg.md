## Samasya

**Digits ki har string ke liye uske digits ka jod print karo, string aur ek index ke recursive function se.**

```text
Input    Output
2        14
4073     9
09
```

`4 + 0 + 7 + 3 = 14` aur `0 + 9 = 9`. `09` ka shuru wala `0` bas ek digit hai jiski keemat 0 hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me type chunne se pehle poochho ki input kitna lamba ho sakta hai. Yahan ek code me 5000 digits tak hain, to use kabhi number ki tarah padha hi nahi ja sakta. Yahi ek jawab poora tareeka tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **codes** milte hain, har ek **digits ki string**.
- Har ek ke liye hum **digits ka jod** print karte hain.
- Code **0 se shuru** ho sakta hai, aur ye **kisi bhi number type ke liye bahut lamba** hai. Ye zaroori hai.
- Hume `digitSum(s, i)` **recursive** likhna hai, **index** aage badha kar, substrings kaat kar nahi.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
int digitSum(const string& s, int i) {
    // base case: i == s.size()  -> 0
    // otherwise: the digit at i, plus digitSum(s, i + 1)
}
```

String reference se jaati hai, aur index `i` batata hai ki jo hissa abhi jodna baaki hai wo kahan se shuru hota hai.

### String ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**, kam se kam 1 digit.
- Kya ye 0 se shuru ho sakti hai? **Haan.**
- Kya isme doosre characters ho sakte hain? **Nahi**, sirf `0` se `9`.
- Kitni lambi? **5000 tak.**

### Jawab ke baare me sawaal

- Jod kitna bada ho sakta hai? **Zyada se zyada 9 · 5000 = 45000**, to `int` kaafi hai.
- Kya jawab kabhi 0 hota hai? **Haan**, jab har digit 0 ho.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
5      ->  5
```

**Kyun ye example?** Ek character: ek call 5 jodti hai, agli call end ke paar hai aur 0 jodti hai.

```text
4073   ->  14
```

**Kyun ye example?** Kuch digits, unme ek 0, haath se jaanchna aasan: `4 + 0 + 7 + 3 = 14`.

```text
000    ->  0
```

**Kyun ye example?** Sirf zeros. Jawab 0 hai, aur jo code character codes jodta hai wo yahan 144 print karta hai (`48 · 3`).

Haath se chalane ke liye hum `4073` lenge.

Kuch observations:

- `s[i..]` ka jod `i` wala digit plus `s[i + 1..]` ka jod hai.
- Character apna digit nahi hai. `'7'` code 55 ki tarah rakha jaata hai, aur `'0'` 48 ki tarah. Digit `s[i] - '0'` hai.
- Har call index ko ek kadam daayein le jaati hai, to `n` kadamon ke baad hum base case `i == n` par pahunchte hain.

### Brute force

Loop wala tareeka: characters par chalo aur har digit jodo.

```python
total = 0
for c in s:
    total += ord(c) - ord("0")
```

Ye sahi aur simple hai. Ek aur "brute" idea hai ki pehle poore code ko number bana do, par 5000 digits ka number `long long` me nahi aata, to ye idea shuru hone se pehle hi khatam hai.

### Optimal

Recursive version wahi baat ek-ek index karke kehta hai. **Leap of faith** use karo: bharosa karo ki `digit_sum(s, i + 1)` pehle se `i` ke baad wali har cheez ka jod lautata hai.

```python
def digit_sum(s, i):
    if i == len(s):
        return 0
    digit = ord(s[i]) - ord("0")
    rest = digit_sum(s, i + 1)
    return digit + rest
```

**Base case** `i == len(s)` 0 lautata hai: jodne ko kuch nahi bacha. **Recursive case** ek character ko uske digit me badalta hai aur baaki jodta hai.

Chalo `4073` par haath se chalate hain, index 0 se shuru karke:

```text
digitSum(s, 0): '4' -> 4 + digitSum(s, 1)    returns 4 + 10 = 14
  digitSum(s, 1): '0' -> 0 + digitSum(s, 2)  returns 0 + 10 = 10
    digitSum(s, 2): '7' -> 7 + digitSum(s, 3)  returns 7 + 3 = 10
      digitSum(s, 3): '3' -> 3 + digitSum(s, 4)  returns 3 + 0 = 3
        digitSum(s, 4): i == 4, base case        returns 0
```

- Neeche jaate waqt har call ek character padhti hai aur intezaar karti hai.
- `digitSum(s, 4)` end ke paar hai aur 0 lautata hai.
- Wapas aate waqt: 3, phir 10, phir 10, phir 14. Hum 14 print karte hain.

> **Note:** String reference se jaati hai, to paanchon calls `4073` ki ek hi copy share karti hain. Agar har call `s.substr(1)` kaatti, to 5000 digits ka code kul lagbhag 12.5 million characters copy karta.

Ek galat raasta jo dekhna chahiye: recursion index 1 se shuru karo, jaise pehla character number 1 ho. Code bina kisi error ke chalta hai, par pehla digit kabhi nahi judta: `4073` se 10 aata hai. **Seekh: strings aur arrays index 0 se shuru hote hain, to pehli call `digitSum(s, 0)` hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya base case `s[i]` padhne se pehle jaancha gaya? Haan.
- Kya har character `- '0'` se apne digit me badla? Haan.
- Kya pehli call index 0 se shuru hoti hai? Haan.
- Kya string reference se gayi, bina substring ke? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam `- '0'` aur index me tha.

## Jaancho aur seekho

Chalo pehle sample par code chalte dekhte hain: `4073` ki calls wapas aate waqt 3, 7, 0 aur 4 jodti hain, phir `09` se 9 aata hai.

[[visual:sum-of-digits-of-string-dry-run]]

### Time complexity kya hai?

Lambai `n` ka ek code `n + 1` calls karta hai, har ek `O(1)`. Saare codes par time complexity `O(kul lambai)` hai, zyada se zyada 500,000 calls.

### Space complexity kya hai?

Stack me `n + 1` frames hote hain, to `O(n)`, aur string khud ek hi baar rakhi jaati hai.

### Dilchasp observations

- Jawab sirf characters par depend karta hai, poore code ki value par kabhi nahi. Isiliye lambai 5000 ho sakti hai.
- `s[i] - '0'` isliye chalta hai kyunki digits `0` se `9` ke codes lagataar hain, 48 se 57.
- Yahi recursion koi character ginti hai, letter jaanchti hai, ya har character par kuch bhi jodti hai. Sirf `digit` wali line badalti hai.

### Aam galtiyan

- `s[i] - '0'` ki jagah `s[i]` jodna: har digit 48 zyada jodta hai.
- Index 1 se shuru karna: pehla digit kho jaata hai.
- Har call me substring kaatna: sahi hai, par lagbhag `n² / 2` characters copy hote hain.
- Code ko number ki tarah padhna: wo aata hi nahi.

### Edge cases jo hamare tests jaanchte hain

Ek digit, akela `0`, sirf zeros wale codes, zeros se shuru hone wale codes, sirf nau (sabse bada jod, 45000), aur sabse gehri recursion ke liye lambai 5000 ke codes.

### Interview follow-ups

- "Kya code 3 se divide hota hai?" Theek tab jab digits ka jod 3 se divide ho: bas ek aur `%`.
- "Digits baar-baar jodo jab tak ek digit na bache." Jawab par wahi function phir bulao, ya non-zero jod ke liye `1 + (sum - 1) % 9` lo.

**Reflection naye idea ko purane se jodta hai: strings chapter ki character-se-digit trick, aur is chapter ka index, kisi bhi type ke liye bahut bade number ko ek chhoti recursion bana dete hain.**
