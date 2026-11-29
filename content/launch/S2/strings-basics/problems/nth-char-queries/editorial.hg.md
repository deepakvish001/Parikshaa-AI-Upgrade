## Samasya

**Tumhe ek word `s` aur `q` sawaal milte hain. Har sawaal ek jagah `i` hai, 1 se ginkar. `s` ka `i`-th character print karo, ya `OUT` agar word `i` se chhota hai. Function `nthChar(s, i)` likho.**

```text
Input                    Output
gulmohar                 g
6                        r
1 8 4 9 1000000000 5     m
                         OUT
                         OUT
                         o
```

`gulmohar` me 8 letters hain. Jagah 1 par `g` hai aur jagah 8 aakhri letter `r` hai. Jagahein 9 aur 1000000000 hain hi nahi, to `OUT`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab samasya "4th item" ki baat kare, to hamesha poochho: ginti 0 se shuru hoti hai ya 1 se? Jawab har index ko ek se khiska deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek word** `s` aur **`q` sawaal** milte hain.
- Sawaal ek **jagah `i` hai jo 1 se ginti hai**. 1st character aage hai.
- Agar jagah hai, to **wo character** print karo. Agar nahi, to **`OUT`** print karo.
- Sawaal **bahut bade** ho sakte hain, `10^9` tak, word ke end se bahut aage.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
string nthChar(const string& s, int i) {
    // return the i-th character (counting from 1) as a string,
    // or "OUT" if there is no such character
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (word aur ek jagah), bahar kya aata hai (ek character ya `OUT`), aur ye ki word kahan khatam hota hai ye jaanne ke liye length `n` chahiye.

### Word ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Usme kam se kam 1 letter hai.
- Kitna lamba ho sakta hai? **10^5 letters tak.**
- Kaunse characters? **English letters**, capital aur small.

### Jagahon ke baare me sawaal

- Kya jagah 0 ya negative ho sakti hai? **Nahi**. `i` kam se kam 1 hai.
- Kya wo length se badi ho sakti hai? **Haan**, `10^9` tak.
- Kya `10^9` ek `int` me aata hai? **Haan**: `int` lagbhag `2.1 · 10^9` tak jaata hai.
- Kya wahi jagah do baar poochhi ja sakti hai? **Haan.**

> **Note:** Word se bada sawaal input ki galti nahi hai. Ye ek normal case hai jiska normal jawab hai, `OUT`. Code ko string chhoone se pehle ise sambhaalna hoga.

### Output ke baare me sawaal

- Har sawaal ki ek line, kram se: ek character, ya teen letters `OUT`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
gulmohar, i = 4   ->  m
```

**Kyun ye example?** Beech ki ek jagah. Ye hume "4th" ko index me badalne par majboor karta hai: `g u l m` index `0 1 2 3` hain, to 4th letter index `3` par hai.

```text
gulmohar, i = 8   ->  r
```

**Kyun ye example?** **Aakhri** jagah. Ye word ke andar hai, aur `<=` ki jagah `<` se likha range check ise galti se `OUT` keh deta hai.

```text
gulmohar, i = 9   ->  OUT
```

**Kyun ye example?** End se theek ek aage. Ye sabse chhoti jagah hai jo nahi hai, isliye ye check ki theek seema jaanchta hai.

Haath se hum teeno ko `gulmohar`, `n = 8` par chalayenge.

Kuch observations:

- Jagah `i` (1 se ginkar) **index `i − 1`** hai (0 se ginkar).
- Sahi indices `0` se `n − 1` hain, isliye sahi jagahein `1` se `n` hain.
- String hume kisi bhi index par turant koodne deti hai. Wahan tak chalne ki kabhi zaroorat nahi.

### Brute force

Sabse seedha idea: har sawaal ke liye word ko aage se chalo aur gino: 1, 2, 3, ... jab tak ginti `i` ke barabar na ho, ya word khatam na ho.

```python
def nth_char(s, i):
    pos = 0
    for ch in s:
        pos += 1
        if pos == i:
            return ch
    return "OUT"
```

Ye sahi hai, aur loop ka end `OUT` muft me deta hai. Par har sawaal poora word chal sakta hai: `10^5` letters aur `5 · 10^4` sawaalon ke saath, ye `5 · 10^9` kadam tak hai. Bahut dheema.

### Optimal

String boxes ki ek row hai, array jaisi, aur `s[k]` seedha box `k` par koodta hai. To hume bas sahi box aur ek check chahiye ki wo hai.

```python
def nth_char(s, i):
    n = len(s)
    if i < 1 or i > n:
        return "OUT"
    return s[i - 1]
```

Chalo ise `gulmohar`, `n = 8` par haath se chalate hain:

- `i = 4`: `4 > 8`? Nahi. `s[3]` lautao, jo `m` hai.
- `i = 8`: `8 > 8`? Nahi. `s[7]` lautao, jo `r` hai, aakhri letter.
- `i = 9`: `9 > 8`? Haan. `OUT` lautao. Hum `s[8]` kabhi nahi padhte.

> **Note:** Kram maayne rakhta hai: **pehle jaancho, phir padho**. Java me 8 letter ke word par `s.charAt(8)` exception deta hai. C++ me `s[999999999]` aisi memory padhta hai jo string ka hissa nahi; program kachra print kar sakta hai ya crash ho sakta hai, aur bug chhote tests me chhup sakta hai.

Ek galat raasta jo dekhne layak hai: "string index `i` hai, to jab `i < n` ho tab `s[i]` lautao". `gulmohar` par `i = 4` ke saath ye `s[4] = 'o'` deta hai, ek letter aage, aur `i = 8` `OUT` ban jaata hai. Har jawab khisak jaata hai. **Seekh: jab statement 1 se gine aur bhasha 0 se, to badlaav `i − 1` ek baar, ek jagah likho, aur har jagah wahi use karo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya check `i > n` hai (`i >= n` nahi), taaki aakhri jagah chale?
- Kya check `s[i − 1]` padhne se **pehle** hota hai?
- Kya hum **string** (`"m"`) lautate hain, taaki ek function character aur `OUT` dono lauta sake?
- C++ me kya hum `i` ko `s.size()` ki `int` copy se milate hain, taaki signed aur unsigned numbers na mile?

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har jagah, jo box wo maangti hai, aur jawab.

[[visual:nth-char-dry-run]]

### Time complexity kya hai?

Har sawaal ek tulna aur ek box par koodna hai: `O(1)`. Word padhna `O(n)` hai. Kul milakar Time complexity `O(n + q)` hai.

### Space complexity kya hai?

Word aur output ke alawa `O(1)` extra.

### Dilchasp observations

- "1-based jagah `i`" aur "0-based index `i − 1`" ek hi box batate hain. Inhe milana sabse aam off-by-one bug hai.
- Range check sasta hai, aur `OUT` aur crash ke beech poora farq wahi hai.
- Brute force chalta hai; optimal koodta hai. Strings aur arrays dono koodne dete hain, isiliye wo tez hain.

### Aam galtiyan

- `s[i − 1]` ki jagah `s[i]` lautana.
- Check ko `i < n` likhna, jisse aakhri character kho jaata hai.
- Koi check nahi, to bada `i` crash karta hai (Java) ya kachra padhta hai (C++).
- Har sawaal ke liye word chalna, jo kai sawaalon ke liye bahut dheema hai.

### Hamare tests kaunse edge cases jaanchte hain

1 letter ka word, jagahein 1 aur `n`, end ke theek baad wali jagah `n + 1`, `10^9`, wahi jagah do baar, capital aur small letters wale words, aur `5 · 10^4` sawaalon ke saath `10^5` letters ka word.

### Interview follow-ups

- "Aise sawaalon ka jawab do jo **end** se `i`-th character maangein." Wo index `n − i` hai, usi check `1 <= i <= n` ke saath.
- "Jagah `l` se jagah `r` tak ka substring lautao." `1 <= l <= r <= n` jaancho, phir C++ me `s.substr(l − 1, r − l + 1)` ya Java me `s.substring(l − 1, r)` lo.

**Reflection naye idea ko purane se jodta hai: string characters ka array hai, to "i-th character" bas "box i − 1, agar wo hai" hai, wahi bounds check jo humne arrays ke liye likha tha.**
