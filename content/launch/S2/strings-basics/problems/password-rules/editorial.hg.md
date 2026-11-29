## Samasya

**Har password ke liye `STRONG` print karo agar wo paanchon rules maanta hai (length kam se kam 8, ek capital, ek small letter, ek digit, `!@#$%^&*` me se ek). Warna wo pehla rule print karo jo wo todta hai. Function `checkPassword(p)` likho.**

```text
Input           Output
4               STRONG
Chai@2026       SHORT
abc1A!          NO_UPPER
password        NO_SPECIAL
PASS1234word
```

`Chai@2026` me sab kuch hai. `abc1A!` sirf 6 characters lamba hai. `password` teen rules todta hai, par sirf pehla, `NO_UPPER`, print hota hai. `PASS1234word` me koi special symbol nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab kai rules hon, to do baatein poochho: har rule ke liye theek kya ginta hai, aur ek se zyada rule toote to kya batana hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **passwords** milte hain, har line me ek, andar koi space nahi.
- **Paanch rules** hain, ek **tay kram** me: length, capital, small, digit, special.
- Agar sab sach hain, jawab `STRONG` hai. Agar nahi, jawab **pehla** tootne wala rule hai. Har password ka sirf ek shabd.
- **Special** ka matlab theek ye 8 symbols `!@#$%^&*` hain. Symbols `-`, `_` aur `.` aa sakte hain, par wo **nahi** ginte.
- "Kam se kam 8" ka matlab `8` kaafi hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string checkPassword(const string& p) {
    // learn what kinds of characters p has,
    // then check the rules in order and return the first that fails
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek password), bahar kya aata hai (chhe me se ek shabd), aur ye ki rules ka kram maayne rakhta hai.

### Passwords ke baare me sawaal

- Kya password khaali ho sakta hai? **Nahi**. Usme kam se kam 1 character hai.
- Kitna lamba ho sakta hai? **30 characters tak.**
- Kaunse characters aa sakte hain? **Letters, digits, `!@#$%^&*` aur `-_.`.** Space nahi.
- Kya ek character do rules ke liye gin sakta hai? **Nahi.** Har character ya capital hai, ya small letter, ya digit, ya special symbol, ya inme se kuch nahi.

> **Note:** "Theek kya special ginta hai?" wala sawaal log chhod dete hain. Agar har non-letter, non-digit ko special maan lo, to `Raju_123.go` strong dikhta hai, aur wo hai nahi.

### Output ke baare me sawaal

- Har line ek shabd, capitals me underscore ke saath: `NO_UPPER`, `No upper` nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Chai@2026   ->  STRONG
```

**Kyun ye example?** Happy path: har rule sach hai. Ye batata hai ki poori jaanch kaisi dikhti hai.

```text
password    ->  NO_UPPER
```

**Kyun ye example?** Ye **teen** rules todta hai: capital nahi, digit nahi, special nahi. Jawab unme pehla hona chahiye. Yahi case design tay karta hai.

```text
My#Pass1    ->  STRONG
```

**Kyun ye example?** Iski length theek 8 hai. Ye length rule ki seema jaanchta hai: `8` paas hota hai.

Haath se hum `password` chalayenge, kyunki ye ek saath kai rules todta hai.

Kuch observations:

- Length turant pata hai: `n = p.size()`.
- Baaki chaar rules har ek poochhte hain "kya is tarah ka **kam se kam ek** character hai?". Password par ek pass chaaron ka jawab de sakta hai.
- Chaaron jawab pata hone ke baad, rules ek tay kram me seedhe checks hain.

### Brute force

Seedha idea: har rule ko alag jaancho, har rule ke liye ek pass, aur pehle tootne wale rule par ruk jao.

```python
def check_password(p):
    if len(p) < 8:
        return "SHORT"
    if not any("A" <= c <= "Z" for c in p):
        return "NO_UPPER"
    if not any("a" <= c <= "z" for c in p):
        return "NO_LOWER"
    if not any("0" <= c <= "9" for c in p):
        return "NO_DIGIT"
    if not any(c in "!@#$%^&*" for c in p):
        return "NO_SPECIAL"
    return "STRONG"
```

Ye sahi hai, aur jaldi wala `return` pehla tootne wala rule muft me de deta hai. Bas ye ek hi password ko chaar baar tak chalta hai.

### Optimal

Chalo password ko **ek baar** chalein aur chaar true/false baatein yaad rakhein, jinhe **flags** kehte hain: `hasUpper`, `hasLower`, `hasDigit`, `hasSpecial`. Sab false se shuru hote hain. Har character wo ek flag set karta hai jiska wo hai.

```python
def check_password(p):
    n = len(p)
    has_upper = has_lower = has_digit = has_special = False
    for ch in p:
        if "A" <= ch <= "Z":
            has_upper = True
        elif "a" <= ch <= "z":
            has_lower = True
        elif "0" <= ch <= "9":
            has_digit = True
        elif is_special(ch):
            has_special = True
    if n < 8:
        return "SHORT"
    if not has_upper:
        return "NO_UPPER"
    if not has_lower:
        return "NO_LOWER"
    if not has_digit:
        return "NO_DIGIT"
    if not has_special:
        return "NO_SPECIAL"
    return "STRONG"
```

`is_special`, `"!@#$%^&*"` ke 8 symbols par loop chalata hai aur true kehta hai agar unme se koi `ch` ke barabar ho.

Chalo ise `password` par haath se chalate hain, index 0 se:

- `p`, `a`, `s`, `s`, `w`, `o`, `r`, `d`: har ek small letter hai, to sirf `has_lower` true banta hai.
- Loop ke baad: `n = 8`, `has_upper = False`, `has_lower = True`, `has_digit = False`, `has_special = False`.
- `n < 8`? `8 < 8` false hai, to `SHORT` nahi.
- `not has_upper`? True. `NO_UPPER` lautao. Digit aur special ke checks kabhi chalte hi nahi.

> **Note:** Function ke andar `return` use turant rok deta hai. Isiliye `if ... return` ki chain bina extra kaam ke **pehla** tootne wala rule deti hai.

Ek galat raasta jo dekhne layak hai: "har rule jaancho, aur jab bhi koi toote to `answer` set karo". `password` par jawab pehle `NO_UPPER` banta hai, phir `NO_DIGIT`, phir `NO_SPECIAL`, aur aakhri wala reh jaata hai. **Seekh: jab pehla match maayne rakhta ho, to us par ruk jao. Baad ke checks ko use overwrite mat karne do.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `SHORT` ke liye length rule `n < 8` hai, taaki `8` paas ho?
- Kya chaaron flags false se shuru hote hain, aur kya har character zyada se zyada ek set karta hai?
- Kya `isSpecial` theek 8 symbols se milata hai, `-`, `_` ya `.` se nahi?
- Kya rules statement ke kram me jaanche ja rahe hain?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: pass ke baad flags, aur har password ko mila shabd.

[[visual:password-dry-run]]

### Time complexity kya hai?

Password par ek pass, har character ke liye `O(1)` kaam (`isSpecial` zyada se zyada 8 symbols dekhta hai), isliye ek password `O(n)` leta hai. Saare passwords par Time complexity `O(total length)` hai.

### Space complexity kya hai?

`O(1)` extra: chaar flags aur length.

### Dilchasp observations

- "Kya kam se kam ek hai?" ek flag hai jo false se shuru hota hai aur true ban jaata hai. Wo kabhi wapas nahi palatta.
- Pehle tathya ikattha karna aur baad me faisla karna rules ke kram ko ek saaf jagah rakhta hai.
- `if` checks ka kram **hi** specification hai. Do lines badlo to jawab badal jaata hai.

### Aam galtiyan

- Length rule ke liye `n > 8` ya `n <= 8` likhna, jisse theek 8 wala password `SHORT` kehlata hai.
- Pehle ki jagah aakhri tootne wala rule batana.
- `-`, `_` aur `.` ko special symbols maanna.
- `No_Upper` ya koi aur spelling print karna: judge theek-theek milata hai.

### Hamare tests kaunse edge cases jaanchte hain

Lengths 1, 7, 8 aur 30, sirf ek tarah ke character wale passwords, sirf `-`, `_` aur `.` se bane passwords, saare 8 special symbols, har rule todne wale passwords, aur ek test me 10,000 passwords.

### Interview follow-ups

- "Sirf pehla nahi, saare tootne wale rules batao." Flags rakho; har wo rule kram se print karo jiska check fail ho.
- "Ek rule jodo: koi character lagaatar teen baar nahi." Chalte hue `p[i]` ko `p[i − 1]` aur `p[i − 2]` se milao.

**Reflection naye idea ko purane se jodta hai: flag ek aisa counter hai jise sirf ye parwaah hai ki ginti zero hai ya nahi, to ye arrays wala "ek tarah ke kitne hain gino" idea hi hai, chhota karke.**
