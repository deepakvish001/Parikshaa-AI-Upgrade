## Samasya

**Words ki ek line, words ke beech ek ya zyada spaces aur shayad dono kinaron par bhi spaces. Words ki ginti print karo. `countWords(line)` likho.**

```text
Input:  "  Tuition  classes   for maths and  science "
Output: 6
```

Quotes sirf ye dikhate hain ki line kahan shuru aur khatam hoti hai. Chhe words hain `Tuition`, `classes`, `for`, `maths`, `and`, `science`. Extra spaces gap hain, aur gap kabhi word nahi hota.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me jab input text ki line ho, to theek-theek poochho ki words ke beech kya hai: ek space, kai spaces, kinaron par spaces? Text wale problems ke zyaadatar bugs inhi spaces me rehte hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume **ek poori line** milti hai. Iske andar spaces hain, isliye poori line padhni hogi, ek word nahi.
- Do words ke beech **ek ya zyada** spaces hain.
- Line spaces se **shuru** ho sakti hai aur spaces par **khatam** bhi ho sakti hai.
- Hum **ek number** print karte hain: kitne words hain.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain jise hum bharenge:

```cpp
int countWords(const string& line) {
    // find the words, however many spaces sit between them,
    // and return how many there are
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek line), bahar kya aata hai (ek ginti), aur mushkil hissa spaces hain.

### Line ke baare me sawaal

- Kya line sirf spaces ki ho sakti hai? **Nahi**. Usme kam se kam 1 word hai.
- Kya words ke beech do ya zyada spaces ho sakte hain? **Haan.**
- Kya line spaces se shuru ya khatam ho sakti hai? **Haan**, dono.
- Word me kaunse characters ho sakte hain? **Sirf letters**, small ya capital.
- Line kitni lambi hai? **10^5 characters tak.**

> **Note:** Poori line padhna apne aap me ek skill hai. C++ me `getline(cin, line)` lo; `cin >> line` pehle space par ruk jaayega. Java me `BufferedReader.readLine()` lo.

### Output ke baare me sawaal

- Ek integer, kam se kam 1.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
"Ok bye"         ->  2
```

**Kyun ye example?** Sabse aasan case: do words aur ek space. Yahan "spaces + 1" sahi jawab deta hai, aur isiliye wo idea shuru me surakshit lagta hai.

```text
"a  b  c  d"     ->  4
```

**Kyun ye example?** Har do words ke beech do spaces. Kul 6 spaces hain, to "spaces + 1" 7 kehta hai. Asli jawab 4 hai.

```text
"Bike for sale   "  ->  3
```

**Kyun ye example?** End me spaces. Wo koi naya word shuru nahi karte. Jo hal spaces ginta hai wo 6 kehta hai.

Haath se hum `"  x y  "` chalayenge, ek chhoti line jiske dono kinaron par spaces hain aur beech me words.

Kuch observations:

- **Ginne ki cheez spaces nahi hain.** Lagaatar teen spaces bhi ek hi gap hain.
- Jo hum surakshit gin sakte hain wo hai **word kahan shuru hota hai**: index 0 par letter, ya space ke turant baad letter.
- Aur bhi achha, hamari bhashaon me pehle se ek **word reader** hai jo kitne bhi spaces chhod deta hai.

### Brute force

Line par haath se chalo aur har wo index gino jahan word shuru hota hai: character letter hai, aur ya to wo index 0 par hai ya usse pehle wala character space hai.

```python
def count_words(line):
    count = 0
    for i in range(len(line)):
        if line[i] != " " and (i == 0 or line[i - 1] == " "):
            count += 1
    return count
```

Chalo ise `"  x y  "` par chalate hain, index 0 se shuru karke:

- `i = 0` aur `i = 1`: spaces. Kuch nahi.
- `i = 2`: `x`, aur `line[1]` space hai. Word shuru hua. `count = 1`.
- `i = 3`: space. Kuch nahi.
- `i = 4`: `y`, aur `line[3]` space hai. `count = 2`.
- `i = 5` aur `i = 6`: spaces. Kuch nahi. Jawab 2 hai.

Ye sahi aur tez hai. Par `i == 0` wala check bhoolna aasan hai, aur tab letter se shuru hone wali line apna pehla word kho deti hai.

### Optimal

Bhasha ko words dhoondhne do. Neeche ka har tool **spaces ke kisi bhi run ko ek gap** maanta hai aur kinaron ke spaces chhod deta hai:

- **C++:** `stringstream ss(line); while (ss >> w) count++;`
- **Java:** `StringTokenizer st = new StringTokenizer(line);` phir jab tak `st.hasMoreTokens()` hai, `st.nextToken()` gino.
- **Python:** bina argument ke `line.split()`.

```python
def count_words(line):
    count = 0
    for w in line.split():
        count += 1
    return count
```

`"  x y  "` par reader `x` deta hai, phir `y`, phir ruk jaata hai. Do words, aur humne khud ek bhi space nahi dekha.

> **Note:** Java me `line.split(" ")` **wahi** tool nahi hai. Ye har ek space par kaatta hai. `"a  b"` ke liye ye `"a"`, `""` aur `"b"` deta hai: do spaces ke beech ka khaali tukda word gina jaata hai, aur jawab 3 ho jaata hai. Shuru ka space bhi khaali tukda banata hai. `StringTokenizer` me dono masle nahi.

Ek galat raasta jo dekhna chahiye: bahut logon ka pehla idea hai "spaces gino aur 1 jodo". Ye `"Ok bye"` pass karta hai, phir `"a  b  c  d"` (7 kehta hai) aur `"Bike for sale   "` (6 kehta hai) par fail hota hai. **Seekh: words gaps se alag hote hain, spaces se nahi. Jo cheez chahiye (words) wo gino, uske aas-paas wali nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya hum **poori** line padhte hain, spaces samet? Haan, `getline` / `readLine` se.
- Kya word reader shuru aur end ke spaces chhodta hai? Haan.
- Kya `count` 0 se shuru hota hai? Haan; loop har word par ek jodta hai.
- Java me `split(" ")` nahi? Sahi, uski jagah `StringTokenizer`.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: reader jo har word deta hai, aur uske baad ki ginti.

[[visual:word-count-dry-run]]

### Time complexity kya hai?

Reader har character ko ek baar dekhta hai, to time complexity `O(length of the line)` hai.

### Space complexity kya hai?

Ginti ke liye `O(1)` extra, aur reader ke andar ek baar me ek word (Python ka `split()` poori list banata hai, jo `O(length)` hai).

### Dilchasp observations

- Word reader ne spaces wali samasya ko words wali samasya bana diya. Hum wahi ginte hain jo chahiye.
- "Spaces + 1" sirf saaf lines ke liye sahi formula hai. Hamesha poochho ki input saaf hai ya nahi.
- Haath wala scan "space ke baad letter" bhi jaanne layak hai: ye runs ginne jaisa hi idea hai, jo compression me wapas aata hai.

### Aam galtiyan

- Spaces ginna aur 1 jodna.
- Java me `split(" ")` lagana aur khaali tukde ginna.
- C++ me `cin >> line` se padhna, jo sirf pehla word deta hai.
- Haath ke scan me bhool jaana ki index 0 bhi word shuru kar sakta hai.

### Edge cases jo hamare tests jaanchte hain

Bahut saare spaces ke baad ek word, sirf end me spaces wala ek word, har do words ke beech do spaces, 50,000 ek-letter words ki line, 10^5 letters ka ek word, aur ek letter jiske dono taraf lagbhag 50,000 spaces hain.

### Interview follow-ups

- "Agar words tabs se bhi alag ho sakte hon to?" `cin >> w` aur `split()` tabs ko pehle se chhodte hain; `StringTokenizer(line)` bhi.
- "Capital letter se shuru hone wale words gino." Wahi reader, aur `w[0]` par ek check.

**Reflection naye idea ko purane se jodta hai: words ginna wahi purana counter loop hai, bas characters ki jagah reader ke diye words par chalta hai.**
