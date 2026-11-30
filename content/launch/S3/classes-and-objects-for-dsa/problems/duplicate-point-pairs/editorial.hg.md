## Samasya

**Har report ek jagah `(x, y)` deti hai. Un report pairs i < j ko gino jo bilkul same jagah dete hain, yani `x` aur `y` dono barabar.**

```
Input:
6
1 2
3 4
1 2
1 5
1 2
3 4

Output:
4
```

Jagah (1, 2) 3 baar report hui: reports 1, 3 aur 5. Ye 3 pairs banati hain: (1, 3), (1, 5) aur (3, 5). Jagah (3, 4) 2 baar report hui, reports 2 aur 6, jo 1 pair hai. Jagah (1, 5) ek baar report hui. Kul 3 + 1 = 4 pairs.

## Samasya samjho

Turant code par mat koodo. Pairs ginna aasaan lagta hai, par "same jagah" ke peeche ek asli sawaal chhupa hai ki "barabar" ka matlab kya hai. Chalo dheere padhte hain aur pehle sawaal poochhte hain.

> **Note:** Interview me jab samasya "barabar" objects ki baat kare, to poochho ki barabar ka matlab kya hai: saare fields, kuch fields, ya same object? Yahan matlab saare fields hai: `x` aur `y` dono.

Statement ko tod kar dekho:

- **Ek report 2 numbers wala point hai.** `x` aur `y` saath chalte hain. Point 2 alag numbers nahi hai.
- **Same jagah matlab dono barabar.** (1, 2) aur (1, 5) `x` share karte hain par alag jagahein hain. (2, 5) aur (5, 2) same numbers use karte hain par wo bhi alag jagahein hain.
- **Hum pairs i < j ginte hain.** Reports ka har pair ek baar gina jaata hai, do baar nahi, aur koi report khud ke saath pair nahi banati.
- **Coordinates negative ho sakte hain.** Wo −10^9 se 10^9 tak jaate hain.

Hal pata nahi, par dhaancha pata hai:

```
read n points -> find the groups of equal points -> count the pairs inside each group
```

### Input ke sawaal

- Kitni reports? **1 se 2 · 10^5 tak.**
- Coordinates kitne bade? **−10^9 se 10^9 tak.** Har ek `int` me aata hai.
- Kya saari reports same jagah ho sakti hain? **Haan.** Sabse zyada pairs isi case me hain.
- Kya koi 2 reports same jagah na hon, aisa ho sakta hai? **Haan.** Tab jawab 0 hai.
- Kya reports ka order maayne rakhta hai? **Nahi.** Sirf ye maayne rakhta hai ki har jagah kitni baar aati hai. Isiliye hum unhe aazaadi se reorder kar sakte hain, jaise sort karke.

### Output ke sawaal

- Jawab kitna bada ho sakta hai? Chalo nikaalte hain. Sabse zyada pairs tab hain jab saari reports 1 jagah ki hon. Tab reports ka har pair ginta hai. n = 2 · 10^5 par ye n · (n − 1) / 2 = 2 · 10^5 · 199999 / 2 = 19999900000 pairs hain. Ye lagbhag 2 · 10^10 hai.
- Kya ye `int` me aata hai? **Nahi.** `int` 2147483647 par rukta hai, lagbhag 2.1 · 10^9. Jawab lagbhag 10 guna bada hai. Humhe C++ me `long long` aur Java me `long` chahiye.

Ab kaam aur uska size pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch haath se ginte hain.

**Example 1:** `(1, 2), (3, 4), (1, 2), (1, 5), (1, 2), (3, 4)` → 4.

**Kyun ye example?** Isme 3 ka ek group hai, 2 ka ek group aur ek akeli report. Isme (1, 5) bhi hai, jo apna `x` (1, 2) ke saath share karta hai. Jo hal sirf `x` dekhta hai, wo yahan zyada pairs ginta hai.

**Example 2:** `(7, 7), (7, 7), (7, 7)` → 3.

**Kyun ye example?** Ye 1 group hai, to poora jawab 1 formula se aata hai. Ye dikhata hai ki group ke andar pairs kaise badhte hain.

**Example 3:** `(2, 5), (5, 2), (2, 5), (5, 2)` → 2.

**Kyun ye example?** (2, 5) aur (5, 2) same 2 numbers se bane hain. Phir bhi wo alag jagahein hain. Jo hal x aur y ko mila deta hai, ya point ke 2 numbers ko sort kar deta hai, wo yahan fail hota hai.

**Ek group kitne pairs banata hai?** Maan lo ek jagah f baar report hui. Chalo gino:

- f = 1: koi pair nahi.
- f = 2: 1 pair.
- f = 3: (1, 2), (1, 3), (2, 3), to 3 pairs.
- f = 4: pehle 3 me 3 pairs, plus 4th har ek ke saath pair banata hai: 3 + 3 = 6.

Har nayi copy apne se pehle ki saari copies ke saath pair banati hai. To f ka group 0 + 1 + 2 + … + (f − 1) pairs banata hai. Ye jod f · (f − 1) / 2 hai. Ise dekhne ka ek aur tareeka. f copies me se har ek baaki f − 1 copies me se 1 ko partner chun sakti hai: f · (f − 1) chunav. Par isme har pair do baar gina jaata hai, har taraf se ek baar. To f · (f − 1) / 2 pairs hain. Jaancho: f = 4 deta hai 4 · 3 / 2 = 6. Sahi.

Observations:

- Alag jagahon ke pairs kabhi nahi ginte. To jawab saari jagahon par f · (f − 1) / 2 ka jod hai, jahan f wo ginti hai ki wo jagah kitni baar aayi.
- Example 1 me: (1, 2) ka f = 3, jo 3 deta hai. (3, 4) ka f = 2, jo 1 deta hai. (1, 5) ka f = 1, jo 0 deta hai. Kul 4.
- To asli kaam ye dhoondhna hai ki har jagah kitni baar aati hai.

### Brute force

Seedha tareeka har pair ko seedha jaanchta hai:

```
pairs = 0
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        if x[i] == x[j] and y[i] == y[j]:
            pairs = pairs + 1
```

Ye saaf taur par sahi hai: ye har pair i < j ko theek ek baar dekhta hai. Par n · (n − 1) / 2 pairs hain. n = 2 · 10^5 par ye lagbhag 2 · 10^10 checks hain. C++ bhi per second lagbhag 10^9 simple steps hi karta hai, to isme das se zyada seconds lagte hain. Python me ghante.

> **Note:** "Har pair dekho" O(n^2) hai. Jab n 10^5 ya zyada ho, to pair ginne wali samasya lagbhag hamesha chahti hai ki tum pehle items ko group karo aur har group par formula lagao.

Brute force chhote tests ke liye phir bhi hamara checker hai.

### Optimal

Groups jaldi kaise dhoondhein? **Points sort karo.** Agar hum `x` se sort karein, aur `x` barabar ho to `y` se, to barabar points ek doosre ke bagal me aa jaate hain. Har group sorted array me padosiyon ka ek run ban jaata hai.

Ye sach kyun hai? Maan lo 2 barabar points a aur c ke beech koi point b aa gaya. Sorted order matlab a ≤ b ≤ c. Par a = c, to b 2 barabar values ke beech dab gaya: b ko bhi unke barabar hona hi hai. To 2 barabar points ke beech kuch alag nahi baith sakta. Har group ek akhand run hai.

**Type.** Ek point 2 `int` fields hai. C++ me ye ek struct hai jo sort karna aur barabari jaanchna jaanta hai:

```cpp
struct Point {
    int x, y;
    bool operator<(const Point& o) const {
        if (x != o.x) return x < o.x;
        return y < o.y;
    }
    bool operator==(const Point& o) const { return x == o.x && y == o.y; }
};
```

C++ me struct ka koi `==` nahi hota jab tak tum na likho. 2 `Point` values ko `==` se compare karna uske bina compile bhi nahi hota. Ye achha hai: language tumse kehlwati hai ki "barabar" ka matlab kya hai.

Java me ye ek record hai:

```java
record Point(int x, int y) implements Comparable<Point> {
    public int compareTo(Point o) {
        if (x != o.x) return Integer.compare(x, o.x);
        return Integer.compare(y, o.y);
    }
}
```

Record hamare liye `equals` aur `hashCode` apne saare fields se likh deta hai. To `p.equals(q)` theek tab true hai jab dono `x` aur dono `y` barabar hon. Humhe yahi matlab chahiye.

**Runs ginna.** Sort ke baad array par chalo aur har run naapo. Reference `start` rakhta hai, current run ka pehla index. Jab `i` wala point `start` wale point se alag ho, ya `i` end tak pahunch jaaye, to run `[start, i)` hai, uski lambai f = i − start hai, aur wo f · (f − 1) / 2 jodta hai:

```
sort pts by (x, y)
pairs = 0, start = 0
for i from 1 to n:
    if i == n or pts[i] != pts[start]:
        f = i - start
        pairs += f * (f - 1) / 2
        start = i
```

Chalo Example 1 par chalate hain. Sorted: (1, 2), (1, 2), (1, 2), (1, 5), (3, 4), (3, 4). Pehla run (1, 2) ki 3 copies hai: wo 3 jodta hai. Phir (1, 5) ki 1 copy: wo 0 jodti hai. Phir (3, 4) ki 2 copies: wo 1 jodti hain. Kul 4. Sahi.

Aur Example 3. Sorted: (2, 5), (2, 5), (5, 2), (5, 2). 2 ke 2 runs hain, aur har ek 1 jodta hai, to kul 2. Numbers 2 aur 5 dono runs me aate hain, par alag fields me, isliye runs alag rehte hain. Phir sahi.

Kuch log thoda alag ginte hain: sorted array par chalo aur `same` rakho, yani current point ki pehle aayi copies ki ginti. Har nayi copy `same` pairs jodti hai, aur nayi jagah use 0 kar deti hai. Har run me ye 0 + 1 + … + (f − 1) jodta hai, wahi f · (f − 1) / 2. Ye bhi sahi hai, aur iska counter bhi usi wajah se 64-bit hona chahiye.

Ab lalchane wala galat mod. Sirf `x` se group karna lagbhag same dikhta hai, aur sort ke baad 1 condition chhota hai: `if pts[i].x != pts[start].x`. **Lekin ye galat jawab deta hai!** Example 1 me x = 1 wale 4 points hain: (1, 2) teen baar aur (1, 5) ek baar. `x` se group karne par wo 4 ka 1 run banate hain, jo 3 ki jagah 4 · 3 / 2 = 6 jodta hai. (3, 4) ke 1 pair ke saath code 7 print karta hai. Sort sahi tha; "same jagah" ka test galat tha. Dono fields match hone chahiye.

**Java ka jaal: `==` `equals` nahi hai.** Java ke liye is samasya ka ye sabse zaroori point hai. Ye line dekho:

```java
if (pts[i] == pts[start]) ...    // wrong
```

Objects par `==` fields compare nahi karta. Wo poochhta hai: "kya ye 2 naam memory me **same object** hain?". Har report apne `new Point(...)` se bani, to 2 alag reports hamesha 2 alag objects hain, bhale unke fields barabar hon. Test hamesha false hai, koi run 1 se aage nahi badhta, aur program har input par 0 print karta hai. Ye compile hota hai, chalta hai, aur jab bhi koi jagah dohraaye tab hamesha galat hai.

Sahi test `pts[i].equals(pts[start])` hai. Record ke saath `equals` fields compare karta hai. Saadi class ke saath dhyaan do: agar tum `equals` override nahi karte, to `Object` se mila `equals` `==` jaisa hi hai. To saadi class ko apna `equals` chahiye, aur uske saath apna `hashCode`, dono saath override kiye hue. Isiliye yahan record aasaan chunav hai.

Yahi jaal Java ke wrapper types me bhi chhupa hai. `Integer a = 1000, b = 1000;` me `a == b` false aata hai, jabki `a.equals(b)` true hai. 100 jaisi chhoti values par `a == b` sanyog se true hota hai, kyunki Java chhote `Integer` objects dobara use karta hai. Jo code chhote tests par chale aur bade par fail ho, wo sabse bura bug hai. Contents ke liye hamesha `equals` lo.

> **Note:** Java me objects par `==` matlab "same object". `equals` matlab "same contents", par sirf tab jab class use define kare. Records aur `String` ise define karte hain; tumhari apni saadi class tab tak nahi karti jab tak tum na likho.

Doosri languages me defaults alag hain. C++ me 2 struct values par `==` wahi compare karta hai jo tumhara `operator==` kehta hai, aur `&a == &b` same object ke baare me poochhta hai. Python me tuples par `==` contents compare karta hai, aur `is` same object ke baare me poochhta hai. JavaScript me 2 arrays par `a === b` same array ke baare me poochhta hai, isliye reference `a[0]` aur `a[1]` compare karta hai.

**Doosra jaal: ginti ka size.** Jawab 19999900000 ho sakta hai. `int` me wo ghoom jaata hai aur uski jagah −1474936480 print karta hai. Isi bug ka ek chupka roop bhi hai. Agar `pairs` `long long` ho tab bhi, `f` `int` ho to product `f * (f - 1)` `int` me compute hota hai. f = 2 · 10^5 par product lagbhag 4 · 10^10 hai, jo jodne se pehle hi overflow ho jaata hai. References `f` ko bhi 64-bit number banate hain.

**Value ya reference?** C++ me `vector<Point>` har point ke 8 bytes rakhta hai, sab 1 block me, aur `sort` values move karta hai. Java me `Point[]` 2 · 10^5 alag objects ke references rakhta hai. Sort references move karta hai, aur `equals` unke peeche jaakar fields padhta hai. Yahan dono kaafi tez hain.

**Python.** Reference har report ko tuple `(x, y)` ki tarah rakhta hai. Tuples pehle field se, phir doosre se sort hote hain, aur 2 tuples par `==` dono fields compare karta hai. To tuple pehle se wahi `Point` type hai jo humhe chahiye, sahi order aur sahi barabari ke saath. Python ka `is` "same object?" poochhta, Java ke `==` ki tarah; hum values ke liye use kabhi use nahi karte. Python integers kabhi overflow nahi hote, to ginti ko koi khaas type nahi chahiye.

**Ek aur tareeka: map se gino.** Tum har jagah ko point se count wale hash map me bhi gin sakte ho, aur phir har count ke liye f · (f − 1) / 2 jod sakte ho. Ye average me O(n) hai. Isme `equals` aur `hashCode` ka mel chahiye, jo record deta hai; poora contract S3 ke hashing chapter me hai. Sort ko sirf ek compare rule chahiye, aur yahi idea ye chapter practise karata hai.

## Code likho

Code se pehle sanity checks:

- Kya sort **x, phir y** compare karta hai?
- Kya "same jagah" **dono fields** jaanchta hai?
- Java me kya ye **`equals`** hai, `==` nahi?
- Kya `pairs` **aur `f`** 64-bit hain?
- Kya aakhri run gina gaya? Loop i = n tak chalta hai taaki aakhri run bhi band ho.
- Kya input fast padha jaata hai? 2 · 10^5 lines ho sakti hain.

[[code-tabs]]

C++ aur Java code line by line same hai: points padho, sort karo, runs par chalo. Sirf farak `operator==` banaam `equals`, aur `long long` banaam `long` ka hai. C barabari jaanchne ke liye bhi apna `qsort` compare function use karta hai: 0 result matlab barabar. JavaScript me ginti 2^53 se neeche rehti hai, to saada `Number` exact hai.

> **Note:** Aakhri group band karo. Run ginne wale loops aksar wo group bhool jaate hain jo array khatam hone par abhi khula hai. Loop ko end se ek kadam aage jaane dena, jaise yahan, ya loop ke baad aakhri group jodna, ise theek karta hai.

## Jaancho aur seekho

Chalo code ko 7 reports par chalate hain: (2, 3), (−1, 4), (2, 3), (2, −3), (−1, 4), (2, 3) aur (5, 5). Hum sort dekhte hain, phir har run ko uski lambai aur chalte total ke saath.

[[visual:pairs-dry-run]]

Sort ke baad order (−1, 4), (−1, 4), (2, −3), (2, 3), (2, 3), (2, 3), (5, 5) hai. Dhyaan do ki (2, −3) (2, 3) se pehle aata hai: barabar `x`, chhota `y`. Runs ki lambai 2, 1, 3 aur 1 hai, aur wo 1, 0, 3 aur 0 jodte hain. Jawab 4 hai.

**Time complexity:** sort ke liye O(n log n), n = 2 · 10^5 par lagbhag 3.5 · 10^6 comparisons, plus chalne ke liye O(n).

**Space complexity:** points ke liye O(n).

Dilchasp observations:

- **Sort "barabar items dhoondho" ko "apne padosi ko dekho" bana deta hai.** Ye trick compare rule wale kisi bhi type par chalti hai.
- **f ka group f · (f − 1) / 2 pairs deta hai.** Yahi formula handshakes, league ke matches, aur barabar numbers ke pairs ginta hai.
- **"Barabar" ek faisla hai.** Humne tay kiya ki iska matlab dono fields hai. Language ise tab tak nahi jaanti jab tak hum use `operator==` ya `equals` me likh na dein.

Humne kaise test kiya:

- Brute force ne, jo har pair jaanchta hai, har chhota test verify kiya.
- Barabar `x` aur alag `y` wale tests `x` se group karna pakadte hain. Ulte coordinates jaanchte hain ki (2, 5) (5, 2) nahi hai.
- 1 jagah ki 2 · 10^5 copies wala test 19999900000 deta hai aur `int` counter pakadta hai, aur O(n^2) loop bhi.
- Dohraayi jagah wala har test Java ka `==` pakadta hai, jo hamesha 0 print karta hai.

Aam galtiyan:

- Java objects ko `==` se compare karna.
- "Same jagah" ke liye sirf `x` jaanchna.
- `int` me ginna, ya `f * (f - 1)` `int` me compute karna.
- Aakhri run bhool jaana.
- Har pair do baar ginna, / 2 ke bina f · (f − 1).

Is chapter ki related samasyayein: `edge-list-sort` (kai levels wala compare rule) aur `node-chain-follow` (array me rakha ek chhota type jo apne index se milta hai).

Interview follow-ups:

- **Agar pair tab gine jab x barabar ho YA y barabar ho?** Barabar `x` wale pairs gino (`x` se group karke), plus barabar `y` wale pairs (`y` se group karke). Dono barabar wale pairs do baar gine gaye, to is samasya ka jawab ek baar ghatao. Ye inclusion aur exclusion hai.
- **Kitni alag jagahein report hui?** Wo sort ke baad runs ki ginti hai.
- **Kaunsi jagah sabse zyada baar report hui?** Chalte waqt sabse lamba run yaad rakho.
- **Agar points ke 3 coordinates hon?** `operator<` me `z` ko teesra level banao aur `==` me teesra field jodo. Java record me field jodo: `equals` khud update ho jaata hai.

**Revision card:** Points ko (x, y) se sort karo; barabar points runs banate hain; har run ke liye 64-bit me f · (f − 1) / 2 jodo; "same" matlab dono fields; Java me objects par `equals` lo, kabhi `==` nahi.

**Tay karo ki "barabar" ka matlab kya hai, use apne type me likho, aur sort ko barabar cheezein bagal bagal rakhne do. Phir pairs ginna bas runs naapna hai.**
