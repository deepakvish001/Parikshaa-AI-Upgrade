## Samasya

**Har jodi ke liye `SAME` print karo agar dono words bilkul ek hi text hain, warna `DIFFERENT`. Function `sameWord(a, b)` likho.**

```text
Input              Output
3                  SAME
meera meera        DIFFERENT
meera Meera        DIFFERENT
rohan rohit
```

Line 1 ek hi text hai. Line 2 sirf ek capital `M` me alag hai, aur itna kaafi hai. Line 3 me same length ke do naam hain jo phir bhi alag hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Kisi bhi string comparison ka pehla sawaal hai "kya case maayne rakhta hai?", aur jawab code badal deta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **lines** milti hain, aur har line me **do words** hain.
- Har line par hum ek haan/na sawaal ka jawab dete hain: **kya ye ek hi text hain?**
- "Ek hi text" matlab **same length** aur **har index par same character**.
- **Case maayne rakhta hai**: `m` aur `M` alag characters hain (codes 109 aur 77).

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool sameWord(const string& a, const string& b) {
    // true if a and b hold exactly the same text
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (do words), bahar kya aata hai (true ya false), aur harness use `SAME` ya `DIFFERENT` me badal deta hai.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Har word me kam se kam 1 letter hai.
- Word kitna lamba ho sakta hai? **30 letters tak.**
- Kya dono words ki length alag ho sakti hai? **Haan**. Tab wo pakka `DIFFERENT` hain.
- Kya case maayne rakhta hai? **Haan.**

### Output ke baare me sawaal

- Har jodi ke liye ek line, `SAME` ya `DIFFERENT`, capital letters me, input ke kram me.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
meera meera  ->  SAME
```

**Kyun ye example?** Sabse aasan haan. Har index par same letter hai.

```text
rohan rohit  ->  DIFFERENT
```

**Kyun ye example?** Same length, alag text. Jo idea sirf length dekhta hai, wo yahan fail hota hai.

```text
meera Meera  ->  DIFFERENT
```

**Kyun ye example?** Words sirf case me alag hain. Jo idea pehle lowercase karta hai, wo yahan fail hota hai.

Chalo `rohan` aur `rohit` ko haath se compare karte hain, index 0 se shuru karke:

- lengths: 5 aur 5, barabar, isliye andar dekhna padega;
- index 0: `r` aur `r`, barabar;
- index 1: `o` aur `o`, barabar;
- index 2: `h` aur `h`, barabar;
- index 3: `a` aur `i`, **alag**. Hum ruk sakte hain: jawab `DIFFERENT` hai.

Kuch observations:

- Agar lengths alag hain, to jawab turant `DIFFERENT` hai.
- Warna hum dono words saath-saath chalte hain aur **pehle** alag index par ruk jaate hain.
- Agar bina farak ke end tak pahunch gaye, to words `SAME` hain.

### Brute force

Wo haath ka run khud ek algorithm hai:

```python
def same_word(a, b):
    if len(a) != len(b):
        return False
    for i in range(len(a)):
        if a[i] != b[i]:
            return False
    return True
```

Ye sahi hai, aur har jodi par iski keemat `O(length)` hai. Dhyan do ki length check pehle aata hai, isliye `b[i]` kabhi `b` ke end ke baahar nahi padha jaata.

### Optimal

Har bhasha me ye walk pehle se bana hua hai, jaancha hua aur tez:

```python
def same_word(a, b):
    return a == b
```

- **C++**: `a == b` do `std::string` ka text compare karta hai.
- **Python** aur **JavaScript**: `a == b` (JavaScript me `===`) text compare karta hai.
- **Java**: `a.equals(b)`. **Kabhi `==` nahi.**
- **C**: `strcmp(a, b) == 0`.

Time hamare loop jitna hi hai, par galti karne ko kuch bachta nahi.

Ek galat raasta jo dekhna chahiye, aur Java ka sabse bada string jaal: `a == b` likhna. Do `String` objects par `==` poochhta hai "kya ye memory me ek hi object hain?", na ki "kya inme same text hai?". Input se padhe do words hamesha do naye objects hote hain, isliye `meera == meera` false hai aur program har barabar jodi par `DIFFERENT` print karta hai. Ye tumhare apne code ke chhote test me pass bhi ho sakta hai, kyunki program me likhe do string literals ek hi object share kar sakte hain. **Seekh: Java me text `equals` se compare karo; `==` numbers aur characters ke liye rakho.**

> **Note:** Yahan C++ aur Java ka code lagbhag ek jaisa dikhta hai, par matlab alag hai. Jab bhasha badlo, to strings par `==` ka matlab sabse pehle jaanchne wali cheezon me se hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Java: `==` nahi, `equals`? Haan.
- Kahin lowercase to nahi kiya? Nahi, kyunki case maayne rakhta hai.
- Kya output `SAME` / `DIFFERENT` capitals me likha hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: har jodi, `sameWord` kya lautata hai, aur kya print hota hai.

[[visual:same-word-dry-run]]

### Time complexity kya hai?

Text comparison pehle farak par ruk jaata hai, to iski keemat zyada se zyada `O(length)` hai. Saari jodiyon par Time complexity `O(t · |s|)` hai, jo input ka size hi hai.

### Space complexity kya hai?

Padhe ja rahe do words ke alawa `O(1)` extra.

### Dilchasp observations

- Built-in comparison theek hamara brute-force walk karta hai. Andar kya hota hai ye jaanne se uski keemat pata chalti hai.
- Pehle length check karna jaldi `DIFFERENT` bolne ka sasta tareeka hai, aur ye har index ko safe rakhta hai.
- Barabar text aur barabar object do alag idea hain. Java tumse chunwata hai; C++ aur Python tumhare liye text chun lete hain.
- Do lambe barabar words ke comparison ko har letter dekhna padta hai, kyunki aakhri letter phir bhi alag ho sakta hai. Isiliye worst case poori length hai, 1 kadam nahi.

### Aam galtiyan

- Strings ke liye Java me `a == b`.
- Sirf lengths compare karna.
- Jab case maayne rakhta ho tab dono words lowercase kar dena.
- C me do `char` arrays par `a == b` likhna, jo unke address compare karta hai.

### Edge cases jo hamare tests jaanchte hain

Barabar one-letter words, 30 letters ke sabse lambe words jo sirf aakhri letter me alag hain, sirf case me alag words, ek word doosre ki shuruaat, same letters alag kram me, aur lagatar kai barabar jodiyan.

### Interview follow-ups

- "Case ki parwah kiye bina compare karo." Pehle dono ko lowercase karo, ya Java me `equalsIgnoreCase` lo.
- "Batao dictionary me kaunsa word pehle aata hai." Uske liye `compare` / `compareTo` chahiye, is chapter ki agli samasya.
- "Bahut saare naam hain, batao kya koi do barabar hain." Har jodi compare karna chalta hai par dheema hai; aage ke chapters iske liye sorting aur hashing dikhaate hain.

**Reflection naye idea ko purane se jodta hai: do strings compare karna wahi index walk hai jo do arrays compare karne me hota hai, aur bhasha ka `==` ya `equals` bas wo walk hamare liye kar deta hai.**
