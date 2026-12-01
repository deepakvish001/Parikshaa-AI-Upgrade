## Samasya

**Roll number me theek 7 characters hote hain: 2 digits, 2 capital letters, phir 3 digits, jaise `23CS045`. Har type ki hui string ke liye `VALID` ya `INVALID` print karo. Function `isValidRoll(s)` likho.**

```text
Input          Output
3              VALID
23CS045        INVALID
23cs045        INVALID
2
```

`23CS045` har niyam maanta hai. `23cs045` ki branch me small letters hain. `2` bahut chhota hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "String par niyam" wali samasya me har niyam ki list banao aur poochho kaunsa input kaunsa niyam tod sakta hai. Har jawab ek test ban jaata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **type ki hui strings** milti hain. Ye vaada **nahi** hai ki wo roll number jaisi dikhengi.
- **Niyam 1: length theek 7.**
- **Niyam 2:** indexes `0` aur `1` **digits** hain.
- **Niyam 3:** indexes `2` aur `3` **capital letters** hain, sirf `A` se `Z`.
- **Niyam 4:** indexes `4`, `5` aur `6` **digits** hain.
- `INVALID` ke liye ek toota niyam kaafi hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isDigitChar(char c);
bool isUpperChar(char c);

bool isValidRoll(const string& s) {
    // check the length first, then each of the 7 places
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek string), bahar kya aata hai (true ya false), aur do chhote helpers har niyam ko chhota rakhenge.

### Strings ke baare me sawaal

- Kya string 7 se chhoti ho sakti hai? **Haan**, 1 character tak.
- Kya 7 se lambi ho sakti hai? **Haan**, 20 characters tak.
- Kaunse characters aa sakte hain? **Koi bhi printable character** jiska code 33 se 126 ho: digits, letters, `@` aur `[` jaise symbols.
- Kya branch me small letters allowed hain? **Nahi.**

> **Note:** "Kya ye chhoti ho sakti hai?" wahi sawaal hai jo yahan bachata hai. 1 character ki string me index 1, 2, ... 6 hain hi nahi, to unhe padhna bug hoga.

### Output ke baare me sawaal

- Har string ke liye ek line: `VALID` ya `INVALID`, capitals me.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
23CS045   ->  VALID
```

**Kyun ye example?** Ek sahi roll number. Har niyam paas hota hai, isliye code ko bilkul end tak pahunchna chahiye.

```text
23cs045   ->  INVALID
```

**Kyun ye example?** Length sahi hai, aur ye sirf small letters se Niyam 3 todta hai. Jo code koi bhi letter maan leta hai, wo yahan fail hota hai.

```text
2         ->  INVALID
```

**Kyun ye example?** Ye asli roll number jaisa shuru hota hai par 1 character lamba hai. Jo code length jaanchne se pehle `s[1]` padhta hai, wo yahan toot jaata hai.

Chalo `23cs045` ko haath se jaanchte hain, index 0 se shuru karke:

- length 7 hai, isliye Niyam 1 paas hai aur indexes 0 se 6 maujood hain;
- index 0: `2`, digit, theek;
- index 1: `3`, digit, theek;
- index 2: `c`, code 99. Capital 65 aur 90 ke beech hona chahiye. **Toota.** Hum ruk jaate hain: `INVALID`.

Kuch observations:

- **Length check sabse pehle** aana chahiye. Yahi ek niyam hai jo baaki reads ko safe banata hai.
- Uske baad har jagah ki ek fixed **kism** hai: digit ya capital.
- Hum **pehle** toote niyam par ruk sakte hain.

### Brute force

Ek saaf idea: string ko uski "shakal" me badlo, digit ke liye `D`, capital ke liye `U`, baaki ke liye `x`, aur `DDUUDDD` se compare karo.

```python
shape = ""
for c in s:
    if "0" <= c <= "9":
        shape += "D"
    elif "A" <= c <= "Z":
        shape += "U"
    else:
        shape += "x"
valid = shape == "DDUUDDD"
```

Ye sahi hai, aur length bhi muft me sambhal leta hai, kyunki galat length ki shakal kabhi `DDUUDDD` ke barabar nahi ho sakti. Par ye nayi string banata hai aur saare 20 characters dekhta hai, tab bhi jab akeli length pehle se `INVALID` bol rahi ho.

### Optimal

Length jaancho, phir 7 jagahein chalo aur jaldi ruko:

```python
def is_valid_roll(s):
    if len(s) != 7:
        return False
    for i in range(7):
        c = s[i]
        if i == 2 or i == 3:
            ok = is_upper(c)
        else:
            ok = is_digit(c)
        if not ok:
            return False
    return True
```

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar saare niyam ek lambi condition me daal dete hain, pehle characters aur aakhir me length: `d(s[0]) && d(s[1]) && ... && s.length() == 7`. `2` par pehla check paas hota hai, aur agla read `s.charAt(1)` hai, end ke baahar. Java `StringIndexOutOfBoundsException` ke saath ruk jaata hai. C++ bina kisi error ke end ke baahar padh leta hai, jo aur bura hai, kyunki nateeja kachra hota hai. Agar length check bilkul chhoot jaaye, to `23CS0451` jaisi string ko `VALID` bhi bol diya jaata hai. **Seekh: jo check baaki reads ko safe banata hai, wo pehle aata hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya kisi bhi `s[i]` se pehle `len(s) != 7` jaancha? Haan.
- Kya indexes 2 aur 3 capital check lete hain, aur baaki paanch digit check? Haan.
- Kya capital check sirf `'A'` se `'Z'` hai, "koi bhi letter" nahi? Haan.
- C++ me kya `(int)s.size()` ko 7 se compare kiya? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: length check, pehli tooti jagah, aur jawab.

[[visual:valid-roll-dry-run]]

### Time complexity kya hai?

Har string par zyada se zyada 1 length check aur 7 character checks, to har string `O(1)` hai aur input padhne ke alawa kul Time complexity `O(t)` hai.

### Space complexity kya hai?

`O(1)` extra.

### Dilchasp observations

- `isDigitChar` aur `isUpperChar` ko helpers banane se har niyam ek chhoti line ban jaata hai, aur unhe akele test kar sakte ho.
- Python ke `isalpha()` aur `isdigit()` tumhari soch se zyada maan lete hain: `isalpha()` small letters ke liye bhi true hai. Seedha range check theek wahi kehta hai jo niyam kehta hai.
- `&&` aur `||` me kram maayne rakhta hai: ye jaldi ruk jaate hain, isliye pehle rakha safe check uske baad ke har check ko bachata hai.

### Aam galtiyan

- Length jaanchne se pehle characters padhna.
- Length kabhi na jaanchna, to lambi strings paas ho jaati hain.
- Branch me small letters maan lena.
- Jagahein mila dena: letters indexes 2 aur 3 par hain, 3 aur 4 par nahi.

### Edge cases jo hamare tests jaanchte hain

Roll number jaisi shuru hone wali chhoti strings (`2`, `23`, `23C`, `23CS04`), 8 aur 20 characters ki strings, branch ka ek ya dono letter small, digits ki jagah letter `O` aur `I`, digit aur capital ranges ke bagal wale symbols `@`, `[` aur `:`, aur 7 letters ya 7 digits.

### Interview follow-ups

- "Branches sirf CS, ME, EE aur CE hain." Index 2 se length 2 ki substring ko in chaaron se compare karo.
- "Ye bhi print karo ki kaunsa niyam fail hua." true ya false ki jagah har niyam ke liye ek chhota number lautao.

**Reflection naye idea ko purane se jodta hai: string check ek loop hai jo jaldi bahar nikal sakta hai, aur checks ka kram logic ka hissa hai, bilkul waise jaise array padhne se pehle bounds check.**
