## Samasya

**Lowercase word ke har letter ko alphabet ke agle letter se badlo, jahan `z` ke baad `a` aata hai. Function `shiftWord` ke andar function `nextLetter` ka use karo.**

```text
Input      Output
bazaar     cbabbs
```

`b` `c` banta hai, har `a` `b` banta hai, `r` `s` banta hai, aur beech wala `z` ghoom kar `a` ban jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "`z` ke baad kya aata hai?" wahi sawaal hai jo is problem ko tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume lowercase letters ka **ek word** milta hai.
- Har letter alphabet me **ek jagah aage** jaata hai.
- Alphabet **ghoom kar shuru par aata hai**: `z` ke baad `a`. Bas yahi ek mushkil letter hai.
- Hum **letters** print karte hain, codes nahi. Jawab utni hi lambai ka word hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
char nextLetter(char c) {
    // return the letter after c, and 'a' after 'z'
}

string shiftWord(const string& s) {
    // build a new word, letter by letter, with nextLetter
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki `nextLetter` ek letter par kaam karta hai aur `shiftWord` bas har letter ke liye use bulata hai.

### Word ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Usme kam se kam 1 letter hai.
- Kitna lamba ho sakta hai? **10^5 letters tak.** Ek pass kaafi hai, par har letter par koi dheema kaam nahi karna.
- Kya usme capitals, digits ya spaces ho sakte hain? **Nahi**. Sirf `a` se `z`.
- Kya letter dohra sakta hai? **Haan**. Har copy ek hi tarah aage jaati hai.

> **Note:** "Sirf lowercase" yahan ek asli vaada hai. Iska matlab `c - 'a'` hamesha 0 aur 25 ke beech hai, to group check ki zaroorat nahi.

### Output ke baare me sawaal

- Ek line, input jitni lambi.
- Har character phir se lowercase letter hai. Output me `{` ka matlab hai ki wrap chhoot gaya.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
mnop   ->  nopq
```

**Kyun ye example?** Ye sabse aasan case hai: koi `z` nahi, to "code me 1 jodo" har letter par chalta hai.

```text
zzzz   ->  aaaa
```

**Kyun ye example?** Har letter ghoomta hai. Agar wrap nahi hai, to poora output `{{{{` hoga.

```text
bazaar ->  cbabbs
```

**Kyun ye example?** Isme normal letters ke saath beech me ek `z` hai, to wrap sahi jagah aur sirf wahin hona chahiye. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- ASCII table me `'a'..'z'` codes 97 se 122 hain, **kram me aur beech me koi gap nahi**. To `a` se `y` tak `c + 1` agla letter hai.
- `'z' + 1` 123 hai, jo `{` hai. Isiliye `z` par dhyan chahiye.
- Har letter **apne aap me** sambhala jaata hai. Padosi letters se farak nahi padta.

### Brute force

Sabse seedha idea: alphabet ko likh lo, aakhir me ek extra `a` ke saath, aur har letter usme dhoondho.

```python
ALPHABET = "abcdefghijklmnopqrstuvwxyza"

def next_letter(c):
    return ALPHABET[ALPHABET.index(c) + 1]
```

`z` ke liye `index` jagah 25 deta hai, aur jagah 26 par extra `a` hai. Ye sahi hai. Par `index` har letter par 26 jagah tak scan kar sakta hai, aur extra `a` ek trick hai jo asli idea chhupa deta hai.

### Optimal

Chalo letter ko 0 se 25 ki **position** banate hain, use aage badhaate hain, aur wapas letter banate hain:

- position: `c - 'a'` (`a` ke liye 0, `z` ke liye 25);
- ek kadam aage: `position + 1` (ab 1 se 26);
- wrap: `% 26`, jo 26 ko 0 bana deta hai aur 1 se 25 ko waisa hi chhodta hai;
- wapas letter: `'a' + new position`.

```python
def next_letter(c):
    pos = ord(c) - ord("a")
    return chr(ord("a") + (pos + 1) % 26)
```

C++ aur Java me yahi line hai `(char)('a' + (c - 'a' + 1) % 26)`. Cast zaroori hai: Java me `'a' + ...` ek `int` hai, aur `int` digits ki tarah print hota hai.

Chalo `bazaar` par haath se chalate hain, index 0 se shuru karke:

- `b`: position 1, 1 + 1 = 2, 2 % 26 = 2, to `c`.
- `a`: position 0, 0 + 1 = 1, to `b`.
- `z`: position 25, 25 + 1 = 26, 26 % 26 = 0, to `a`. Yahi wrap hai.
- `a`: `b`. `a`: `b`.
- `r`: position 17, 18, to `s`.

Naya word hai `cbabbs`.

> **Note:** "Position, badlao, `% 26`, wapas letter" wala pattern yaad kar lo. Yahi chaar kadam 3 se, 13 se ya kisi bhi number se shift karte hain.

Ek galat raasta jo dekhna chahiye: Java me pehli koshish aksar `res.append('a' + (c - 'a' + 1) % 26)` hoti hai. Formula sahi hai, par `StringBuilder.append(int)` number jodta hai, to `bazaar` `9998979898115` print karta hai. **Seekh: `char` par arithmetic `int` deta hai. Store ya print karne se pehle `(char)` se wapas cast karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `nextLetter` `% 26` se pehle `'a'` ghatata hai? Haan. Khud code ka `% 26` galat letters deta hai.
- Kya wo result ko `char` me cast karta hai? Haan.
- Kya `shiftWord` **har** letter ke liye `nextLetter` bulata hai, aakhri ke liye bhi? Haan.
- Kya C++ me hum jawab `string` par `+=` se banate hain (tez), har baar poora word copy karke nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har letter, wo kya banta hai, aur naya word kaise badhta hai.

[[visual:next-letter-dry-run]]

### Time complexity kya hai?

Har letter par ek ghatao, ek jod, ek `%` aur ek cast, to har letter `O(1)` aur `n` letters ke word ki time complexity `O(n)` hai.

### Space complexity kya hai?

Naye word ke liye `O(n)`. Baaki sab `O(1)` hai.

### Dilchasp observations

- `% 26` alphabet ko ek **gol ghera** bana deta hai. Yahi trick ghadi ke ghante 12 ke baad ghumaati hai.
- Wrap sirf **position** par chalta hai, code par nahi. `(c + 1) % 26` dono ko mila deta hai aur bekaar jawab deta hai.
- `nextLetter` ko words ke baare me kuch nahi pata. `shiftWord` ko letters ke baare me kuch nahi pata. Har function ek kaam karta hai.

### Aam galtiyan

- Wrap bhool jaana, jisse `z` `{` ban jaata hai.
- Java me `(char)` cast bhool jaana, jisse numbers print hote hain.
- Position ki jagah code ka `% 26` lena.
- `if (c == 'a') ... else if (c == 'b') ...` ki lambi chain likhna. Jahan ek line kaafi hai wahan 26 branches.

### Edge cases jo hamare tests jaanchte hain

Akela `z`, akela `a`, sirf `z` wale words, shuru me aur aakhir me `z`, poora alphabet, dohraye letters, aur 100,000 letters ke words, kuch me aakhri letter `z`.

### Interview follow-ups

- "`k` jagah shift karo, jahan `k` bada ho sakta hai." `(c - 'a' + k) % 26` lo, aur pehle `k % 26` le lo.
- "Ek letter peeche jao." `(c - 'a' + 25) % 26` lo, taaki `a` bina negative number ke `z` par jaaye.

**Reflection naye idea ko purane se jodta hai: letter ki position par `% 26` wahi ghoom-kar-shuru hai jo array index par `% n`.**
