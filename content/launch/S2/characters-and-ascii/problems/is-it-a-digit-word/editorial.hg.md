## Samasya

**Har word ke liye `DIGITS` print karo agar har character digit hai, `LETTERS` agar har character letter hai (small ya capital), aur warna `MIXED`. `kindOf` ke andar `isDigitChar` aur `isLetterChar` ka use karo.**

```text
Input     Output
5         DIGITS
4521      LETTERS
Pooja     MIXED
R2D2      LETTERS
x         DIGITS
007
```

`4521` aur `007` sirf digits hain. `Pooja` aur `x` sirf letters hain. `R2D2` me dono hain, isliye wo `MIXED` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya `Pooja`, apne capital P ke saath, letters wala word hai?" theek aisa sawaal hai jo galat jawab se bachata hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **words** milte hain, har line me ek.
- Har word ko **teen me se ek jawab** milta hai.
- `DIGITS` aur `LETTERS` ke liye **har** character usi tarah ka hona chahiye. Ye zaroori hai: ek nazar kaafi nahi.
- **Capital letters bhi letters hain.** `ROHAN` `LETTERS` hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isDigitChar(char c)  { /* '0'..'9' */ }
bool isLetterChar(char c) { /* 'a'..'z' or 'A'..'Z' */ }

string kindOf(const string& w) {
    // look at every character, then decide
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki do chhote checks ek faisle ko khilate hain.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Usme 1 se 30 characters hain.
- Kya usme spaces ya punctuation ho sakte hain? **Nahi**. Sirf digits aur letters.
- Kya word digit se shuru hokar letter par khatam ho sakta hai? **Haan**, aur alag character beech me bhi baith sakta hai.
- Kya ek character wala word `MIXED` ho sakta hai? **Nahi**. Ek character ki ek hi tarah hoti hai.

> **Note:** "Sirf digits aur letters" ka matlab hai har character dono me se ek hai. To word theek tab `MIXED` hai jab usme har tarah ka kam se kam ek ho.

### Output ke baare me sawaal

- Har word ki ek line, input ke kram me.
- Theek ye words `DIGITS`, `LETTERS`, `MIXED`, capitals me.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
4521   ->  DIGITS
```

**Kyun ye example?** Ye sabse aasan case hai: har character digit hai, sochne ko kuch nahi.

```text
Pooja  ->  LETTERS
```

**Kyun ye example?** Ye capital se shuru hota hai. Jo letter check sirf `'a'..'z'` jaanta hai, wo ise `MIXED` kehta hai.

```text
B1B    ->  MIXED
```

**Kyun ye example?** Pehla aur aakhri character dono letters hain, par beech wala digit hai. Jo shortcut sirf sire dekhta hai, wo ise galat karta hai.

Haath se chalane ke liye hum pehla sample lenge: isme har jawab hai, ek capital hai aur ek character wala word bhi.

Kuch observations:

- Hume **har character** dekhna hai. Alag wala kahin bhi ho sakta hai.
- Faisla poora word padhne ke **baad** hi ho sakta hai.
- Ginna kaafi hai: agar saare `n` characters digits hain, to digit count `n` hai.

### Brute force

Sabse seedha idea: word ki ek copy banao jisme sirf digits rahein, aur ek jisme sirf letters. Agar digit copy word ke barabar hai, to sab digits hain.

```python
only_digits = "".join(c for c in w if c in "0123456789")
if only_digits == w:
    print("DIGITS")
```

Ye sahi hai, aur 30 characters ke words ke saath kaafi tez bhi. Par ye har word par do nayi strings banata hai aur characters ki lists me dhoondhta hai, jabki do counters kaafi hain.

### Optimal

Chalo ek pass me dono tarah gin lete hain, phir length se milate hain.

```python
def kind_of(w):
    digits = 0
    letters = 0
    for c in w:
        if is_digit_char(c):
            digits += 1
        elif is_letter_char(c):
            letters += 1
    n = len(w)
    if digits == n:
        return "DIGITS"
    if letters == n:
        return "LETTERS"
    return "MIXED"
```

`is_digit_char(c)` hai `"0" <= c <= "9"`, aur `is_letter_char(c)` dono letter groups jaanchta hai.

Chalo pehle sample par haath se chalate hain, index 0 se shuru karke:

- `4521`: 4 digits, 0 letters, length 4. Digits length ke barabar: `DIGITS`.
- `Pooja`: 0 digits, 5 letters (capital `P` bhi gina), length 5: `LETTERS`.
- `R2D2`: 2 digits, 2 letters, length 4. Koi ginti 4 nahi: `MIXED`.
- `x`: 0 digits, 1 letter, length 1: `LETTERS`.
- `007`: 3 digits, length 3: `DIGITS`.

> **Note:** Dekho faisla kahan hai: loop ke **baad**. Loop ke andar hum sirf jaankari ikattha karte hain.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar loop ke andar jawab set karte hain, digit par `kind = "DIGITS"` aur letter par `kind = "LETTERS"`. Har character pichhla jawab mita deta hai, to `R2D2` `DIGITS` par khatam hota hai, kyunki uska aakhri character `2` hai. **Seekh: jab sawaal "har" element ka ho, to loop me gintiyan ikattha karo aur uske baad faisla karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `isLetterChar` **dono** `'a'..'z'` aur `'A'..'Z'` jaanchta hai? Haan.
- Kya dono counters **har** word ke liye 0 se shuru hote hain? Haan, wo `kindOf` ke andar rehte hain.
- Kya faisla loop ke baad hota hai? Haan.
- Kya hum har word ki ek line print karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har word ki gintiyan, aur unse mila jawab.

[[visual:digit-word-dry-run]]

### Time complexity kya hai?

Har word ek baar padha jaata hai, har character par do tulna. Ek word ke liye ye `O(|w|)` hai, aur saare words ki Time complexity `O(total length)` hai, zyada se zyada 2·10^4 × 30 characters.

### Space complexity kya hai?

Har word ke liye `O(1)` extra: do counters. Hum output rakhte hain, jo `O(t)` lines hai.

### Dilchasp observations

- "Har character X hai" ka matlab hai "X ki ginti length ke barabar hai". Ginti "sab" wale sawaal ko ek tulna bana deti hai.
- Dono chhote checks dobara kaam aate hain: wahi `isDigitChar` digits jod sakta hai, aur `isLetterChar` letters gin sakta hai.
- Ek digit **aur** ek letter dikhte hi hum jaldi ruk sakte hain. 30 characters ke liye farak nahi padta, lambe words ke liye pad sakta hai.

### Aam galtiyan

- Pehle character se faisla karna.
- Letter check me capitals bhool jaana.
- Loop ke andar jawab mitana, jisse aakhri character faisla karta hai.
- Agle word ke liye counters reset karna bhool jaana (jab wo function ke bahar hon).

### Edge cases jo hamare tests jaanchte hain

Ek digit, ek capital letter, alag character shuru me, aakhir me aur beech me, har case pattern ke naam, aise words jinke pehle aur aakhri character milte hain par wo `MIXED` hain, har tarah ke 30 characters ke words, aur 20,000 words.

### Interview follow-ups

- "Kya word ek sahi number hai, shayad aage minus sign ke saath?" `-` sirf index 0 par allow karo aur uske baad kam se kam ek digit chahiye.
- "Kya ye sahi naam hai: sirf letters, pehla letter capital?" Jaancho ki `w[0]` `'A'..'Z'` me hai, phir baaki letters hain.

**Reflection naye idea ko purane se jodta hai: loop ke baad faisla karna wahi pattern hai jo maximum dhoondhna, jahan jawab dene se pehle har element dekhte ho.**
