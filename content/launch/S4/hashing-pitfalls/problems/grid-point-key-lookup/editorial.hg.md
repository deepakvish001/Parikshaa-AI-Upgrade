## Samasya

**`n` points `(x, y)` diye hain jahan `|x|, |y| ≤ 10^9`, aur `q` sawaal, har ek ek point `(x, y)`. Jis sawaal ka point list me hai uske liye `YES` print karo, warna `NO`.**

```
Input:
3 4
2 -1
0 5
-3 4
0 5
5 0
-3 4
2 1

Output:
YES
NO
YES
NO
```

Borewells `(2, -1)`, `(0, 5)` aur `(-3, 4)` par hain. Sawaal `(0, 5)` aur `(-3, 4)` list me hain. `(5, 0)` wahi `(0, 5)` hai bas coordinates ulte, aur `(2, 1)` wahi `(2, -1)` hai bas sign badla; dono me se koi list me nahi hai.

Lookup khud tum pehle kar chuke ho: S4 `distinct-cells-on-walk` me tumne grid points ko set me daala tha, aur `aligned-lamp-posts-pairs` me ek coordinate se gina tha. Yahan nayi cheez **key** hai. Hash set har item ki 1 key rakhta hai. Point 2 numbers hai. 2 numbers ko 1 key banana aasaan lagta hai, aur kam se kam 3 natural tareeke hain jo 2 alag points ko same key de dete hain. Ye problem in 3 jaalon ko submission ganwaane se pehle dekhne ke baare me hai.

## Samasya samjho

Chalo theek se kehte hain ki "same point" ka matlab kya hai. 2 points tab same hain jab **dono** coordinates match karein: `x1 = x2` aur `y1 = y2`. Order maayne rakhta hai, `(3, 8)` `(8, 3)` nahi hai. Sign maayne rakhta hai, `(2, 1)` `(2, -1)` nahi hai.

To hume **pairs** ka set chahiye. Kuch languages ye muft me deti hain: Python tuple `(x, y)` ko seedha `set` me daal sakta hai, aur Java `record` ya `equals` aur `hashCode` wali class use kar sakta hai. Par bahut baar tum key ke roop me ek akela number ya ek akeli string chahoge, kyunki wo tez hai, kam memory leti hai, ya kyunki language me pairs ka hash nahi hai. C++ ka `std::unordered_set<pair<int, int>>` compile bhi nahi hota, kyunki standard library me `pair` ke liye `std::hash` nahi hai.

Key **injective** honi chahiye: alag points ki keys alag. Agar 2 alag points ek key share karein, to set unhe alag nahi kar sakta, aur jo point list me nahi hai uske sawaal par `YES` aata hai.

Hal ka dhaancha:

```
for each listed point: key = encode(x, y); add key to a set
for each question:     key = encode(x, y); print YES if key is in the set, else NO
```

Sab kuch `encode` par tika hai.

> **Note:** Galat key crash nahi karti aur dheema bhi nahi karti. Wo chupchaap aise point ke liye `YES` keh deti hai jo wahan nahi hai, aur sirf un inputs par jahan 2 points sanyog se takraayein. Random tests lagbhag kabhi wahan nahi pahunchte, to bug har sample se bach nikalta hai. Apni key ka injective hona saabit karo; use test karke paida mat karo.

### Input ke baare me sawaal

- Kitne points aur sawaal? **Har ek 5 · 10^4 tak.**
- Coordinate kitna bada? **-10^9 se 10^9 tak.** Dono signs, dono axes.
- Kya ek point do baar list me ho sakta hai? **Haan.** Set doosri copy ko ignore karta hai, jo hume chahiye.
- 1 coordinate kitni alag values le sakta hai? **2 · 10^9 + 1.** Yahi number hamari encoding ka base hai.

### Output ke baare me sawaal

- Kitni lines? **Theek `q`,** har sawaal ki 1, order me.
- Kya ek sawaal ke dono jawab ho sakte hain? **Nahi.** Wo `YES` hai ya `NO`.

## Hal tak pahuncho

Chalo kuch cases haath se nikaalte hain.

**Example 1:** list `(2, -1)`, `(0, 5)`, `(-3, 4)`; sawaal `(0, 5)`, `(5, 0)`, `(-3, 4)`, `(2, 1)` → `YES NO YES NO`.

**Kyun ye example?** Isme ek ulta point aur ek badle sign wala point hai. Jo key order ignore karti hai, jaise `x + y`, wo `(5, 0)` par `YES` kehti hai; jo key sign ignore karti hai, jaise `|x|` aur `|y|`, wo `(2, 1)` par `YES` kehti hai.

**Example 2:** list `(12, 3)`, `(4, 15)`; sawaal `(1, 23)`, `(41, 5)`, `(12, 3)` → `NO NO YES`.

**Kyun ye example?** `(12, 3)` ke digits chipkao to `123` milta hai; `(1, 23)` chipkao to bhi `123`. Yahi `(4, 15)` aur `(41, 5)` ke saath hota hai, dono `415`. Ye dikhata hai ki string key ko separator kyun chahiye.

**Example 3:** list `(10^9, -10^9)`, `(-10^9, 10^9)`; sawaal `(10^9, 10^9)`, `(-10^9, 10^9)`, `(-10^9, -10^9)` → `NO YES NO`.

**Kyun ye example?** Sabse door ke kone. In values ke liye bani number key badi honi chahiye, aur yahin 32-bit arithmetic toot ta hai.

Chalo number key ke saath index 0 se shuru karte hain. Base 10 ka 2-digit number socho: `47 = 4 · 10 + 7`. Digit 7 `0..9` me hai, to wo kabhi dahaai ki jagah me nahi chhalakta, aur digits ka har pair apna number deta hai. Hum yahi ek bahut bade base ke saath karte hain.

1. **Dono coordinates ko non-negative banao.** `OFF = 10^9` jodo. Tab `x + OFF` aur `y + OFF` `0..2 · 10^9` me hain.
2. **Base ko sabse bade "digit" se 1 bada chuno.** `W = 2 · 10^9 + 1`.
3. **Key = `(x + OFF) · W + (y + OFF)`.** Doosra "digit" `y + OFF` `W` se chhota hai, to wo kabhi pehle me nahi chhalakta.

Point `(0, 5)`: `(0 + 10^9) · 2000000001 + (5 + 10^9) = 2000000002000000005`. Point `(5, 0)`: `2000000012000000005`. Alag, jaisa hona chahiye.

Key kitni badi ho sakti hai? Sabse badi `(10^9, 10^9)` par hai: `2 · 10^9 · (2 · 10^9 + 1) + 2 · 10^9 = 4000000004000000000`, lagbhag `4 · 10^18`. Signed 64-bit integer lagbhag `9.22 · 10^18` tak rakhta hai. **Ye fit hoti hai, jagah bach ke, par sirf 64 bits me.**

Observations:

- **Key base `W` me ek 2-digit number hai.** Ye theek tab injective hai jab har "digit" `0..W - 1` me ho.
- **Negative coordinates ko pehle shift karna zaroori hai.** Negative "digit" apne upar wale se udhaar leta hai.
- **Product ko 64 bits chahiye,** aur wo multiply se **pehle** chahiye, baad me nahi.
- **String key ko separator chahiye,** warna 2 numbers ke beech ki seema kho jaati hai.

### Brute force

List ko jaisa hai waisa rakho aur har sawaal ko har point se compare karo.

```
for each question (x, y):
    answer = NO
    for each listed point (px, py):
        if px == x and py == y: answer = YES
    print answer
```

Na key, na jaal: ye dono coordinates seedhe compare karta hai. Par iski keemat `n · q` comparisons hai, limits par `5 · 10^4 · 5 · 10^4 = 2.5 · 10^9`, jo kisi bhi language me 1 second ke liye bahut dheema hai aur Python me to bilkul bekaar. Chhote tests par ye hamara `brute.py` hai.

### Optimal

Upar wale formula se har point ko 1 number me encode karo, list ki keys hash set me daalo, aur har sawaal ka jawab 1 lookup se do. Ye expected O(n + q) hai.

Ab 3 jaal, har ek hamare tests me ek asli galat hal.

**Jaal 1: multiply 32 bits me hota hai.** Java me:

```java
final int OFF = 1000000000;
final int W = 2000000001;
long key = (x + OFF) * W + (y + OFF);   // x, y are int
```

Variable `long` hai, to safe lagta hai. **Par ye galat jawab deta hai!** Java (aur C++) pehle right-hand side nikaalte hain, uske hisson ke types ke saath. `x`, `OFF` aur `W` sab `int` hain, to `(x + OFF) * W` ek `int` multiply hai jo 2^32 modulo ghoom jaata hai, aur sirf ghooma hua result `long` me badhaaya jaata hai. Ab kai alag points ek key share karte hain. Ek thos pair: `(0, 0)` aur `(2, 294967294)`. Pehle hisse `2 · W = 4000000002` se alag hain, aur `4000000002 - 2^32 = -294967294`, to wrap ke baad `(2, ...)` ka pehla hissa 294967294 chhota hai, aur `y` wala hissa theek wahi fark poora kar deta hai. Sirf `(0, 0)` list me ho aur `(2, 294967294)` ke baare me poochho, to program `YES` print karta hai.

**Aisa kyun hota hai?** Left wale variable ka type kabhi nahi badalta ki right side kaise nikaali jaati hai. Fix ye hai ki multiply se pehle ek hissa 64-bit bana do: `x` aur `y` ko `long` ki tarah padho, ya `OFF` aur `W` ko `long` declare karo, ya cast karo `(long)(x + OFF) * W`. C++ me bhi yahi niyam hai: `int` guna `int` `int` hai, `long long key = ...` ke andar bhi. C++ me signed `int` ka overflow to undefined behaviour bhi hai, to program kuch bhi kar sakta hai; Java me ye defined wrap hai, isiliye Java version chupchaap galat jawab deta hai.

**Jaal 2: chipke hue digits.** Python me:

```python
key = str(x) + str(y)
```

`(12, 3)` `"123"` banta hai aur `(1, 23)` bhi `"123"` banta hai. Signs nahi bachaate: `(-1, 23)` aur `(-12, 3)` dono `"-123"` hain. String ne wo jagah kho di jahan 1 number khatam hua tha. Fix ek separator hai jo number ke andar nahi aa sakta: `f"{x},{y}"`. Ab `"12,3"` aur `"1,23"` alag hain. Python tuple `(x, y)` ko seedha bhi use kar sakta hai, jo sabse saaf hai.

**Jaal 3: negatives bhool jaana.** C++ me:

```cpp
const long long W = 1000000001LL;
long long key = x * W + y;
```

`W = 10^9 + 1` `0..10^9` wale `y` ke liye kaafi jagah hai, aur multiply 64-bit hai, to ye dhyaan se likha lagta hai. Par `y` negative ho sakta hai. Tab `(5, -1)` deta hai `5W - 1`, aur `(4, 10^9)` deta hai `4W + 10^9 = 4W + (W - 1) = 5W - 1`. Same key. Negative `y` ne `x` wale hisse se 1 udhaar liya, jaise `47` ko `5` dahaai aur `-3` ikaai likhna. Fix shift hai: dono coordinates me `OFF` jodo taaki har "digit" `0..W - 1` me ho.

**Contest me inhe pehle se kaise dekhein:** jab bhi kai numbers ko 1 key me pack karo, 3 sawaal poochho. Kya har hissa `0..W - 1` me hai (negatives shift karo)? Kya base sabse bade hisse se bada hai? Kya arithmetic pehle multiply se hi 64-bit hai (aur kya sabse badi key fit hoti hai)? String key ke liye poochho: kya separator hai?

Sahi keys me se kaunsi chuno? Ye 3 sahi hain, aur unki keemat alag hai. **Number key** 8 bytes ki hai, tez hash hoti hai aur 1 kadam me compare hoti hai; bound check karne ke baad C++ aur Java me yahi aam choice hai. **String key** `"x,y"` sahi likhna aasaan hai aur har language me chalti hai, JavaScript samet, par har key 23 characters tak ki ek nayi string hai jise banana, akshar-akshar hash karna aur store karna padta hai; 10^5 points ke liye theek hai, 10^7 ke liye nahi. **Pair key** (Python tuple, Java `record`, apne hash ke saath C++ `pair`) design se hi 2 numbers ko alag rakhti hai, to saabit karne ko kuch nahi, par Java me har pair ek object hai jisme 2 boxed ya primitive fields hain, jo in 3 me sabse bhaari hai. Acchi aadat ye hai ki number key ke theek upar uska bound check comment me likho, taaki agla padhne wala dekhe ki wo kyun nahi takra sakti.

**C++: `long long` me shifted key, ek safe hash set.**

```cpp
const long long OFF = 1000000000LL;
const long long W = 2000000001LL;
unordered_set<long long, SafeHash> seen;
seen.reserve(2 * n + 1);
for (int i = 0; i < n; i++) {
    long long x, y;
    cin >> x >> y;
    seen.insert((x + OFF) * W + (y + OFF));
}
```

`SafeHash` splitmix64 hai ek random offset ke saath jo program shuru hote hi tay ho jaata hai. Is chapter ka lesson batata hai kyun: gcc ka `unordered_set` ek integer ko usi ke barabar hash karta hai, to test likhne wala aisi keys chun sakta hai jo sab 1 bucket me girein. Yahan keys un coordinates se aati hain jo tests chunte hain, to hum wo daav nahi lagaate. `reserve` bucket count ek baar set karta hai, taaki table badhte hue dobara na bane.

**Java: wahi `long` hisson ke saath.**

```java
final long OFF = 1000000000L;
final long W = 2000000001L;
HashSet<Long> seen = new HashSet<>(2 * n + 1);
for (int i = 0; i < n; i++) {
    long x = in.nextLong(), y = in.nextLong();
    seen.add((x + OFF) * W + (y + OFF));
}
```

`OFF` aur `W` `long` hain, aur `x` aur `y` bhi, to har kadam 64-bit hai. `HashSet` ke liye har key ek `Long` object me box hoti hai, jiski memory aur time me keemat hai, par 5 · 10^4 keys chhoti baat hai. Millions keys ke liye `long[]` sort karo aur `Arrays.binarySearch` use karo, jo C reference karta hai.

**Ye sahi kyun hai?** Har point ke liye `x + OFF` aur `y + OFF` `0..W - 1` me hain. Agar 2 points ki same key hoti, to `(x1 + OFF) · W + (y1 + OFF) = (x2 + OFF) · W + (y2 + OFF)`. Dono taraf `W` modulo lene se `y1 = y2` milta hai, aur phir pehle hisse barabar hain, to `x1 = x2`. To alag points ki keys hamesha alag hain, aur set theek "kya ye point list me hai?" ka jawab deta hai.

## Code likho

Sanity checks:

- Kya har coordinate "digit" banne se pehle `10^9` se shift hua hai?
- Kya `W` kam se kam `2 · 10^9 + 1` hai?
- Kya multiply 64 bits me, 64-bit hisson ke saath hota hai?
- Agar strings use karte ho, to kya separator hai?
- Kya har sawaal ki 1 line print hoti hai, order me?

[[code-tabs]]

Python number key use karta hai; Python integers kabhi overflow nahi hote, to wahan jaal sirf chipki hui string hai. C++ aur Java 64-bit key ko hash set me use karte hain. C ke paas hash set nahi hai, to wo keys sort karta hai aur har sawaal binary search se jawab deta hai, O((n + q) log n). JavaScript alag hai: uske numbers sirf 2^53 tak exact hain, lagbhag `9 · 10^15`, aur hamari keys `4 · 10^18` tak jaati hain, to number key alag points ko round karke same value bana degi. JavaScript reference uski jagah string `x + "," + y` use karta hai.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur har point ko 1 number bante dekhte hain.

[[visual:borewell-dry-run]]

List ke 3 borewells 3 keys bante hain. `(0, 5)` aur `(-3, 4)` aisi keys banaate hain jo set me hain; `(5, 0)` aur `(2, 1)` aisi keys banaate hain jo nahi hain, to jawab `YES NO YES NO` hain.

**Time complexity:** hash set ke saath expected O(n + q), sorting aur binary search ke saath O((n + q) log n). 10^5 points aur sawaalon ke liye lagbhag 10^5 hash operations, brute force ke 2.5 · 10^9 comparisons ke saamne.

**Space complexity:** keys ke liye O(n).

Dilchasp observations:

- **Number key base `W` me 2-digit number hai.** Shift karo taaki har digit `0..W - 1` me ho, aur `W` har digit se bada chuno.
- **Variable ka type right side ka arithmetic nahi badalta.** `long key = intA * intB` 32 bits me multiply karta hai.
- **String key ko separator chahiye.** Uske bina numbers ke beech ki seema kho jaati hai.
- **JavaScript numbers 2^53 ke upar exactness kho dete hain,** to wahan badi number keys strings ya `BigInt` honi chahiye.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- `(0, 0)` aur `(2, 294967294)` jaise pairs wale tests, jo is tarah bane hain ki 32 bits me nikaalne par unki keys match karein, `int` multiply ko pakadte hain. Bade anti tests me aise hazaaron pairs hain.
- `(12, 3)` aur `(1, 23)` wale tests, minus sign ke saath aur bina, chipki string ko pakadte hain.
- `(5, -1)` aur `(4, 10^9)` wale tests chhoote shift ko pakadte hain.
- Map ke 4 kone check karte hain ki sabse badi key fit hoti hai.
- Random tests list ke points, ulte points, badle sign wale points aur padosiyon ko milaate hain.

Aam galtiyan:

- `long` ya `long long` assignment ke andar chhupa `int` multiply.
- Bina separator ke `str(x) + str(y)`.
- Negative `y` aur bina shift ke `x * W + y`.
- Bahut chhota base `W`, jaise `2 · 10^9` tak ki values ke liye `10^9`.
- Key ke roop me `x + y`, `x * y` ya `x ^ y`: type karna aasaan, aur collisions se bhara.
- C++ me `unordered_set<pair<int, int>>` aazmaana, jo apne hash ke bina compile nahi hota.

Is chapter ki related problems: `same-count-registers` (Java `Integer` cache jaal), aur `duplicate-segments-count`, jise 4 coordinates se bani key chahiye.

Interview follow-ups:

- **Agar 3 coordinates hon, `(x, y, z)`?** `2 · 10^9 + 1` size ke 3 "digits" ko lagbhag `8 · 10^27` chahiye, 64 bits se bahut upar. Tuple use karo, separators wali string, ya 2 hash keys mila kar; ya triples sort karke binary search.
- **Agar coordinates sirf `10^4` tak hon?** Tab `W = 2 · 10^4 + 1` aur sabse badi key lagbhag `4 · 10^8` hai, jo `int` me bhi fit hoti hai. Maan lene ki jagah har baar bound check karo.
- **C++ me `pair` ko hash kaise karein?** `operator()` wala ek struct likho jo dono hisse milaaye, jaise `splitmix64(a * W + b)`, ya `std::map<pair<int, int>, ...>` use karo, jise sirf `<` chahiye.
- **Kya `x * 31 + y` ko key bana sakte ho?** Ek aise hash set ke **hash** ki tarah jo equality bhi check karta hai, haan: collisions sirf time khaate hain. Ek aisi **key** ki tarah jo point ki jagah leti hai, nahi: collisions galat jawab dete hain. Jaano ki tum kaunsa likh rahe ho.

**Revision card:** key = `(x + 10^9) · (2 · 10^9 + 1) + (y + 10^9)`, multiply se pehle 64-bit, max lagbhag `4 · 10^18`; ya separator ke saath `"x,y"`. Jaal: 32-bit multiply, chipke digits, bina shift ke negative `y`.

**Composite key tumhare chune hue base me ek number hai: har hisse ko uski digit range me shift karo, base kaafi bada rakho, aur arithmetic us type me karo jo sabse badi key rakh sake.**
