## Samasya

**Small-letter words ke har jode ke liye `YES` print karo agar dono me wahi letters utni hi baar hain (kisi bhi kram me), warna `NO`. `isAnagram(a, b)` likho.**

```text
Input      Output
3          YES
tap pat    NO
ab abc     YES
on no
```

`tap` aur `pat` dono me ek `t`, ek `a` aur ek `p` hai. `ab` aur `abc` ki lengths alag hain, to wo match nahi kar sakte. `on` aur `no` wahi do letters hain, jagah badli hui.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code se pehle "anagram" ko apne shabdon me dohrao: "wahi letters, wahi ginti, koi bhi kram". "Ginti" wala hissa log bhool jaate hain, aur wahi poora hal tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **jode** milte hain, har line me do words.
- Do words anagrams hain jab **har letter dono me utni hi baar** aata hai.
- **Kram se** bilkul **fark nahi** padta.
- Har jode ke liye hum **`YES` ya `NO`** print karte hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
bool isAnagram(const string& a, const string& b) {
    // compare how many times each letter appears in a and in b
}
```

Andar ka code abhi nahi pata. Par dohraya hua niyam pehle se bata deta hai ki kya compare karna hai: letters ki ginti.

### Words ke baare me sawaal

- Kya word khaali ho sakta hai? **Nahi**. Kam se kam 1 letter.
- Sirf small letters? **Haan**, `a` se `z`, to 26 kism.
- Kya dono words ki lengths alag ho sakti hain? **Haan**, aur tab jawab `NO` hai.
- Kya letters dohra sakte hain? **Haan**, aur dohraav bhi match hone chahiye.
- Kitne lambe? **Har word 10^5 letters tak**, poore input me `5·10^5`.

> **Note:** "Sirf small letters" sabse zaroori tathya hai. Iska matlab 26 sambhav letters, to har ginti rakhne ke liye 26 boxes kaafi hain, aur `c - 'a'` har letter ko uska box deta hai.

### Output ke baare me sawaal

- Har jode ke liye ek line, theek `YES` ya `NO`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
tap pat    ->  YES
```

**Kyun ye example?** Sabse aasan anagram: teen alag letters, har ek ek baar, doosre kram me.

```text
aab abb    ->  NO
```

**Kyun ye example?** Dono words sirf `a` aur `b` use karte hain, aur lengths barabar hain. Sirf **ginti** alag hai. "Kya `a` ka har letter `b` me hai" wala check galti se `YES` kehta hai.

```text
ab abc     ->  NO
```

**Kyun ye example?** `b` me ek extra letter hai. `a` ka har letter `b` me hai, to phir se "hai ya nahi" wala check fail hota hai. Length check ise turant pakad leta hai.

Haath se hum `tap pat` chalayenge, phir `aab abb` dekhenge.

Kuch observations:

- Hume **ginti** chahiye, sirf "letter hai ya nahi" nahi.
- Sirf **26 letters** hain, to ginti 26 boxes ke ek array me aa jaati hai.
- Ek array kaafi hai: `a` ke liye **upar** gino aur `b` ke liye **neeche**. Milte letters ek doosre ko kaat dete hain.

### Brute force

26 letters me se har ek ke liye use `a` me gino, `b` me gino, aur compare karo.

```python
def is_anagram(a, b):
    for ch in "abcdefghijklmnopqrstuvwxyz":
        if a.count(ch) != b.count(ch):
            return False
    return True
```

Ye sahi hai. Par har `count` poore word par chalta hai, to dono words par 26 baar chala jaata hai. Lambe words ke liye ye bahut dohraaya hua kaam hai.

### Optimal

Har word par **ek baar** chalo, ek count array ke saath:

1. Agar lengths alag hon, false lautao.
2. `a` ke har letter `c` ke liye: `cnt[c - 'a']++`.
3. `b` ke har letter `c` ke liye: `cnt[c - 'a']--`.
4. Words tabhi anagrams hain jab saare 26 boxes 0 hon.

```python
def is_anagram(a, b):
    if len(a) != len(b):
        return False
    cnt = [0] * 26
    for c in a:
        cnt[ord(c) - ord("a")] += 1
    for c in b:
        cnt[ord(c) - ord("a")] -= 1
    for k in range(26):
        if cnt[k] != 0:
            return False
    return True
```

Chalo `tap pat` par haath se chalate hain, `a` ke pehle letter se shuru karke:

- Lengths 3 aur 3 hain. Aage badho.
- `t` box 19 hai: `cnt[19] = 1`. `a` box 0 hai: `cnt[0] = 1`. `p` box 15 hai: `cnt[15] = 1`.
- Ab `pat`: `p` se `cnt[15] = 0`, `a` se `cnt[0] = 0`, `t` se `cnt[19] = 0`.
- Har box 0 hai. True lautao: `YES`.

`aab abb` ke liye: `aab` ke baad `cnt[0] = 2` aur `cnt[1] = 1`. `abb` ke baad `cnt[0] = 1` aur `cnt[1] = -1`. Box 0, 0 nahi hai, to jawab `NO` hai.

> **Note:** Ye check mat karo ki boxes ka **jod** 0 hai. Barabar lengths par jod hamesha 0 hota hai. `aab abb` me ye `1 + (-1) = 0` hai, phir bhi words anagrams nahi. Har box khud 0 hona chahiye.

Ek galat raasta jo dekhna chahiye: ek chaalaak dikhne wala shortcut hai "same length aur letter codes ka same jod". `ad` aur `bc` ke jod `97 + 100 = 197` aur `98 + 99 = 197` hain, to shortcut `YES` kehta hai, jabki dono me ek bhi letter common nahi. **Seekh: jod jaisa ek number letters ko mila deta hai aur jaankari kho deta hai. Har letter ki alag ginti rakho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya length check sabse pehle hai? Haan.
- Kya array 26 boxes ka hai, sab 0 se shuru? Haan, aur har jode ke liye naya.
- Kya hum `a` ke liye jodte aur `b` ke liye ghatate hain? Haan.
- Kya hum **saare 26** boxes check karte hain, sirf `a` ke letters nahi? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `a` ke letter par har box ka badhna aur `b` ke letter par ghatna.

[[visual:anagram-dry-run]]

### Time complexity kya hai?

Har word par ek baar chalte hain aur phir 26 boxes check hote hain, to ek jode ka kharch `O(|a| + |b| + 26)` hai, aur poore input ki time complexity `O(total length)` hai.

### Space complexity kya hai?

26 boxes, jo `O(1)` extra hai.

### Dilchasp observations

- Count array "kisi bhi kram me wahi letters" ko "wahi 26 numbers" bana deta hai. Kram apne aap gayab ho jaata hai.
- Ek word ke liye upar aur doosre ke liye neeche ka matlab hai ki hume **ek** array chahiye, do nahi, aur aakhri check bas "sab zero" hai.
- Jab saare 26 boxes check karte hain to sahi jawab ke liye length check zaroori nahi, par ye kai jodon ka jawab turant de deta hai.

### Aam galtiyan

- Sirf ye check karna ki `a` ka har letter `b` me hai.
- Sirf `a` ke letters ke boxes check karna, jisse wo letter chhoot jaata hai jo sirf `b` me hai.
- Boxes ka jod, ya letter codes ka jod compare karna.
- Jodon ke beech array reset karna bhool jaana.

### Edge cases jo hamare tests jaanchte hain

Ek letter, same aur alag; kisi bhi word me ek extra letter; letters ka same set par alag ginti; barabar code jod jinme koi letter common nahi; lagbhag 10^5 letters ke words jo anagrams hain ya ek letter me alag; aur 10,000 chhote jode.

### Interview follow-ups

- "Inhe anagrams banane ke liye kitne letters hatane honge?" 26 boxes ki absolute values jodo.
- "Agar words me koi bhi character ho sakta ho to?" 256 character codes me se har ek ke liye box lo, ya ek map.

**Reflection naye idea ko purane se jodta hai: anagram check characters chapter wala count array hai, jo do words se ulti dishaon me bhara jaata hai.**
