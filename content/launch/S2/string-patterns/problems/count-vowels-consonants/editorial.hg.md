## Samasya

**Har word ke liye print karo ki kitne letters vowels hain (`a e i o u`, small ya capital) aur kitne consonants. `y` consonant hai. `isVowel(c)` aur `countVowels(w)` likho.**

```text
Input     Output
3         2 3
Mango     0 3
SKY       2 2
Idli
```

`Mango` me `a` aur `o` hain: 2 vowels, 3 consonants. `SKY` me ek bhi vowel nahi, kyunki yahan `Y` consonant hai. `Idli` capital `I` se shuru hota hai, aur capital vowel bhi vowel hi hai: 2 aur 2.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle letter case ke baare me poochho. "Kya input me capital letters ho sakte hain?" ek shabd ke jawab wala sawaal hai, aur aksar yahi tay karta hai ki tumhara hal sahi hai ya nahi.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **words** milte hain, har line me ek.
- Word me **sirf letters** hain, aur wo **small ya capital** ho sakte hain, ek hi word me mile-jule bhi.
- Vowels **theek paanch letters** hain: `a e i o u`. Is samasya me **`y` vowel nahi** hai.
- Har word ke liye hum **do numbers** print karte hain: pehle vowels, phir consonants.
- Samasya **do functions** maangti hai: `isVowel` ek letter ke baare me sawaal ka jawab deta hai, aur `countVowels` use poore word par lagata hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isVowel(char c) {
    // true for a e i o u, small or capital
}

int countVowels(const string& w) {
    // walk the word and count the letters where isVowel says yes
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek letter, phir ek word), bahar kya aata hai (true ya false, phir ek ginti), aur kaun kise bulata hai.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Usme 1 se 60 letters hain.
- Kya word me digits ya spaces ho sakte hain? **Nahi**. Sirf letters.
- Kya word me dono case mil sakte hain, jaise `bAnAnA`? **Haan.**
- Kya `y` vowel hai? **Nahi**, yahan hamesha consonant.
- Kitne words? **10^4 tak.**

> **Note:** Har letter ya to vowel hai ya consonant. To hume sirf ek group ginna hai. Doosra group word ki length me se pehli ginti ghatane par mil jaata hai.

### Output ke baare me sawaal

- Har word ke liye ek line, input ke kram me.
- Do numbers, beech me ek space. Jis word me koi vowel nahi, wo pehle `0` print karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Mango   ->  2 3
```

**Kyun ye example?** Sabse aasan case: small vowels wala ek normal word. Ye basic ginti aur consonants ke liye ghatana dono jaanchta hai.

```text
SKY     ->  0 3
```

**Kyun ye example?** Ek bhi vowel nahi, sab capitals, aur ek `Y`. Jo hal `y` ko vowel maanta hai, wo `1 2` print karega.

```text
Idli    ->  2 2
```

**Kyun ye example?** Pehla letter **capital vowel** hai. Jo hal sirf small `a e i o u` check karta hai, wo `I` ko consonant ginega aur `1 3` print karega.

Haath se hum `Idli` chalayenge, kyunki capital `I` wahi jaal hai jisme zyada log phanste hain.

Kuch observations:

- Hume **har** letter dekhna hai. Vowel kahin bhi ho sakta hai.
- Letter ka case badalne se uska vowel hona nahi badalta. To hum **pehle letter ko small bana sakte hain**, aur phir sirf paanch tulna chahiye.
- Consonants ke liye alag kaam nahi: `consonants = length - vowels`.

### Brute force

Sabse seedha idea: word ki ek small copy banao, phir har vowel ko alag pass me gino, aur paanchon ginti jodo.

```python
def count_vowels(w):
    small = w.lower()
    return small.count("a") + small.count("e") + small.count("i") + small.count("o") + small.count("u")
```

Ye sahi hai. Par ye word ko paanch baar chalta hai, ek nayi string banata hai, aur wo helper wala idea chhupa deta hai jiski practice hume karni hai: ek function jo ek letter ke baare me sawaal ka jawab de.

### Optimal

Pehle chhota sawaal: kya ek letter vowel hai? Use small banao, phir paanch vowels se compare karo.

```python
def is_vowel(c):
    return c.lower() in "aeiou"
```

C++ me ye `char lower = tolower(c);` hai, aur uske baad `||` se jude paanch `==` checks. Java me `Character.toLowerCase(c)`.

Ab word: use ek baar chalo, aur har baar jab `is_vowel` haan kahe, 1 jodo.

```python
def count_vowels(w):
    v = 0
    for c in w:
        if is_vowel(c):
            v += 1
    return v
```

Chalo `Idli` par haath se chalate hain, index 0 se shuru karke:

- `w[0] = 'I'`. Small roop `i`, jo `aeiou` me hai. To `v = 1`.
- `w[1] = 'd'`. Small roop `d`, vowel nahi. `v` 1 hi rehta hai.
- `w[2] = 'l'`. Vowel nahi. `v` 1 hi rehta hai.
- `w[3] = 'i'`. Vowel hai. To `v = 2`.
- Word khatam. `countVowels` 2 lautata hai, aur consonants `4 - 2 = 2` hain. Hum `2 2` print karte hain.

> **Note:** Humne capital vowels ke liye koi check likha hi nahi. Pehle letter ko small banane se das cases (`a`, `A`, `e`, `E`, ...) paanch ban gaye. Kai cases ko kam cases me badalna rakhne layak aadat hai.

Ek galat raasta jo dekhna chahiye: kai log pehle `c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u'` likhte hain aur use `Mango` par test karte hain. Wo chal jaata hai, to aage badh jaate hain. Phir `Idli` `1 3` print karta hai. **Seekh: jab input me dono case ho sakte hain, to code par bharosa karne se pehle capital vowel wala ek word test karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `isVowel` capital letters sambhalta hai? Haan, wo pehle letter ko small banata hai.
- Kya `y` vowel list se bahar hai? Haan, sirf paanch letters.
- Kya har word ke liye `v` 0 se shuru hota hai? Haan, `v` `countVowels` ka local variable hai.
- Kya pehle vowels aur phir consonants print hote hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har mila hua vowel, aur har word ke liye kya print hua.

[[visual:vowels-dry-run]]

### Time complexity kya hai?

Har letter ek baar zyada se zyada paanch tulna ke saath check hota hai, to har word `O(length)` leta hai aur kul time complexity `O(total length of all words)` hai.

### Space complexity kya hai?

`O(1)` extra: ek counter. Output ka text bhi hum rakhte hain.

### Dilchasp observations

- `isVowel` jaisa chhota helper ginti wale loop ko English jaisa padhne layak bana deta hai: "agar vowel hai, ek jodo".
- Ek group gino aur ghatao, ye aam trick hai. Isse ek doosre function ki zaroorat bhi nahi padti jo pehle se alag jawab de sakta tha.
- Letter ko pehle small banana wahi idea hai jo `c - 'a'` hai: data ko aasan roop me badlo, phir logic chhota ho jaata hai.

### Aam galtiyan

- Sirf small vowels check karna, jisse capital vowels chhoot jaate hain.
- `y` ko vowel ginna. English class me ye kabhi vowel jaisa sunai deta hai, par yahan niyam saaf hai.
- Consonants ko "small letters jo vowel nahi" ginna, jisse har capital consonant chhoot jaata hai.
- Words ke beech ginti reset karna bhool jaana, jab counter function ke bahar likha ho.

### Edge cases jo hamare tests jaanchte hain

Sirf `y` aur `Y` wale words, dono case me sirf vowels wale words, capital vowel se shuru hone wale words, ek letter ke words, poore 60 letters ke words, aur ek test me 10,000 words.

### Interview follow-ups

- "Agar text me digits aur spaces bhi hon to?" Tab consonants `length - vowels` nahi rahte; `isalpha` se un letters ko gino jo vowel nahi.
- "Kaunsa vowel sabse zyada baar aata hai?" 5 boxes ka count array lo, ya 26 boxes ka aur sirf vowels dekho.

**Reflection naye idea ko purane se jodta hai: `isVowel` ek character ke baare me sawaal hai, aur `countVowels` wahi purana counter loop hai jo ye sawaal baar-baar poochhta hai.**
