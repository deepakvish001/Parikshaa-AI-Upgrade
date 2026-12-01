## Samasya

**Shillong ki ek school library shelf cards bana rahi hai. Line 1 me shelf number hai. Line 2 me ek kitaab ka title hai, aur title me spaces hain. `Shelf <s>: <title>` chhapo.**

```text
Input:  12
        The Tiger of Kaziranga
Output: Shelf 12: The Tiger of Kaziranga
```

Starter khaali hai. Aap pehle ek number padhte ho aur phir ek line. Un 2 reads ke beech C++ ka sabse mashhoor reading trap intezaar kar raha hai.

## Samasya samjho

**Input.** 2 line.

- Line 1: shelf number s, 1 se 500 tak ka poora number.
- Line 2: title. Isme 1 se 80 characters hain: letters, digits aur spaces. Words ek-ek space se alag hain, aur shuru ya end me koi space nahi.

**Output.** Ek line: `Shelf `, number, ek colon, ek space, title.

**Process.** Kuch nahi. 2 values padho, ek line chhapo.

Format ko reads me badlo:

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| shelf | 1 to 500, fits in `int` | `cin >> shelf;` | `in.nextInt()` |
| title | a line with spaces, after a number | `getline(cin >> ws, title);` | `in.nextLine()` |

> **Note:** Doosri row ek line read hai jo **number read ke theek baad** aata hai. Jab bhi table me ye dikhe, ruko aur line 1 ke end ki newline ke baare me socho. Trap wahin hai.

Solution ki shakal ye hai:

```text
READ shelf     (an int)
SKIP the newline after it
READ title     (the whole next line)
PRINT "Shelf ", shelf, ": ", title
```

## Hal tak pahuncho

Chalo input `12`, newline, `The Tiger of Kaziranga`, newline me padhne wali ungli ke peeche chalte hain.

**Udaharan 1:** `12` / `The Tiger of Kaziranga` → `Shelf 12: The Tiger of Kaziranga`

Kyun ye example? Ye pehla sample hai. `cin >> shelf` ke baad ungli `12` ke theek baad khadi hai, newline se **pehle**. Agar `getline` wahan se shuru kare, to use turant newline dikhti hai aur wo khaali string deta hai.

**Udaharan 2:** `500` / `Maths Made Easy Part 2` → `Shelf 500: Maths Made Easy Part 2`

Kyun ye example? Ye doosra sample hai. Shelf sabse bada hai, 500, aur title ek digit par khatam hota hai. `2` text ka hissa hai; line read use number nahi banata.

**Udaharan 3:** `7` / `Atlas` → `Shelf 7: Atlas`

Kyun ye example? Title ek hi word hai. Yahan word read sahi jawab deta hai. Isliye akela ye test word-read bug nahi pakad sakta, par khaali-line bug phir bhi pakadta hai.

**Udaharan 4:** `1` / `A` → `Shelf 1: A`

Kyun ye example? Ye sabse chhota input hai: shelf 1 aur 1 letter ka title. Chhote inputs check karte hain ki kuch kata ya juda nahi.

Dry run me hum Udaharan 1 follow karenge, kyunki ye pehla sample hai.

**Observations.**

- Number read number ke **aage** ke spaces aur newlines skip karta hai. Wo uske **baad** ki newline nahi khaata.
- Line read ungli jahan bhi ho wahan se agli newline tak padhta hai. Wo pehle kuch skip nahi karta.
- Isliye "number, phir line" ko ek extra step chahiye: bachi hui newline skip karo. C++ me wo `cin >> ws` hai. Hamara Java `In.nextLine()` ye aapke liye karta hai: jab current line khatam ho chuki ho, wo agli line deta hai.

### Brute force

Sabse seedha tareeka poora input text ki tarah padhta hai aur use haath se kaat-ta hai. Pehli newline se pehle ka sab shelf number hai. Uske baad, agli newline tak, title hai.

```text
text ← all the input
cut ← position of the first newline
shelf_digits ← text before cut
title ← text after cut, up to the next newline
PRINT "Shelf " + shelf_digits + ": " + title
```

Ye trap se bachta hai, kyunki newline ko khud dhoondhta hai. Par ye shelf ko text hi rakhta hai, aur 2 reads se zyada code sahi karna padta hai. Ye dekhne ke kaam ka hai ki newline asal me kahan hai.

### Optimal

Number padho, newline skip karo, line padho:

```text
shelf ← read int
title ← read line, after skipping the newline   (getline(cin >> ws, title) in C++)
PRINT "Shelf ", shelf, ": ", title
```

**Galat mod: `ws` ke bina getline.** Ek learner likhta hai:

```text
cin >> shelf;
getline(cin, title);
```

`cin >> shelf` `12` padhta hai aur newline se pehle ruk jaata hai. `getline` wahan se newline tak padhta hai, jo kuch bhi nahi hai. `title` khaali hai, aur asli title abhi bhi bina padhe intezaar kar raha hai. Program `Shelf 12: ` chhaapta hai, bina title ke. Judge kehta hai Wrong Answer. Kuch crash nahi hota, isliye bug chhoot jaana aasaan hai. **Fix hai `getline(cin >> ws, title)`: `ws` pehle newline skip karta hai.**

**Ek aur galat mod: title ke liye word read.** Java me title ke liye `in.next()` sirf `The` deta hai. Python me `sys.stdin.read().split()` title ko uske spaces par tod deta hai, aur `data[1]` phir se `The` hai. Dono `Shelf 12: The` chhaapte hain: Wrong Answer. Title me spaces hain, isliye use line read chahiye.

> **Note:** Python ka `sys.stdin.readline()` (aur `input()`) poori lines padhte hain. `int(sys.stdin.readline())` ke baad line 1 ki newline pehle hi use ho chuki hai, isliye agla `readline()` title deta hai. Python me getline trap nahi hai; Java ke `In` box me bhi nahi.

## Code likho

Submit karne se pehle ye check karo:

- C++: kya title `getline(cin >> ws, title)` se padha gaya, saade `getline(cin, title)` se nahi?
- Java: kya title `in.nextLine()` se padha gaya, `in.next()` se nahi?
- C: kya `scanf("%d ", &shelf)` me `%d` ke baad space hai, aur kya maine wo newline kaati jo `fgets` rakhta hai?
- Kya output bilkul `Shelf `, number, `: ` aur title hai?
- Kya maine aur kuch nahi chhapa?

[[code-tabs]]

> **Note:** C me `scanf("%d ", &shelf)` ka space `scanf` ko batata hai ki number ke baad ka saara whitespace skip karo, newline samet. Ye C++ ke `ws` wala hi kaam karta hai.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:shelf-dry-run]]

| Step | shelf | title | printed |
|---|---|---|---|
| read-shelf | 12 | – | – |
| read-title | 12 | `The Tiger of Kaziranga` | – |
| build | 12 | `The Tiger of Kaziranga` | – |
| print | 12 | `The Tiger of Kaziranga` | `Shelf 12: The Tiger of Kaziranga` |

Ab doosri row `ws` ke bina karo. `title` wala khaana khaali hoga. Ye bekhatra lagta hai, par aage ki har row khaali title le jaati hai. Testing ke waqt padhi hui value ek baar 2 nishaanon ke beech chhapo, jaise `[` aur `]`, aur khaali string turant `[]` ki tarah dikh jaati hai. Submit se pehle wo print hata do.

**Time complexity (samay) kya hai?** O(L), jahan L title ki lambai hai (zyada se zyada 80). Har character ek baar padha aur ek baar chhapa jaata hai.

**Space complexity kya hai?** Title rakhne ke liye O(L).

**Dilchasp observations.**

- Trap ko dono hisse chahiye: ek number read **aur phir** ek line read. Pehle line read, ya 2 number reads, safe hain.
- Galat program crash nahi hota. Wo ek yakeen aane wali line chhaapta hai jisme title gayab hai.
- C++, Java aur C, har ek ka newline skip karne ka apna tareeka hai: `ws`, `In` box, aur `scanf` format me ek space.

**Aam galtiyan.**

- `cin >> shelf` ke theek baad `getline(cin, title)`.
- Title ko `cin >>`, `in.next()` ya `split()` se padhna.
- Bina arguments ke `cin.ignore()` bulana; ye sirf 1 character skip karta hai, jo tab toot jaata hai jab line 1 space par khatam ho.
- `Shelf 12 :` ya `Shelf12:` chhapna, spaces galat jagah.

**Related problems.** Agar `big-ticket-number` chhoot gaya ho to wapas jaao. Aage `two-full-lines` ek ke baad ek 2 lines padhta hai, dono me spaces.

**Interview follow-up.** Agar line 1 me 2 numbers hote, shelf aur row, aur line 2 me title? Fix wahi rahega: dono numbers padho, phir `getline(cin >> ws, title)`. `ws` ek baar chahiye, number read ke baad aane wale pehle line read se theek pehle.

> **Note:** Aadat bana lo: C++ me har `getline` jo kisi `cin >>` ke baad aata hai, `getline(cin >> ws, s)` likha jaata hai.

**Number read ke baad, line padhne se pehle bachi hui newline skip karo: C++ me `getline(cin >> ws, s)`, Java me `in.nextLine()`.**
