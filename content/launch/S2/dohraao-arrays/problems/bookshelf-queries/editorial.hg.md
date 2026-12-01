## Samasya

**Hume `s` shelves aur `q` queries milti hain: `add i x` kitaab `x` ko shelf `i` ke aakhir me rakhta hai, `take i` shelf `i` ki aakhri kitaab hata kar print karta hai (ya `EMPTY`), aur `count i` print karta hai ki shelf `i` par kitni kitaabein hain.**

```text
Input          Output
3 9            2
add 1 501      502
add 1 502      EMPTY
add 2 777      501
count 1        EMPTY
take 1         1
take 3
take 1
take 1
count 2
```

Shelf 1 ko pehle 501 aur phir 502 milti hai, isliye us par 2 kitaabein hain. Pehla `take 1` 502 deta hai, jo wahan sabse baad me rakhi gayi. Shelf 3 kabhi use nahi hui, isliye `take 3` `EMPTY` print karta hai. Doosra `take 1` 501 deta hai, aur uske baad shelf 1 phir khaali hai. Shelf 2 par abhi bhi uski ek kitaab hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Revision set me pattern shabdon me chhupa hota hai. "Bahut saari shelves, har ek apne hisaab se badhti aur ghatti" har shelf ke liye ek dynamic array kehta hai: lists ki list. "Wo uthata hai jo sabse baad me rakhi gayi" kehta hai ki hum har list ka sirf aakhri sira chhoote hain.

Chalo statement ko uske **key parts** me todte hain:

- `s` **alag-alag** shelves hain. Shelf 2 ki query kabhi shelf 1 ko nahi chhooni chahiye. Ye zaroori hai.
- Shelves **1 se `s` tak** numbered hain.
- `add` ek shelf ke **aakhir** me kitaab rakhta hai aur kuch print nahi karta.
- `take` ek shelf ki **aakhri** kitaab, sabse nayi, hatata hai aur print karta hai.
- **Khaali** shelf par `take` `EMPTY` print karta hai aur kuch nahi badalta.
- `count` ek shelf ka **abhi ka size** print karta hai.
- Sirf `take` aur `count` print karte hain, **har ek ek line**, queries ke kram me.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int main() {
    // read s and q
    // make s + 1 empty shelves (box 0 unused)
    // for each query:
    //     add i x : put x at the end of shelf i
    //     take i  : print and remove the last book of shelf i, or EMPTY
    //     count i : print the size of shelf i
    return 0;
}
```

Abhi humne nahi chuna ki shelves ko kaise rakhein. Chalo tab tak sawaal poochte hain jab tak chunaav saaf na ho jaaye.

### Shelves ke baare me sawaal

- Kitni shelves? **`10^5` tak.**
- Kya koi shelf khaali reh sakti hai? **Haan**. Zyadatar ko shayad kabhi kitaab na mile.
- Kya hume pata hai ki ek shelf kitni badi hogi? **Nahi**. Ek shelf ko saari kitaabein mil sakti hain, ya kitaabein bikhar sakti hain.
- Kya `take` ke baad shelf phir khaali ho sakti hai? **Haan**, aur tab us par `take` `EMPTY` print karta hai.

### Queries ke baare me sawaal

- Kitni? **`3·10^4` tak**, isliye saari shelves par kul kitaabein bhi zyada se zyada `3·10^4` hain.
- Kya shelf number hamesha sahi hota hai? **Haan**: `1 ≤ i ≤ s`.

### Kitaabon ke baare me sawaal

- Range? **1 se `10^12`.** Ye `int` ki seema (lagbhag `2.1·10^9`) se zyada hai, isliye kitaab `long long` (Java me `long`) hai.
- Kya do kitaabon ka barcode ek ho sakta hai? **Haan**, ek hi shelf par bhi. Hum wahi print karte hain jo rakha; barcode se kabhi khojte nahi.

### Output ke baare me sawaal

- Har `take` ya `count` ke liye ek line, kram se. Kam se kam ek aisi query hoti hai.

> **Note:** Dekho jawabon ne hamare liye data structure kaise chun diya. "`10^5` tak shelves" aur "nahi pata har ek kitni badi hogi" fixed table ko bahar kar dete hain, aur "sirf aakhri sira chhua jaata hai" kehta hai ki dynamic array kaafi hai. Pehle sawaal poochna hi agla hissa chhota banata hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
add 1 501, add 1 502, add 2 777, count 1, take 1, take 3, take 1, take 1, count 2
->  2, 502, EMPTY, 501, EMPTY, 1
```

**Kyun ye example?** Isme do shelves use me hain aur ek kabhi nahi, ek `take` jo shelf khaali kar deta hai, aur khaali shelf par ek `take`. Teeno queries aati hain.

```text
add 2 1000000000000, add 2 999999999999, take 2, count 2, count 1
->  999999999999, 1, 0
```

**Kyun ye example?** Barcodes `int` me nahi samaate, aur kabhi use na hui shelf par `count` ko 0 print karna chahiye.

```text
take 1, take 1, add 1 5, take 1, take 1
->  EMPTY, EMPTY, 5, EMPTY
```

**Kyun ye example?** Ek shelf jo zyadatar khaali rehti hai. Ye jaanchta hai ki `EMPTY` kuch nahi badalta aur uske baad shelf theek se kaam karti hai.

Kuch observations:

- Har shelf ek **dher** ki tarah chalti hai: jo kitaab sabse baad me aayi wo sabse pehle jaati hai.
- Shelves **ek doosre se azaad** hain. Isliye hume `s` alag containers chahiye, shelf number se chune hue.
- Har query sirf ek shelf ka **aakhri sira** chhooti hai, isliye uski keemat `O(1)` honi chahiye.
- Kul kitaabein zyada se zyada `q` hain, chahe `s` bada ho.
- Sirf `count` ka jawab har shelf ke ek counter se ho sakta tha. Par `take` ko asli kitaab print karni hai, isliye hume sach me har shelf ki kitaabein rakhni padengi.

### Brute force

Jo pehla idea dimaag me aata hai wo hai sab kuch ek **log** me likhna: `(shelf, book)` jodiyon ki ek akeli list, usi kram me jisme kitaabein aayi.

- `add i x`: log me `(i, x)` jodo.
- `take i`: shelf `i` wali sabse nayi jodi dhoondhne ke liye log par **aakhir se** chalo; uski kitaab print karo aur use mita do, ya `EMPTY` print karo.
- `count i`: poore log par chalo aur shelf `i` wali jodiyan gino.

```python
if kind == "add":
    log.append((i, int(data[pos])))
elif kind == "take":
    found = -1
    for k in range(len(log) - 1, -1, -1):
        if log[k][0] == i:
            found = k
            break
    ...
else:
    out.append(str(sum(1 for shelf, _ in log if shelf == i)))
```

Ye sahi hai, aur chhote tests par asli jawab jaanchne ka achha tareeka hai. Par har `take` ya `count` poore log par chal sakta hai, jo `3·10^4` jodiyon tak hai, aur list ke beech se mitana uske baad ka sab kuch khiska deta hai. `q = 3·10^4` queries ke saath ye lagbhag `9·10^8` kadam tak hai: bahut dheema.

Doosra idea ek **2D array** hai: `s` rows, har shelf ki ek, har ek me `q` kitaabon ki jagah, aur har shelf ka ek size counter. Tab har query `O(1)` hai. Par table me `s · q = 10^5 · 3·10^4 = 3·10^9` boxes hain, `long long` ke lagbhag 24 GB. Hum use bana hi nahi sakte. Dikkat ye hai ki hume **har** shelf ke liye sabse bura case reserve karna padta hai, jabki asal me saari shelves milkar sirf `q` kitaabein baant-ti hain.

**Seekh: jab bahut saare containers alag-alag, anjaan maatra me badhte hain, to har ek ko apna dynamic array do.**

### Optimal

Ek **lists ki list** banao: `shelves` me `s + 1` khaali dynamic arrays hain, aur shelf `i` `shelves[i]` me rehti hai (box 0 kabhi use nahi hota, isliye shelf number hi box number hai). Tab har query ek list par ek operation hai:

- `add i x`: `shelves[i].push_back(x)`.
- `take i`: agar `shelves[i]` khaali hai, to `EMPTY` print karo; warna `shelves[i].back()` print karo aur `pop_back()`.
- `count i`: `shelves[i].size()` print karo.

```python
shelves = [[] for _ in range(s + 1)]
for _ in range(q):
    # read kind and i, and x when kind is "add"
    if kind == "add":
        shelves[i].append(x)
    elif kind == "take":
        if shelves[i]:
            out.append(str(shelves[i].pop()))
        else:
            out.append("EMPTY")
    else:
        out.append(str(len(shelves[i])))
```

Har khaali list ki keemat lagbhag kuch nahi hai, aur har list sirf apni shelf jitni badi hoti hai. Kul milakar lists me zyada se zyada `q` kitaabein hain.

Har language me lists ki list ka apna naam hai:

- C++: `vector<vector<long long>> shelves(s + 1);` ek saath `s + 1` khaali vectors banata hai.
- Java: `ArrayList<ArrayList<Long>> shelves`, aur ek loop jo `s + 1` naye khaali `ArrayList<Long>` objects jodta hai. Har ek banana padta hai; `null`s ki list pehle hi `add` par crash ho jaayegi.
- Python: `[[] for _ in range(s + 1)]`. Dhyan do ki `[[]] * (s + 1)` galat hoga: ye **wahi ek** list `s + 1` baar dohraata hai, to har shelf ek hi list baant-ti, jo bhes badla hua galat mod 1 hai.

Chalo pehle sample par haath se chalate hain, query-dar-query. Shuru me shelves 1, 2 aur 3 `[]` hain.

- `add 1 501`: shelf 1 `[501]` hai.
- `add 1 502`: shelf 1 `[501, 502]` hai.
- `add 2 777`: shelf 2 `[777]` hai.
- `count 1`: shelf 1 ka size 2 hai. `2` print karo.
- `take 1`: shelf 1 khaali nahi hai. Uski aakhri kitaab 502 hai: `502` print karo, aur shelf 1 `[501]` hai.
- `take 3`: shelf 3 `[]` hai. `EMPTY` print karo.
- `take 1`: `501` print karo, aur shelf 1 `[]` hai.
- `take 1`: shelf 1 ab `[]` hai. `EMPTY` print karo.
- `count 2`: shelf 2 `[777]` hai. `1` print karo.

Output `2, 502, EMPTY, 501, EMPTY, 1` hai, expected output.

Aur teesra example, jahan shelf 1 zyadatar khaali rehti hai:

- `take 1`: shelf 1 `[]` hai. `EMPTY` print karo. Kuch nahi badalta.
- `take 1`: ab bhi `[]`. Phir se `EMPTY` print karo.
- `add 1 5`: shelf 1 `[5]` hai.
- `take 1`: `5` print karo, aur shelf 1 `[]` hai.
- `take 1`: `EMPTY` print karo.

Paanch queries ke liye output ki chaar lines, kyunki `add` kuch print nahi karta.

Chalo jo mila uska recap karte hain:

1. Shelves azaad dher hain, isliye har ek ko apni list milti hai.
2. Har query ek list ka sirf aakhri sira use karti hai, isliye har ek `O(1)` hai.
3. Fixed table bahut bada hai kyunki wo har shelf ke liye sabse bura case reserve karta hai.
4. Akela khaas case khaali shelf par `take` hai.

Ab galat mod, kyunki har ek asli galti hai.

**Galat mod 1: saari shelves ke liye ek list.** Ek akeli `books` list rakhna aur `i` ko bhool jaana lalchaata hai. Pehle sample par `count 1` 3 print karta hai, kyunki shelf 2 ki 777 bhi gin li jaati hai, aur pehla `take 1` 777 print karta hai, ek aisi kitaab jo kabhi shelf 1 par thi hi nahi. **Seekh: "har shelf" ka matlab hai har shelf ka ek container.**

**Galat mod 2: pehli kitaab uthana.** Agar `take` `shelves[i][0]` hatata hai (C++ me `erase(begin())`), to pehla `take 1` 502 ki jagah 501 print karta hai. Tab shelf dher ki jagah queue ki tarah chalti hai. Ye dheema bhi hai: aage se hatane par baaki har kitaab khisakti hai. **Seekh: padho ki statement kaunsa sira use karta hai.**

**Galat mod 3: khaali shelf ka check nahi.** Bina check ke `shelf.remove(shelf.size() - 1)` likhna tab tak chalta hai jab tak koi `take` khaali shelf se na mile. Tab ye `remove(-1)` hai, aur Java `IndexOutOfBoundsException` phenkta hai. C++ me khaali vector par `back()` aur `pop_back()` undefined behaviour hain, jo kachra print kar sakte hain ya bahut baad me crash. **Seekh: har "aakhri hatao" se pehle "kya koi aakhri hai?" chahiye.**

**Galat mod 4: `s + 1` ki jagah `s` lists.** `vector<vector<long long>> shelves(s)` aur `i = s` ke liye `shelves[i]` ke saath hum aakhir se ek box aage padhte hain. Ya to `s + 1` lists banao, ya har jagah `shelves[i - 1]` use karo. Hamare tests jaan-boojh kar shelf `s` use karte hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `s + 1` lists hain, taaki `shelves[s]` maujood ho? Haan.
- Kya kitaabein `long long` (Java me `long`) hain? Haan.
- Kya `add` kuch print nahi karta? Haan.
- Kya `take` aakhri kitaab padhne se **pehle** khaali shelf jaanchta hai? Haan.
- Kya `take` print **aur** hatana dono karta hai? Haan: C++ me `back()` phir `pop_back()`, Java me `remove(size() - 1)`, Python me `pop()`.
- Kya poora output ek string me banta hai aur ek baar print hota hai? Haan, isliye `3·10^4` lines tez hain.

Ek aur baat queries padhne ki hai. Line ka pehla shabd batata hai ki kaunsi query hai, isliye hum use ek **shabd** ki tarah padhte hain aur `"add"`, `"take"` aur `"count"` se compare karte hain: C++ me `cin >> kind`, Java me `in.next()`, aur Python me `sys.stdin.buffer` ke bytes ko `decode()` se text banakar. Kind jaanne ke baad hi pata chalta hai ki teesra number, kitaab, aata hai ya nahi.

> **Note:** Container ka type plan ka hissa hai. Koi bhi loop likhne se pehle kitaabon ke liye `long long` likho, aur baad me overflow dhoondhna nahi padega.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har query sirf ek shelf ka aakhri sira chhooti hai.

[[visual:bookshelf-dry-run]]

### Time complexity kya hai?

`push_back`, `back`, `pop_back` aur `size` sab `O(1)` hain (jodna ausatan `O(1)` hai, kyunki lists double hokar badhti hain). Isliye har query ki keemat `O(1)` hai, aur Time complexity `O(s + q)` hai: khaali lists banane ke liye `s`, queries ke liye `q`.

### Space complexity kya hai?

`O(s + q)`: har shelf ki ek chhoti khaali list, aur sab milakar zyada se zyada `q` kitaabein. Ise 2D table ke `s · q` se compare karo.

### Dilchasp observations

- Sirf aakhri sire par use hone wala dynamic array ek **stack** hai: last in, first out. Stacks hum apne topic ki tarah phir milenge, aur ye problem poora idea hai.
- Lists ki list aise grid jaisi hai jiski rows ki **lambai alag-alag** hai, aur har row khud badh aur ghat sakti hai.
- Java me `shelf.remove(shelf.size() - 1)` **index** se hatata hai kyunki argument `int` hai. `ArrayList<Long>` ke saath `remove(Long.valueOf(x))` iski jagah `x` ke **barabar** pehli kitaab hata dega. Lesson ki `list.remove(2)` wali chetaavani yahan maayne rakhti hai.
- C++ me vectors ka fixed array, `vector<long long> shelves[100001];`, bhi chalta hai, par use `main` ke bahar rehna padta hai aur `s` chhota ho to boxes barbaad hote hain. `s` padhne ke baad bahar wale vector ko `s + 1` size se banana lessons wali aadat hai: array tab banao jab uska size pata ho.
- C reference me badhne wali list nahi hai, isliye wo har dher ko fixed arrays ke andar ek chain ki tarah rakhta hai: har kitaab ke liye wo uske neeche wali kitaab rakhta hai.

C reference ki chain kaise kaam karti hai? Maan lo shelf 1 ko pehle 501 aur phir 502 milti hai. Kitaab 501 box 0 me `below[0] = -1` (neeche kuch nahi) ke saath rakhi jaati hai, aur `top[1] = 0`. Kitaab 502 box 1 me `below[1] = 0` ke saath rakhi jaati hai, aur `top[1] = 1`. Ek `take 1` `book[top[1]] = 502` print karta hai aur `top[1] = below[1] = 0` set karta hai, to 501 phir upar hai. Har shelf wahi `book` aur `below` arrays baant-ti hai, par har ek ka apna `top` hai, isliye shelves kabhi milti nahi.

> **Note:** Jab koi naya structure seekho, to uska niyam ek line me zor se bolo, jaise "last in, first out". Apne shabdon me niyam code ke ek page se zyada aasani se yaad aata hai, aur turant batata hai ki kaunsa sira use karna hai.

### Aam galtiyan

- Saari shelves ke liye ek baanti hui list.
- Aakhri ki jagah pehli kitaab hatana.
- Bina check ke khaali shelf par `take` (Java me crash, C++ me undefined behaviour).
- `s` lists banana aur phir `shelves[s]` use karna.
- Barcodes ko `int` me rakhna.
- `add` ke liye kuch print karna.

### Hum khud kaise test karein?

2 ya 3 shelves aur lagbhag 10 queries wale kuch random chhote inputs likho, brute-force log aur lists ki list dono chalao, aur outputs ko line-dar-line milao. Yahan **kam shelves** wale chhote random tests sabse kaam ke hain: kitaabein dher banti hain, shelves phir khaali hoti hain, aur har tarah ki query har sthiti se milti hai. Agar dono programs kabhi alag hon, to sabse chhota aisa input sabse achhi bug report hai.

### Hamare tests kin edge cases ko jaanchte hain

Ek akeli query, kabhi use na hui shelves par `take` aur `count`, khaali karke phir bhari gayi shelf, aakhri shelf `s = 10^5`, ek shelf par saari kitaabein, `10^5` shelves par bikhri kitaabein, 1 aur `10^12` ke barcodes, do shelves par ek hi barcode, aur khaali shelves par `take` ki lambi lines.

### Interview follow-ups

- "`move i j` jodo: shelf `i` ki aakhri kitaab utha kar shelf `j` ke aakhir me rakho." Ek `take` ke baad ek `add`, ab bhi `O(1)`.
- "`peek i` jodo: aakhri kitaab bina hataye print karo." Sirf `back()`, wahi khaali check ke saath.
- "Aakhir me har shelf print karo." Lists par kram se chalo; kul kaam `O(s + q)` hai.
- "`undo` jodo: aakhri `add` ya `take` radd karo." Ab tak ki queries ka ek aur dher rakho, aur sabse nayi ko ulta karo.

**Reflection naye idea ko purane se jodta hai: lists ki list grid lessons wala grid hai, jiski rows dynamic arrays lesson ki tarah `push_back` se badhti hain, aur har row sirf apne aakhri sire par use hoti hai.**
