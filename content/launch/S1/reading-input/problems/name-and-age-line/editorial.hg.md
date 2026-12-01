## Samasya

**Barmer ke ek free health camp me har mareez desk par apna naam aur umar batata hai. Dono ek hi line par aate hain, pehle naam. Unhe padho aur `<name> is <age> years old` chhapo.**

```text
Input:  Ritika 14
Output: Ritika is 14 years old
```

Starter khaali hai. Dono reads aap likhte ho. Un reads ka order hi sabak hai.

## Samasya samjho

**Input.** Ek line me 2 values, ek space se alag.

- Pehli value: **naam**. Isme 1 se 20 English letters hain aur koi space nahi, isliye ye ek **word** hai.
- Doosri value: **umar**, 1 se 120 tak ka poora number.

**Output.** Ek line: naam, phir ` is `, phir umar, phir ` years old`.

**Process.** Kuch nahi. Kaam sirf itna hai ki har value sahi dabbe me jaaye.

Format ko reads me badlo. Har value ki ek row, statement ke order me:

| Value | Type (from constraints) | C++ | Java |
|---|---|---|---|
| name | one word, 1 to 20 letters | `cin >> name;` | `in.next()` |
| age | 1 to 120, fits in `int` | `cin >> age;` | `in.nextInt()` |

> **Note:** Table ki rows ka order hi aapke code lines ka order hai. Statement kehta hai pehle naam, isliye pehla read word read hona chahiye. Agar aapke reads alag order me hain, to values galat dabbon me chali jaati hain.

Solution ki shakal ye hai:

```text
READ name    (a word)
READ age     (an int)
PRINT name, " is ", age, " years old"
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `Ritika 14` → `Ritika is 14 years old`

Kyun ye example? Ye pehla sample hai. Word read space par ruk jaata hai, isliye `name` ko `Ritika` milta hai. Number read space skip karke 14 leta hai.

**Udaharan 2:** `Dhanraj 101` → `Dhanraj is 101 years old`

Kyun ye example? Ye doosra sample hai. Umar me 3 digits hain. Ye phir bhi `int` me aaraam se aati hai, isliye kuch khaas nahi chahiye.

**Udaharan 3:** `A 1` → `A is 1 years old`

Kyun ye example? Ye sabse chhota input hai: 1 letter ka naam aur umar 1. Output kehta hai "1 years", jo acchi English nahi, par statement bilkul yahi form maangta hai. **Jo maanga hai wahi chhapo, jo acha lage wo nahi.**

**Udaharan 4:** `ANAND 45` → `ANAND is 45 years old`

Kyun ye example? Naam capital letters me hai. Hum ise bilkul waisa hi chhaapte hain. Uska case badalne ka koi rule nahi hai.

Dry run me hum Udaharan 1 follow karenge, kyunki ye pehla sample hai.

**Observations.**

- Word read agle space tak ke letters leta hai. Number read space skip karke digits leta hai. Isliye 2 reads ek ke baad ek line ko hamare liye tod dete hain.
- Naam me koi space nahi. Isliye word read kaafi hai. Yahan line read ki **zaroorat nahi**.
- Text line se pehle koi number nahi hai, isliye lesson wala getline trap yahan nahi hota. Wo aapko `number-then-line` me milega.

### Brute force

Sabse seedha tareeka poori line ko text ki tarah padhta hai aur use letter-by-letter chalta hai. Space se pehle ke letters `name` me jaate hain. Space ke baad ke letters `age_text` me.

```text
text ← the whole line
name ← "", age_text ← "", seen_space ← false
FOR each character ch in text:
    IF ch is a space: seen_space ← true
    ELSE IF seen_space: add ch to age_text
    ELSE: add ch to name
PRINT name + " is " + age_text + " years old"
```

Ye haath se wahi karta hai jo word aur number reads pehle se hamare liye karte hain. Ye umar ko text hi rakhta hai, isliye agle saal us me 1 jod bhi nahi sakte. Ye sirf ye dekhne ke kaam ka hai ki reads andar kya karte hain.

### Optimal

Word padho, phir number, phir chhapo:

```text
name ← read word
age ← read int
PRINT name, " is ", age, " years old"
```

**Ek galat mod: galat order me padhna.** Ek learner sochta hai "umar zaroori number hai" aur likhta hai `cin >> age >> name;`. Reader `Ritika` par hai. Wo number padhne ki koshish karta hai, letter `R` dekhta hai, aur fail ho jaata hai. C++ me fail hua read `age` ko 0 kar deta hai, aur fail ke baad har agla read kuch nahi karta, isliye `name` khaali reh jaata hai. Program ` is 0 years old` chhaapta hai. Judge kehta hai Wrong Answer. **Sabak: reads statement ke order ke peeche chalne chahiye.**

**Ek aur galat mod: word ki jagah line.** Java me learner likhta hai `String name = in.nextLine();`. Par `nextLine()` line ka baaki hissa le leta hai, `Ritika 14`. Ab `in.nextInt()` ke liye kuch nahi bacha. Use `null` milta hai, `Integer.parseInt` exception phenkta hai, aur program ruk jaata hai: Runtime Error. Python me bhi yahi jaal hai: `name = input()` poori line le leta hai, aur phir `int(input())` ko doosri line nahi milti aur wo crash ho jaata hai.

> **Note:** Line read tabhi use karo jab value me spaces ho sakte hain. Bina space wala naam ek word hai: C++ me `cin >> name`, Java me `in.next()`.

## Code likho

Submit karne se pehle ye check karo:

- Kya pehla read word read hai aur doosra number read?
- Kya `name` ek `string` (C++) ya `String` (Java) hai?
- Kya maine ` is ` aur ` years old` dono taraf bilkul ek space ke saath chhapa?
- Kya maine naam ka case nahi badla?
- Kya maine aur kuch nahi chhapa, jaise "Enter your name"?

[[code-tabs]]

> **Note:** C me word `scanf("%31s", name)` se ek `char` array me padha jaata hai. Array me letters ke liye jagah chahiye aur 1 aur ending `'\0'` ke liye. 20 letters tak ke liye 32 ka size safe hai.

## Jaancho aur seekho

Chalo pehle sample `Ritika 14` par code ka dry run karte hain.

[[visual:name-age-dry-run]]

| Step | name | age | printed |
|---|---|---|---|
| read-name | `Ritika` | – | – |
| read-age | `Ritika` | 14 | – |
| build | `Ritika` | 14 | – |
| print | `Ritika` | 14 | `Ritika is 14 years old` |

Ab galat order ko kaagaz par try karo. Pehli row `Ritika` ko `age` me daalne ki koshish karegi. Wo row hi fail ho jaati hai, aur baaki table bekaar hai. Reading bug dry run ki sabse pehli row me dikhta hai, isliye use hamesha check karo.

**Time complexity (samay) kya hai?** O(L), jahan L line ki lambai hai (zyada se zyada 24 characters). Padhna aur chhapna har character ko ek baar chhoota hai.

**Space complexity kya hai?** Naam ke liye O(L), zyada se zyada 20 letters.

**Dilchasp observations.**

- Ek input line me alag-alag types ki values ho sakti hain. Har read sirf apna tukda leta hai.
- C++ me fail hua read crash nahi karta. Wo chupchaap 0 deta hai aur aage ke reads rok deta hai. Isi liye galat-order bugs "mere program ne kuch ajeeb chhapa" jaise lagte hain.
- Java me yahi galti aksar exception ke saath crash hoti hai, jo pakadna aasaan hai.

**Aam galtiyan.**

- Umar pehle padhna.
- Naam ko line read (`nextLine`, `input()`) se padhna, jo umar ko bhi nigal jaata hai.
- `is` ko bina spaces ke chhapna, jaise `Ritikais14`.
- `years` ki jagah `year` likhna.

**Related problems.** Agar `three-readings-one-line` chhoot gaya ho to wapas jaao. Aage `full-address-line` me ek value ke andar spaces hain, jahan line read **hi** sahi tool hai.

**Interview follow-up.** Agar input `14 Ritika` hota, pehle umar? Tab aap pehle number padhte aur phir word. Code badalta hai, par rule wahi rehta hai: order statement se copy karo.

> **Note:** Code se pehle input ko order me bol ke dekho: "ek word, phir ek number". Phir har ek ke liye ek read likho, usi order me.

**Har value ke liye ek read likho, statement ke order me, aur bina space wali value ke liye word read use karo.**
