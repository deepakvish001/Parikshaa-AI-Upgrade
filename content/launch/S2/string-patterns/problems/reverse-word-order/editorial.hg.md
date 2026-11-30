## Samasya

**Small-letter words ki ek line, kaise bhi spaces. Words ko aakhri se pehle tak print karo, words ke beech ek space, kinaron par koi space nahi. `reverseWords(line)` likho.**

```text
Input:  "  rain  stops   play at lunch "
Output: "lunch at play stops rain"
```

Quotes sirf lines ke sire dikhate hain. Paanch words doosre kram me nikalte hain, aur har word ki apni spelling wahi rehti hai. Input ke bikhre spaces chale gaye.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jab output text ki line ho, to theek-theek poochho ki usme spaces kaise hone chahiye. "Words ke beech ek space, kinaron par koi nahi" wo niyam hai jise judge character-dar-character jaanchta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume andar spaces wali **ek poori line** milti hai, to hum poori line padhte hain.
- Input me kahin bhi **extra spaces** ho sakte hain: words ke beech, shuru me, end me.
- Hum **words ka kram** ulta karte hain, letters nahi. `stops` `stops` hi rehta hai.
- Output me do words ke beech **theek ek space** hai aur **kinaron par koi nahi**.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string reverseWords(const string& line) {
    // 1) collect the words
    // 2) build the answer from the last word to the first
}
```

Andar ka code abhi nahi pata. Par hume pehle se do alag kaam dikh rahe hain, aur unhe ek ke baad ek karne se har ek aasan rehta hai.

### Line ke baare me sawaal

- Kya line sirf spaces ki ho sakti hai? **Nahi**. Kam se kam 1 word.
- Words ke beech kai spaces? **Haan.**
- Shuru ya end me spaces? **Haan.**
- Words me sirf small letters? **Haan.**
- Kitni lambi? **10^5 characters tak.**

> **Note:** Input ke spaces aur output ke spaces do alag cheezein hain. Input ke spaces hum poori tarah phenk dete hain aur apne spaces likhte hain, har do words ke beech ek.

### Output ke baare me sawaal

- Ek line. Ek word ho to sirf wahi word.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
"hi there"        ->  "there hi"
```

**Kyun ye example?** Sabse aasan case: do words, ek space. Words jagah badal lete hain.

```text
"one two  three"  ->  "three two one"
```

**Kyun ye example?** Ye dikhata hai ki har word ke andar letters apne kram me rehte hain. Poori line ulti karne se `eerht  owt eno` milta, double space ke saath.

```text
"  ab   cd  "     ->  "cd ab"
```

**Kyun ye example?** Dono kinaron par spaces aur beech me chauda gap. Output me phir bhi theek ek space hona chahiye aur kinaron par kuch nahi.

Haath se hum `"  ab   cd  "` chalayenge, teeno me sabse bikhra hua.

Kuch observations:

- Hume **aakhri word pehle** chahiye, par hum line shuru se padhte hain. To print karne se pehle words ko **rakhna** padega.
- Ek baar words list me aa gaye, to ye arrays wala **reverse loop** hai: index `size - 1` se `0` tak neeche.
- Spacing ka niyam aasan hai agar aise socho: **jo pehla word print hota hai uske alawa har word se pehle ek space aata hai**.

### Brute force

Bhasha ke bane-banaye tools lo: list me todo, list ulti karo, single spaces se jodo.

```python
words = line.split()
words.reverse()
print(" ".join(words))
```

Ye sahi aur chhota hai. Par ye dono cheezein chhupa deta hai jinki yahan practice karni hai: list par reverse loop, aur haath se spaces bilkul sahi rakhna. C++ aur Java me ek line wala `join` nahi hai, to loop waise bhi chahiye.

### Optimal

Kadam 1: word reader se words ko ek list me padho, jo kitne bhi spaces chhod deta hai. Kadam 2: list par end se chalo aur har word jawab me jodo, uske pehle space tabhi jab jawab khaali na ho.

```python
def reverse_words(line):
    words = line.split()
    r = ""
    for k in range(len(words) - 1, -1, -1):
        if r != "":
            r += " "
        r += words[k]
    return r
```

Chalo `"  ab   cd  "` par haath se chalate hain:

- Word reader do spaces chhodta hai, `ab` padhta hai, teen spaces chhodta hai, `cd` padhta hai, aur aakhri spaces chhod deta hai. `words = [ab, cd]`.
- `k = 1`: `r` khaali hai, to space nahi. `r = cd`.
- `k = 0`: `r` khaali nahi, to ek space jodo, phir `ab`. `r = cd ab`.
- Loop khatam. Hum `cd ab` print karte hain: ek space, kinaron par kuch nahi.

> **Note:** "Pehle ke alawa har word se pehle space" aur "aakhri ke alawa har word ke baad space" dono sahi hain. Ek chuno aur use ek word wali line se check karo: jawab akela word hona chahiye.

Ek galat raasta jo dekhna chahiye: Java me `"a  b"` par `line.split(" ")` `["a", "", "b"]` deta hai. Agar in tukdon ko spaces se wapas jodo, to khaali tukda extra space ban jaata hai aur hum `b  a` print karte hain. **Seekh: jab input ke spaces bikhre hon, unhe kabhi output me copy mat karo. Sirf asli words jama karo, phir apne spaces likho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum sirf asli words jama karte hain, bina khaali tukdon ke? Haan, word reader spaces chhodta hai.
- Kya loop me index 0 shaamil hai? Haan, `k >= 0`.
- Kya pehle print hone wale ke alawa har word se pehle space hai? Haan.
- Kya har word ke letters waise hi rehte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: rakhe hue words, aur aakhri word se badhta hua jawab.

[[visual:reverse-words-dry-run]]

### Time complexity kya hai?

Words padhna har character ko ek baar dekhta hai, aur jawab banana har letter ko ek baar copy karta hai, to time complexity `O(length of the line)` hai.

### Space complexity kya hai?

`O(length)`: words ki list aur jawab ki string.

### Dilchasp observations

- Samasya do purane patterns ek ke baad ek hai: "line ko words me todo" aur "list par reverse loop".
- Pehle rakhna aur baad me print karna aam jawab hai jab bhi output ka kram input ka kram na ho.
- Apne spaces likhne se input ke saare bikhre cases ek hi case ban gaye.

### Aam galtiyan

- Poori line ke characters ulte karna, jisse words ulti spelling me nikalte hain.
- Single spaces par todkar extra spaces rakh lena.
- Reverse loop ko `k > 0` par rokna, jisse pehla word kho jaata hai.
- Har word ke baad space print karna, jisse line ke end me space reh jaata hai.

### Edge cases jo hamare tests jaanchte hain

Spaces ke baad ek word, har do words ke beech do spaces, barabar words, dono kinaron par spaces, ek-letter words (jahan letters ulte karna sahi lagta hai), 50,000 ek-letter words, 10^5 letters ka ek word, aur ek chhota word jiske dono taraf lagbhag 49,000 spaces hain.

### Interview follow-ups

- "Ise char array me in place karo." Poora array ulta karo, phir har word ko wapas ulta karo.
- "Words ke beech ke asli spaces rakho, sirf words badlo." Tab gaps ko bhi rakho, aur unhe words ke beech ulte kram me print karo.

**Reflection naye idea ko purane se jodta hai: line ke words ulte karna arrays wala reverse loop hai, jo un words par chalta hai jo reader ne hamare liye jama kiye.**
