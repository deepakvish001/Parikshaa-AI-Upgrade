## Samasya

**Har word ke liye `YES` print karo agar wo dono sire se ek jaisa padha jaata hai, warna `NO`. `isPalindrome(w)` likho.**

```text
Input        Output
3            YES
malayalam    NO
dosa         YES
z
```

`malayalam` bahar se andar jodi-dar-jodi match karta hai. `dosa` pehli jodi par fail hota hai, `d` ke saamne `a`. `z` jaisa akela letter palindrome hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me indices ka plan likhne se pehle bolkar batao. "i 0 se shuru, j n - 1 se shuru, aur jab dono milen to ruk jaata hoon" zyaadatar off-by-one bugs ko type hone se pehle hi pakad leta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **words** milte hain, har line me ek, sirf small letters.
- Palindrome **dono taraf se ek jaisa** padha jaata hai. To letter 0 aakhri letter ke barabar hona chahiye, letter 1 aakhri se doosre ke barabar, aur aise hi.
- Har word ke liye hum **`YES` ya `NO`** print karte hain.
- Function **true ya false** lautata hai; program use `YES` ya `NO` me badalta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isPalindrome(const string& w) {
    // compare letters from both ends, moving inwards
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek word) aur bahar kya aata hai (true ya false).

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Kam se kam 1 letter.
- Kya word me ek letter ho sakta hai? **Haan**, aur tab wo palindrome hai.
- Even aur odd lengths? **Dono.**
- Capital letters, spaces, digits? **Nahi.**
- Kitna lamba? **10^5 letters tak**, aur saare words milaakar `5·10^5` letters tak.

> **Note:** "Kya length odd ho sakti hai?" loop ki condition ke liye zaroori hai. Odd word me beech wale letter ki koi jodi nahi. Hamara loop use kisi se jodne ki koshish na kare, aur iski zaroorat bhi nahi.

### Output ke baare me sawaal

- Har word ke liye ek line, theek `YES` ya `NO` capitals me.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
abba   ->  YES
```

**Kyun ye example?** Sabse aasan even palindrome: jodiyan `a-a` aur `b-b`, aur koi beech ka letter nahi.

```text
amla   ->  NO
```

**Kyun ye example?** Pehla aur aakhri letter match karte hain, par andar ki jodi `m-l` nahi. Sirf dono kinare check karne wala galti se `YES` kehta hai.

```text
nitin  ->  YES
```

**Kyun ye example?** Odd length. Jodiyan `n-n` aur `i-i` hain, aur beech ka `t` akela rehta hai.

Haath se hum `nitin` chalayenge, kyunki odd length dikhati hai ki loop ko kahan rukna hai.

Kuch observations:

- Har letter ki theek **ek jodi** hai: index `i` ki jodi index `n - 1 - i` hai.
- Hume sirf **aadha** word check karna hai. Right half ko dobara check karna wahi jodiyan dohraata hai.
- **Pehla mismatch** jawab tay kar deta hai. Uske baad seekhne ko kuch nahi bachta.

### Brute force

Word ki ulti copy banao aur use word se compare karo.

```python
def is_palindrome(w):
    return w == w[::-1]
```

Ye sahi aur chhota hai. Par ye `n` letters ki doosri string banata hai, aur hamesha har letter dekhta hai, tab bhi jab pehli hi jodi alag ho.

### Optimal

**Do indices** lo: `i` left se aur `j` right se. Compare karo, aur match ho to dono ko andar le jao.

```python
def is_palindrome(w):
    i = 0
    j = len(w) - 1
    while i < j:
        if w[i] != w[j]:
            return False
        i += 1
        j -= 1
    return True
```

Chalo `nitin` (`n = 5`) par haath se chalate hain, index 0 se shuru karke:

- `i = 0`, `j = 4`: `w[0] = n`, `w[4] = n`. Same. Aage: `i = 1`, `j = 3`.
- `i = 1`, `j = 3`: `w[1] = i`, `w[3] = i`. Same. Aage: `i = 2`, `j = 2`.
- `i = 2`, `j = 2`: kya `i < j`? **Nahi.** Loop ruk jaata hai. Beech ka `t` kabhi compare nahi hua, aur use jodi ki zaroorat bhi nahi thi.
- True lautao. Hum `YES` print karte hain.

`abba` ke liye indices `0, 3` phir `1, 2` jaate hain, phir `i = 2`, `j = 1` aur loop ruk jaata hai. Condition `i < j` even aur odd dono lengths ko bina kisi alag case ke sambhal leti hai.

> **Note:** Loop zyada se zyada `n / 2` tulna karta hai. 10^5 letters ke word ke liye ye 50,000 checks hain, aur jo word kinaron par fail ho wo ek ke baad ruk jaata hai.

Ek galat raasta jo dekhna chahiye: `j = n` se shuru karna "kyunki word me n letters hain". Tab pehli tulna `w[0]` ke saamne `w[n]` hai, aur index `n` aakhri letter se ek jagah **aage** hai. C++ ki `string` wahan ek chhupa `'\0'` deti hai, to code `abba` ke liye bhi `NO` kehta hai; saade array ke saath ye wo memory padhta hai jo hamari nahi. **Seekh: n length ke word ka aakhri index n - 1 hai. Loop se pehle dono sire likh lo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `j` `n - 1` se shuru hota hai? Haan.
- Kya loop condition `i < j` hai, taaki beech wala khud se compare na ho? Haan.
- Kya har round me dono indices chalte hain, `i` upar aur `j` neeche? Haan.
- Java me kya hum characters ko `charAt` se compare karte hain, strings ko `==` se nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har jodi jo `i` aur `j` compare karte hain, aur har word ka jawab.

[[visual:palindrome-dry-run]]

### Time complexity kya hai?

Har word me zyada se zyada `n / 2` tulna, to har word `O(n)`, aur poore input ki time complexity `O(total length)` hai.

### Space complexity kya hai?

`O(1)` extra: do indices. Word ki koi copy nahi.

### Dilchasp observations

- Ek doosre ki taraf chalne wale do indices apne aap me ek pattern hain. Ye tumhe in-place ulta karne aur diye gaye jod wali jodiyon me phir milenge.
- Brute force aur optimal ek jaise jawab dete hain; optimal bas jaldi rukta hai aur copy nahi maangta.
- Ek letter ke words ke liye alag code nahi chahiye: `i = 0`, `j = 0`, aur loop chalta hi nahi.

### Aam galtiyan

- Sirf pehla aur aakhri letter check karna.
- `j` ko `n` se shuru karna, jo end ke aage padhta hai.
- `i <= j` likhna aur beech ke letter ko khud se compare karna (nuksaan nahi, par sanket hai ki seemaayein saaf nahi).
- Java me ulti string ko `equals` ki jagah `==` se compare karna.

### Edge cases jo hamare tests jaanchte hain

Ek aur do letter ke words, odd aur even palindromes, aise words jinke kinare match karte hain par beech nahi, sirf ek kinare par mismatch, 10^5 letters ke palindromes, ek badle letter wale 10^5 letters ke lagbhag-palindromes, aur ek test me 10,000 words.

### Interview follow-ups

- "Sentence ki tarah spaces aur case ko chhodo." `i` aur `j` ko har us cheez se aage le jao jo letter nahi, aur small roop compare karo.
- "Kya ek letter hatakar ye palindrome ban sakta hai?" Pehle mismatch par `w[i]` ya `w[j]` chhod kar baaki check karo.

**Reflection naye idea ko purane se jodta hai: palindrome check arrays wala reverse loop hai, jo ek saath dono siron se chalta hai aur beech me ruk jaata hai.**
