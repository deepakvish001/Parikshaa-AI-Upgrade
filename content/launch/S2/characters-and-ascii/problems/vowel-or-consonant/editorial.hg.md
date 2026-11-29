## Samasya

**Hume text ki ek line milti hai. Hume uske vowels (`a e i o u`, chhote ya capital) aur consonants (baaki har letter) ginne hain, aur jo letter nahi hai use chhod dena hai. Hum `isVowel`, `countVowels` aur `countConsonants` likhte hain.**

```text
Input              Output
Chalo, Pune 2!     4 5
```

Vowels `a`, `o`, `u`, `e` hain. Consonants `C`, `h`, `l`, `P`, `n` hain. Comma, space, `2` aur `!` letters nahi hain, isliye gine nahi jaate.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Kya capital letters gine jaate hain?" aur "Kya space consonant hai?", dono code badal dete hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek line** milti hai. Isme **spaces** ho sakte hain, isliye hume **poori line padhni hai**, ek word nahi.
- Har character **teen groups me se ek** me aata hai: **vowel**, **consonant** (aisa letter jo vowel nahi), ya **letter hi nahi**.
- **Dono case gine jaate hain.** `A` bhi `a` ki tarah vowel hai, aur `B` bhi `b` ki tarah consonant.
- Hum **do numbers** print karte hain: pehle vowels, phir consonants.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isVowel(char c) {
    // true for a e i o u, small or capital
}

int countVowels(const string& s) {
    // how many characters are vowels
}

int countConsonants(const string& s) {
    // how many characters are letters but not vowels
}
```

Bodies abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek character, ya poori line), bahar kya aata hai (true ya false, ya ek ginti), aur kaun kisko bulata hai.

### Line ke baare me sawaal

- Kya ye khaali ho sakti hai? **Nahi**. Kam se kam 1 character hota hai.
- Kitni lambi ho sakti hai? **10^5 characters tak.**
- Kya isme spaces ho sakte hain? **Haan**. Isiliye hum poori line padhte hain.
- Kya isme ek bhi letter na ho, aisa ho sakta hai? **Haan**. Tab jawab `0 0` hai.

### Characters ke baare me sawaal

- Kya `y` vowel hai? **Nahi**. Yahan wo consonant hai.
- Kya digits consonants hain? **Nahi**. Digit letter nahi hai.
- Kya `[`, `_` ya `` ` `` jaise signs letters hain? **Nahi**. Inke codes `Z` aur `a` ke beech hain, aur ye ek jaal hai jo hum neeche dekhenge.

> **Note:** "Kya `y` vowel hai?" jaisa chhota sawaal bhi zor se poochhna chahiye. Alag problems iska alag jawab dete hain, aur faisla sirf statement karta hai.

### Output ke baare me sawaal

- Ek line par do numbers, beech me ek space. Har ek zyada se zyada 10^5 hai, to `int` kaafi hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
mango        ->  2 3
```

**Kyun ye example?** Ye sabse aasan hai: sirf chhote letters, koi space nahi. Ye paanch vowels ko jaanchta hai.

```text
I Ate 3 IDLIS, Okay?   ->  7 6
```

**Kyun ye example?** Isme capital vowels (`I`, `A`, `O`), ek digit, spaces, signs aur ek `y` hai. Jo hal sirf chhote vowels jaanchta hai, wo `I` ko consonant gin leta hai aur galat jodi print karta hai.

```text
123 456     ->  0 0
```

**Kyun ye example?** Yahan ek bhi letter nahi hai. Jo hal har "vowel nahi" ko consonant kehta hai, wo yahan `0 7` print karta hai.

Haath se chalane ke liye hum pehla sample, `Chalo, Pune 2!`, lenge. Isme dono case, ek sign, ek space aur ek digit hai, aur ye chhota hai.

Kuch observations:

- Vowel jaanchna aasan hai agar hum **pehle letter ko chhota bana dein**. Tab sirf paanch characters se milana padta hai, das se nahi.
- Lesson formula deta hai: agar `c` `'A'` aur `'Z'` ke beech hai, to chhota letter `c − 'A' + 'a'` hai.
- Consonant ke liye **do** baatein chahiye: wo letter hai, aur wo vowel nahi hai. Sirf "vowel nahi" kaafi nahi hai.

### Brute force

Sabse seedha idea: saare 10 vowels ek list me aur saare 42 consonants doosri list me likho, aur har character ko har entry se milao.

```python
vowel_list = "aeiouAEIOU"
consonant_list = "bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ"
for c in s:
    for x in vowel_list:
        if c == x:
            v += 1
    for x in consonant_list:
        if c == x:
            k += 1
```

Ye sahi hai. Par ye har character par 52 tulna karta hai, aur lambi list galat type karna aasan hai: ek letter chhoota aur ginti galat. Letter codes kram me hain, to ek **range check** poori list ki jagah le sakta hai.

### Optimal

1. `isVowel(c)`: agar `c` capital hai, use `c − 'A' + 'a'` se chhota karo. Phir `c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'` lautao.
2. `isLetter(c)`: `(c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')`. Do ranges, har case ke liye ek.
3. `countVowels(s)` har us `c` par 1 jodta hai jahan `isVowel(c)` true hai.
4. `countConsonants(s)` har us `c` par 1 jodta hai jahan `isLetter(c)` true hai **aur** `isVowel(c)` false hai.

Chalo `Chalo, Pune 2!` par haath se chalate hain, index 0 se shuru karke:

- `C`: capital hai, `c` banta hai; vowel nahi; letter hai, to consonants `1`.
- `h`: vowel nahi, letter hai: consonants `2`.
- `a`: vowel: vowels `1`.
- `l`: consonants `3`.
- `o`: vowels `2`.
- `,` aur space: letters nahi, chhod diye.
- `P`: `p` banta hai, consonants `4`. `u`: vowels `3`. `n`: consonants `5`. `e`: vowels `4`.
- Space, `2` aur `!`: chhod diye.

Jawab `4 5` hai, jaisa chahiye tha.

Ek galat raasta jo dekhna chahiye: "kya ye letter hai?" jaanchne ka ek jaldi wala tareeka hai `c >= 'A' && c <= 'z'`, yaani `A` se `z` tak ek range. Ye saaf dikhta hai, par `Z` (90) aur `a` (97) ke beech chhe signs rehte hain: `[ \ ] ^ _` aur `` ` ``. Is check se `_` consonant gin liya jaayega. **Seekh: chhote aur capital letters codes ke do alag block hain, isliye unhe do ranges se jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `isVowel` capitals sambhalta hai? Haan, pehle chhota karta hai.
- Kya consonant ka letter hona zaroori hai? Haan, do range checks.
- Kya hum poori line `getline` ya `readLine` se padhte hain, ek word nahi? Haan.
- Java me kya `c − 'A' + 'a'` ko wapas `char` me cast karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har baar jab koi counter badhta hai, aur kis character ki wajah se. Code line par do baar chalta hai: pehle `countVowels`, phir `countConsonants`.

[[visual:vowel-consonant-dry-run]]

### Time complexity kya hai?

Har function line par ek baar chalta hai aur har character par kuch hi tulna karta hai, to `n` characters ki line ke liye time complexity `O(n)` hai.

### Space complexity kya hai?

`O(1)` extra: do counters. Line khud input hai.

### Dilchasp observations

- Do nahi, teen groups: vowel, consonant, aur "letter nahi". Zyaadatar bugs teesra group bhoolne se aate hain.
- Pehle chhota karne se `isVowel` ka kaam aadha ho jaata hai.
- Chhote helper functions (`isVowel`, `isLetter`) counting functions ko statement jaisa padhne laayak banate hain.

### Aam galtiyan

- Sirf `a e i o u` jaanchna, jisse capital vowels consonants ban jaate hain.
- Har non-vowel ko consonant ginna, jisse spaces aur digits jud jaate hain.
- `cin >> s` ya `next()` se padhna, jo pehle space par ruk jaata hai.
- Letters ke liye ek hi range `'A'..'z'` lena.

### Edge cases jo hamare tests jaanchte hain

Bina letters ki line, sirf vowels, sirf consonants, bina vowel ka word (`Rhythm`), dono case me `y`, `Z` aur `a` ke beech ke signs, spaces se bhari lines, aur 10^5 characters ki lines.

### Interview follow-ups

- "Har vowel alag-alag gino." 5 counters lo, ya chhota karne ke baad `c − 'a'` se index hone wala 26-box count array.
- "Line se saare vowels hata do." Ek nayi string banao aur sirf wo characters rakho jahan `isVowel` false hai.

**Reflection naye idea ko purane se jodta hai: character ka group pehchaanna wahi range check hai jo tumne numbers ke liye kiya tha, kyunki character ek number hai.**
