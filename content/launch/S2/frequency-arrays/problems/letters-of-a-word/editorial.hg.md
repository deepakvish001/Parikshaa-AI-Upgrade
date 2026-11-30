## Samasya

**Hume lowercase letters ka ek word milta hai. Function `countLetters(word)` ke andar har letter ko `26` boxes ke count array me ginna hai, taaki word me aane wala har letter apne count ke saath, `a` se `z` tak, print ho.**

```text
Input          Output
rasgulla       a 2
               g 1
               l 2
               r 1
               s 1
               u 1
```

Word me do `a` aur do `l` hain, aur `g`, `r`, `s` aur `u` ek-ek. Letters `a` se `z` ke kram me aate hain, word ke kram me nahi.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. "Sirf lowercase letters?" yahi sawaal batata hai ki kitne boxes chahiye.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek word** milta hai, sirf letters `a` se `z`.
- Hum **`26` boxes ka count array** lautate hain. Box `0` `a` ke liye, box `25` `z` ke liye.
- Harness un letters ko print karta hai jinka count **`0` se zyada** hai, box `0` se box `25` tak. To kram **alphabet ka kram** hai, aur ye boxes ke kram se muft me milta hai.
- Jo letter word me nahi hai, wo **print nahi hota**.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> countLetters(const string& word) {
    vector<int> cnt(26, 0);
    // for each letter: find its box, add 1
    return cnt;
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek word), bahar kya aata hai (26 counts), aur asli sawaal ye hai: **letter kis box me jaata hai?**

### Word ke baare me sawaal

- Kya ye khaali ho sakta hai? **Nahi**. Kam se kam 1 letter hai.
- Kitna lamba ho sakta hai? **10^5 letters tak.**
- Kya letters dohra sakte hain? **Haan**.
- Kya capital letters, digits ya spaces ho sakte hain? **Nahi**. Sirf `a` se `z`.

### Letters ke baare me sawaal

- Kitne alag letters ho sakte hain? **Zyada se zyada 26.** To count array ko kabhi 26 se zyada boxes nahi chahiye.
- Computer ke liye letter kya hai? **Ek chhota number.** C++ aur Java me `char` ek number hai: `'a'` `97` hai, `'b'` `98` hai, aur `'z'` `122` hai.

> **Note:** Doosra jawab hi chaabi hai. Letter `'a'` number `97` hai, `0` nahi. `a` ke liye box `0` paane ke liye hum ghatate hain: `'a' - 'a' = 0`, `'b' - 'a' = 1`, `'z' - 'a' = 25`. Ye lesson wali offset trick hai, letters par lagi hui.

### Output ke baare me sawaal

- Har aane wale letter ki ek line: letter, ek space, count. Zyada se zyada 26 lines.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
rasgulla   ->  a 2, g 1, l 2, r 1, s 1, u 1
```

**Kyun ye example?** Isme dohraav hai (`a` aur `l`), aur iska pehla letter `r` hai, jo alphabet me pehla nahi. Print hone wala kram saaf taur par word ka kram nahi hai.

```text
pizza      ->  a 1, i 1, p 1, z 2
```

**Kyun ye example?** Ye `z`, aakhri box, aur `a`, pehla box, dono use karta hai. Count array ke dono sire jaanch me aa jaate hain.

```text
a          ->  a 1
```

**Kyun ye example?** Sabse chhota word. Ek letter, ek line, box `0`.

Haath se chalane ke liye hum `rasgulla` lenge. Ye chhota hai, letters dohraata hai, aur iska kram mila-jula hai.

Kuch observations:

- Har letter theek ek box me `1` jodta hai. Saare boxes ka jod word ki lambai hai.
- Word me letters ka kram counts ke liye zaroori nahi.
- Output ka kram boxes se aata hai. Box `0` se box `25` tak chalna `a` se `z` tak chalna hai.

### Brute force

Sabse seedha idea: `a` se `z` tak har letter ke liye poora word chalo aur wo letter gino.

```python
for letter in "abcdefghijklmnopqrstuvwxyz":
    c = word.count(letter)
    if c > 0:
        print(letter, c)
```

Ye sahi hai, aur kram bhi sahi hai kyunki bahar wala loop `a` se `z` jaata hai. Par ye word ko 26 baar chalta hai. `10^5` letters ke liye ye `2.6·10^6` kadam hain, jo yahan theek hai; bade alphabet par, ya sawaal badalne par, ye aadat dheemi pad jaati hai. Aur ye wo idea chhupa deta hai jo hume chahiye: ek walk jo har letter ko uske box me daal de.

### Optimal

Hum word ko ek baar chalte hain. Har letter `ch` ka box `k = ch - 'a'` hai, aur hum `cnt[k] += 1` karte hain. Python me letter number nahi hai, isliye `ord(ch) - ord("a")` likhte hain.

```python
def count_letters(word):
    cnt = [0] * 26
    for i in range(len(word)):
        ch = word[i]
        k = ord(ch) - ord("a")
        cnt[k] += 1
    return cnt
```

Chalo `rasgulla` par haath se chalate hain, index `0` se shuru karke:

- `i = 0`, `ch = r`: `k = 114 - 97 = 17`. `cnt[17] = 1`.
- `i = 1`, `ch = a`: `k = 0`. `cnt[0] = 1`.
- `i = 2`, `ch = s`: `k = 18`. `cnt[18] = 1`.
- `i = 3`, `ch = g`: `k = 6`. `cnt[6] = 1`.
- `i = 4`, `ch = u`: `k = 20`. `cnt[20] = 1`.
- `i = 5`, `ch = l`: `k = 11`. `cnt[11] = 1`.
- `i = 6`, `ch = l`: `k = 11` phir se. `cnt[11] = 2`.
- `i = 7`, `ch = a`: `k = 0` phir se. `cnt[0] = 2`.

Ab harness boxes ko `0` se `25` tak chalta hai aur bhare hue print karta hai: box `0` `a 2` hai, box `6` `g 1`, box `11` `l 2`, box `17` `r 1`, box `18` `s 1`, box `20` `u 1`. Yahi expected output hai.

Ek galat raasta jo dekhna chahiye: pehli koshish me log aksar `cnt[ch]++` likhte hain, bina `- 'a'` ke. C++ aur Java me ye compile ho jaata hai, kyunki `char` ek number hai. Par `'r'` `114` hai, aur array me sirf boxes `0` se `25` hain. Java `ArrayIndexOutOfBoundsException` ke saath ruk jaata hai; C++ aisi memory me likhta hai jo hamari nahi. Doosra galat raasta word chalte-chalte print karna hai, har letter ke pehli baar milne par. Counts sahi hain, par `rasgulla` pehle `r` print karta hai. **Seekh: box number letter minus `'a'` hai, aur alphabet ka kram boxes chalne se aata hai, word chalne se nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya array me theek `26` boxes hain? Haan.
- Kya box `ch - 'a'` hai, taaki `a` `0` ho aur `z` `25`? Haan.
- Kya word ka har letter gina gaya, aakhri bhi? Haan, `i` `len(word) - 1` tak jaata hai.
- Kya hum array lautate hain? Haan; print harness karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko letter-dar-letter dekhte hain: har letter kis box me jaata hai, aur boxes kaise bharte hain.

[[visual:letters-of-a-word-dry-run]]

### Time complexity kya hai?

Word par ek walk, aur har kadam ek ghatana aur ek jodna, to time complexity `O(n)` hai. Phir harness `26` boxes chalta hai, jo `O(1)` hai.

### Space complexity kya hai?

`O(1)` extra: 26 boxes, word chahe kitna bhi lamba ho.

### Dilchasp observations

- Letter ek chhota number hai, aur `ch - 'a'` `a..z` ko `0..25` bana deta hai. Ye wahi offset trick hai jo `-50` se shuru hone wale temperatures ke liye `x + 50` thi.
- Output sorted hai, par humne kuch sort nahi kiya. Boxes pehle se kram me hain.
- 26 counts ka jod word ki lambai hai: debug karte waqt ek jaldi jaanch.

### Aam galtiyan

- `cnt[ch - 'a']` ki jagah `cnt[ch]`: Java me range ke bahar, C++ me memory ka nuksaan.
- Boxes ke kram ki jagah word ke kram me print karna.
- `26` ki jagah `25` boxes banana, to `z` ka box hi nahi.
- Python me `word[i] - "a"` likhna, jo error hai: `ord` lagao.

### Edge cases jo hamare tests jaanchte hain

Ek letter ka word, letters `a` aur `z`, `a` se `z` tak har letter, ulte alphabet kram ka word, ek letter `100000` baar, aur lambe random words.

### Interview follow-ups

- "Kya do words anagram hain?" Dono words gino aur 26 boxes milao.
- "Capital letters bhi?" 52 boxes lo, ya pehle har letter ko lowercase karo.

**Reflection naye idea ko purane se jodta hai: letter bas ek chhota number hai, to lesson wala count array ek ghatane se words par chal jaata hai.**
