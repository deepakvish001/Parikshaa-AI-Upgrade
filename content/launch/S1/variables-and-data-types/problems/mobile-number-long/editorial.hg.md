## Samasya

**Nalanda Hostel ki reception desk ek line dikhati hai jab warden ko kisi parent ko call karna hota hai. Mobile number `m` aur parent ka naam pehle se padhe ja chuke hain. `Call <name> at <m>` print karo. Pech ye hai: har 10 digit ka mobile number `int` ke liye bahut bada hota hai.**

```text
Input:   9876543210 Kavya
Output:  Call Kavya at 9876543210
```

Output ek simple line hai: 2 fixed shabd, naam aur number. Na koi loop hai, na koi condition. Poora seekh us box me hai jo `m` ko rakhta hai, isliye hum zyada samay wahin lagayenge.

## Samasya samjho

Chalo seedha solution par nahi kudte. Jab koi problem aasaan dikhti hai, to khatra ye hota hai ki hum padhna band kar dete hain aur jo pehla tareeka aata hai wahi type kar dete hain. Yahan ek system hamari madad karta hai. Pehle hum problem samajhte hain, aur uske baad hi code likhte hain.

Phone number ek normal whole number jaisa dikhta hai, isliye beginner bina soche `int` utha leta hai. Ye problem aise banayi gayi hai ki ye aadat har ek test par fail ho. Chhoti problem hai, par seekh ek tez hai.

> **Note:** "Ye ek number hai" type chunne ke liye kaafi nahi hai. Poochho ki ye kitna bada ho sakta hai, phir wo sabse chhota type chuno jo pakka kaafi bada ho.

**Statement ko tukdon me todo.** Statement dheere se padho aur key shabd nikaalo.

- Input me **2 values** hain: mobile number `m` aur parent ka **naam**.
- Output **ek line** hai jo 4 tukdon se bani hai: `Call`, naam, `at`, number.
- Naam bilkul **waise hi print hona chahiye jaise type hua**. Hum chhote letters ko capital nahi karte.
- Number **saare 10 digits** ke saath print hona chahiye, andar koi space ya dash nahi.

Jo function hume bharna hai wo bahut chhota hai. Shabdon me wo ye hai:

```text
printCall(m, name)    // m is a 64-bit whole number, name is a string
                      // prints one line: Call <name> at <m>
```

Hume input, output aur ek hi risk pata hai: `m` ka size.

> **Note:** Neeche ke sawaal chhote hain, par zaroori hain. Agar ek bhi jawab badle, to solution bhi badal sakta hai. Yahan ek jawab (`m` ki range) wo type badal deta hai jo hume chunna hai.

**Input ke baare me sawaal.**

- Kya `m` negative ho sakta hai? **Nahi.** Phone number me minus sign nahi hota.
- `m` ki range kya hai? **6000000000 se 9999999999.** Indian mobile numbers 6, 7, 8 ya 9 se shuru hote hain, aur unme 10 digits hote hain.
- Kya `m` 0 se shuru ho sakta hai? **Nahi.** To number ke roop me store karne par koi digit khota nahi.
- Kya naam khali hai? **Nahi.** Usme 1 se 20 letters hain.
- Kya naam ke andar space ho sakta hai? **Nahi.** Wo ek hi shabd hai.
- Kya naam me capital letters hain? **Dono ho sakte hain.** `Kavya`, `MANJULA` aur `zoya` sab valid hain.
- Kya naam shabd `Call` ho sakta hai? **Haan.** Wo sirf ek naam hai, isliye hum use kisi khaas tareeke se nahi dekhte.

**Output ke baare me sawaal.**

- Kitni lines? **Bilkul ek.**
- Kya koi jawab na ho, aisa ho sakta hai? **Nahi.** Har input ka jawab hai.
- Kya ek se zyada sahi jawab ho sakte hain? **Nahi.** Bilkul ek hi sahi output hai, isliye `Call` ya `at` me spelling ki galti se jawab galat ho jata hai.

**Ek sawaal aur: overflow.** `int` sirf 2147483647 tak ki values rakhta hai. Kya `m` isse upar ja sakta hai? **Haan, aur hamesha jata hai.** Yahi problem ka dil hai. Ab hume basic samajh mil gayi hai, aur hum solution ki taraf badh sakte hain. Agar kisi bhi jagah tum unsure ho, to is list par wapas aao aur code theek karne se pehle apna system theek karo.

## Hal tak pahuncho

Pehle type. Yahi ek asli faisla hai, isliye ise feeling se nahi, numbers se karte hain.

`int` 32 bits use karta hai. Iski sabse badi value 2^31 − 1 = 2147483647 hai. Is number me 10 digits hain, aur har mobile number me bhi. Isliye digits ginna ek jaal hai: dono me 10 digits hain, par dono ka size ek jaisa nahi hai. Hume pehla digit bhi compare karna hoga. 2147483647 2 se shuru hota hai, aur har mobile number 6 ya usse bade digit se.

To sabse chhota mobile number, 6000000000, bhi `int` limit ka lagbhag 2.8 guna hai. Sabse bada, 9999999999, limit ka lagbhag 4.7 guna hai. Aisa koi mobile number nahi jo `int` me aa jaye.

C++ aur C me `long long`, aur Java me `long`, 64 bits use karte hain. Inki sabse badi value 9223372036854775807 hai, lagbhag 9.2·10^18. Ye 9999999999 se bahut zyada hai, isliye ye types safe hain.

Ab examples try karte hain. Hum inhe jaan-bujhkar chunenge.

**Udaharan 1:** `9876543210 Kavya`

Chalo har kadam haath se chalte hain.

1. Pehla shabd `9876543210` padho. Use `m` me rakho, jo 64-bit ka box hai. Ab `m = 9876543210`.
2. Doosra shabd `Kavya` padho. Use `name` me rakho.
3. Line fixed shabd aur ek space se shuru karo: `Call `.
4. Naam jodo: `Call Kavya`.
5. Ek space, fixed shabd `at` aur ek space jodo: `Call Kavya at `.
6. Number ko text ki tarah jodo, saare 10 digits: `Call Kavya at 9876543210`.
7. Line aur newline print karo.

Output: `Call Kavya at 9876543210`. Ye sample jaisa hi hai.

**Kyun ye example?** Ye sample hai, isliye shuru karne ki sabse aasaan jagah hai. Ye order ka badlaav dikhata hai: number input me pehle aata hai, par output me aakhir me.

**Udaharan 2:** `7012345678 Harpreet`

1. `7012345678` ko `m` me padho. Ab `m = 7012345678`. Ye 7 se shuru hota hai aur isme 10 digits hain.
2. `Harpreet` ko `name` me padho.
3. Line banao: `Call ` + `Harpreet` + ` at ` + `7012345678`.
4. Print karo.

Output: `Call Harpreet at 7012345678`.

**Kyun ye example?** Ye ek alag parent hai aur naam lamba hai. Number me doosre sthaan par 0 bhi hai. Number ke beech ka 0 safe hota hai, kyunki sirf shuru ka 0 kho jata hai, aur koi mobile number 0 se shuru nahi hota.

**Udaharan 3:** `6000000000 A`

1. `6000000000` ko `m` me padho. Ab `m = 6000000000`.
2. `A` ko `name` me padho.
3. Line banao: `Call A at 6000000000`.
4. Print karo.

Output: `Call A at 6000000000`.

**Kyun ye example?** Isme sabse chhota allowed number aur sabse chhota naam hai. Ye sabse chhota number bhi 2147483647 se upar hai. To koi "lucky" test nahi hai jahan `int` wala program pass ho sake. Har test type ka test hai.

**Udaharan 4:** `6666666666 Call`

1. `6666666666` ko `m` me padho.
2. `Call` ko `name` me padho.
3. Line banao: `Call ` + `Call` + ` at ` + `6666666666`.
4. Print karo.

Output: `Call Call at 6666666666`.

**Kyun ye example?** Naam fixed shabd ke jaisa hi hai. Ajeeb lagta hai, par kuch nahi badalta. Niyam hamesha wahi hai: fixed shabd, naam, fixed shabd, number. Jo program `Call` shabd ke saath chaalaaki karne ki koshish karta hai, wo yahan fail ho sakta hai.

**Hum kaun sa example chunte hain?** Hum Example 1 chunte hain. Ye sample hai, na bahut chhota na bahut bada, aur ise hum dimaag me rakh sakte hain. Isme ek number hai jise 64 bits chahiye, mixed case wala naam hai, aur order ka badlaav hai. Aage hum code ko isi par dry run karenge.

**Observations.**

- Har input `int` ko tod deta hai. Doosri problems me chhote tests galat type ko chhupa sakte hain. Yahan kuch nahi chhupta.
- 2 values ek order me aati hain aur doosre order me jaati hain. Input ke order me print karna ek asli risk hai.
- Number jaisa hai waisa hi print hota hai. Hum use kabhi add, subtract ya multiply nahi karte. Hum sirf dikhate hain.
- Kaam bahut chhota hai. Hume naam ka har letter likhna hai, isliye O(L) samay sabse kam hai, jahan L naam ki lambai hai.

**Size ke boxes.** Code likhne se pehle, chalo box sizes ki ek chhoti table rakhte hain. Ye lagbhag har problem me kaam aati hai.

| Type | Bits | Sabse badi value | 9999999999 aata hai? |
|---|---|---|---|
| `int` (C, C++, Java) | 32 | 2147483647 | Nahi |
| Java me `long` | 64 | 9223372036854775807 | Haan |
| C aur C++ me `long long` | 64 | 9223372036854775807 | Haan |
| Windows par C++ me `long` | 32 | 2147483647 | Nahi |

> **Note:** Aakhri row ek jaal hai. Kuch systems par, jaise Windows par C++ me, `long` sirf 32 bits ka hota hai. Java me `long` hamesha 64 bits ka hota hai. C aur C++ me safe rehne ke liye, jab bhi 64 bits chahiye, har baar `long long` likho.

### Seedha tareeka

Idea chhota hai. `m` ko 64-bit box me rakho, jaisa starter karta hai. Phir tukde jodo aur ek hi baar me print kar do.

```text
READ m, name              (already done by the starter, m in a 64-bit box)
line <- "Call " + name + " at " + m
PRINT line
```

Har language number aur text ko aise jodti hai:

- Python me, `str(m)` jodne se pehle number ko text bana deta hai. Python ke integers ki koi limit nahi hoti, isliye overflow nahi hota.
- C++ me, `to_string(m)` ek `long long` ke liye wahi karta hai. Tum har tukde ko ek ke baad ek `cout` me bhi bhej sakte ho.
- Java me, string ke baad `+` `long` ko text ki tarah jod deta hai.
- C me, ek `printf` jisme naam ke liye `%s` aur number ke liye `%lld` ho.
- JavaScript me, ek `Number` lagbhag 9·10^15 tak exact hota hai, isliye 10 digits safe hain.

**Text wala tareeka.** Ek aur tareeka hai jo number types se poori tarah bachta hai. Number ko 10 digit characters ke ek shabd ki tarah padho, digits ek-ek karke copy karo, aur line ko tukda-tukda jodo. Ye sahi hai, aur phone number ke liye to samajhdaari bhi hai, kyunki hum phone numbers ko kabhi add ya multiply nahi karte. Par ye chapter type chunne ke baare me hai. Aur jab wahi size ek aisi value me aata hai jis par hume calculate karna hai, jaise total bill, to text kaam nahi karega. Isliye hum number ko 64-bit box me rakhte hain.

**Ek galat mod: `int` use karna.** Beginner `int m;` likhta hai. Chalo ise `9876543210 Kavya` par chalate hain aur dekhte hain asal me kya hota hai. Ye outputs programs chalane se aaye hain.

- **Java:** `in.nextInt()` shabd `9876543210` par `Integer.parseInt` bulata hai. Text `int` me fit nahi hota, isliye Java `NumberFormatException: For input string: "9876543210"` fenkta hai. Program ruk jata hai, aur kuch print nahi hota. Verdict: **Runtime Error (RE)**.
- **C++:** `int` ke saath `cin >> m` chupchaap fail ho jata hai. `m` 2147483647 ban jata hai, aur stream failed state me chala jata hai. Isi wajah se agla read, `cin >> name`, kuch nahi karta, aur `name` khali rehta hai. Program `Call  at 2147483647` print karta hai, beech me 2 spaces ke saath. Verdict: **Wrong Answer (WA)**.

Ek galat type se 2 alag verdicts milte hain. C++ program crash bhi nahi hota, isliye wajah chhoot jana aasaan hai. Naam gayab hai aur number `int` ki limit hai. **Seekh: jab Java me RE dikhe ya C++ me ajeeb 2147483647 dikhe, pehle apne types check karo.**

**Ek galat mod: padhne ke baad cast karna.** Kuch learners `m` ko `long long` me sahi padhte hain, par phir use `int` me copy kar dete hain, jaise kisi function ko dene ke liye. Chalo `9876543210` ke liye haath se karte hain. `int` sirf sabse neeche ke 32 bits rakhta hai, aur 2^32 = 4294967296. Hum iski 2 copies hata dete hain:

9876543210 − 2 × 4294967296 = 9876543210 − 8589934592 = 1286608618.

Output `Call Kavya at 1286608618` aata hai. Program chalta hai, saaf line print karta hai, aur number theek lagta hai, par wo galat hai. Ye sabse bura bug hai: na error, na crash, bas galat number. Verdict: **WA**.

**Ek galat mod: galat order.** Input pehle number deta hai, isliye kuch learners values ko usi order me print kar dete hain: `Call 9876543210 at Kavya`. Saare shabd maujood hain, par galat jagah par. Checker poori line compare karta hai, isliye ye **WA** hai. **Order tay karne ke liye output format padho, input format nahi.**

**Seedha tareeka kyun sahi hai.** Output ka ek fixed shape hai: single spaces ke saath 4 tukde. Hum bilkul yahi 4 tukde isi order me banate hain. Naam letter-by-letter copy hota hai, isliye uska case bacha rehta hai. Number ek aise type me rakha hai jo 6000000000 se 9999999999 tak har value store kar sakta hai, isliye koi digit nahi khota. Number ko text banane se uske saare digits likhe jaate hain, aur kyunki koi mobile number 0 se shuru nahi hota, koi digit chhutta nahi. Har kadam data ko jaisa tha waisa rakhta hai, aur isliye har valid input ke liye line sahi hai.

**Recap.** Pehle range dhundo. 64-bit type chuno. Tukde output ke order me print karo, input ke order me nahi. Fixed shabdon ki spelling check karo.

> **Note:** Ek achhi aadat ye hai ki type chunne se pehle har input variable ki range ko comment me likho. Isme 5 second lagte hain aur ek galat submission bachta hai.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa aasaan hai. Submit karne se pehle ye check karo:

- Kya `m` ab bhi `long long` / `long` me hai, kabhi `int` me copy nahi hua?
- Kya naam pehle aur number aakhir me print ho raha hai?
- Kya `Call` aur `at` bilkul sahi spell hue hain, `at` ke dono taraf ek space ke saath?
- Kya bilkul ek line hai, jo newline par khatam hoti hai, aur aur kuch nahi?
- C me, kya number ke liye `%lld` aur naam ke liye `%s` hai?

**C++ me input kaise padha jata hai.** Line `cin >> m >> name;` 2 reads karti hai. Pehla read kisi bhi space ko skip karta hai, phir agle space tak ke characters padhta hai aur unhe number me badalta hai. Kyunki `m` ek `long long` hai, wo saare 10 digits le sakta hai. Doosra read wahi karta hai, par characters ko string me ek shabd ki tarah store karta hai. Wo space par ya line ke ant par ruk jata hai, isliye naam kabhi space saath nahi lata. Iske pehle ki 2 lines, `ios::sync_with_stdio(false);` aur `cin.tie(nullptr);`, reading ko tez karti hain. Ek line ke liye inka farak nahi padta, par ye achhi aadat hai.

```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long m;
    string name;
    cin >> m >> name;
    string line = "Call " + name + " at " + to_string(m);
    cout << line << "\n";
    return 0;
}
```

Line `"Call " + name` me, left side quotes me text hai aur right side ek `string` hai, isliye `+` unhe jodta hai. Hum `"Call " + " at "` nahi likh sakte jisme sirf 2 quoted tukde ho, kyunki C++ 2 quoted texts ko add nahi kar sakta: compiler error ke saath ruk jata hai. Ye isliye chalta hai kyunki `name`, jo ek `string` hai, doosra tukda hai. `"Call " + name` ek `string` deta hai, aur uske baad har `+` ke left me ek `string` hota hai. Agar 2 quoted tukde pehle mil jaayein, to build fail ho jata hai. `to_string(m)` call `long long` ko text bana deta hai.

**Java me input kaise padha jata hai.** Starter hume ek chhoti helper class, `In`, deta hai. Uske andar, `BufferedReader` ek hi call me input se poori line padhta hai. `StringTokenizer` phir line ko spaces par kaat kar shabd bana deta hai. Method `next()` agla shabd deta hai. Method `nextLong()` agla shabd leta hai aur us par `Long.parseLong` bulata hai, jo text ko `long` me badalta hai. Naam `next()` se `String` ki tarah padha jata hai.

```java
In in = new In();
long m = in.nextLong();
String name = in.next();
System.out.println("Call " + name + " at " + m);
```

Order matter karta hai: number pehla shabd hai, isliye use pehle padhte hain. Agar hum `next()` pehle bulayein, to `name` ko `9876543210` mil jata hai, aur phir `nextLong()` `Kavya` ko number ki tarah padhne ki koshish karta hai: Java `NumberFormatException` fenkta hai aur verdict RE hota hai. Aur agar hum number ke liye `nextInt()` use karein, to Java exception ke saath ruk jata hai, jaisa humne upar dekha. `"Call " + name + " at " + m` me, `+` text ko `long` ke saath jodta hai, isliye hume kisi conversion call ki zaroorat nahi.

Hum `Scanner` ki jagah `BufferedReader` use karte hain kyunki ye bade inputs par bahut tez hai.

[[code-tabs]]

> **Note:** Jab koi value sirf dikhayi jaati hai aur maths me kabhi use nahi hoti, jaise phone number ya roll number, to use text ki tarah store karna real programs me bhi ek achha choice hai. Is chapter me hum use number ki tarah rakhte hain taaki type chunna practice kar sakein.

## Jaancho aur seekho

Chalo code ko sample `9876543210 Kavya` par dry-run karte hain.

[[visual:call-line-dry-run]]

| Step | m | name | line |
|---|---|---|---|
| read | 9876543210 | `Kavya` | – |
| line | 9876543210 | `Kavya` | `Call Kavya at 9876543210` |
| print | 9876543210 | `Kavya` | `Call Kavya at 9876543210` |

Ab cast ko doosre input `7000000123 Zoya` par trace karo, ek aise program me jo `long long` padhta hai aur phir use `int` me badalta hai. 32-bit `int` number ko 4294967296 ke modulo me rakhta hai. Pehle, 7000000123 - 4294967296 = 2705032827, jo abhi bhi 2147483647 se upar hai, isliye ek aur 4294967296 nikalta hai: 2705032827 - 4294967296 = -1589934469. Output `Call Zoya at -1589934469` hai. Humne ise g++ 13 se check kiya. To upar ka "2 copies hata do" rule har jagah sahi nahi hai, aur cast number ko negative bhi bana sakta hai.

**Time complexity (samay) kya hai?** Samay complexity O(L) hai, jahan L naam ki lambai hai (zyada se zyada 20). Number me hamesha 10 digits hote hain, isliye line me zyada se zyada lagbhag 40 characters hote hain, aur use banane me har character ka ek kadam lagta hai. Input par koi loop nahi hai aur koi sorting nahi.

**Space complexity kya hai?** Jodi hui line ke liye O(L), aur `m` ke liye ek 8-byte box. Kyunki L zyada se zyada 20 hai, ye bahut kam jagah hai.

**Dilchasp observations.**

- Size ka ek rule of thumb: `int` lagbhag 2 x 10^9 tak rakhta hai, isliye 9 digits hamesha aate hain, 10 digits sirf 2147483647 tak aate hain, aur 11 ya zyada kabhi nahi aate. `long long` lagbhag 9.2 x 10^18 tak rakhta hai, isliye 18 digits hamesha aate hain.
- C++ me, ek failed read ke baad ke saare reads ruk jaate hain. Isi liye naam bhi gayab ho jata hai.
- C++ me 2147483647 random nahi hai. C++11 se, jab number bahut bada hota hai, `>>` sabse badi `int` value store karta hai aur stream ko failed mark kar deta hai.
- Fixed shabd line ko padhne me aasaan banate hain, par har ek aisi jagah hai jahan typo chhup sakta hai.

**Aam galtiyan, aur har ek ka verdict.**

- Java me phone number ke liye `int` use karna. Read exception fenkta hai. Verdict: **RE**.
- C++ me phone number ke liye `int` use karna. Read fail ho jata hai aur line galat hoti hai. Verdict: **WA**.
- C me `%lld` ki jagah `%d` use karna. Number `int` ki tarah padha ya print hota hai, aur digits galat nikalte hain. `9876543210` ke liye, ek aam 64-bit machine par, humne `Call Kavya at 1286608618` dekha. C language is result ka vaada nahi karti, isliye koi bhi nateeja ho sakta hai. Verdict: aksar **WA**.
- C++ me `long` use karna aur use 64 bits maan lena. Hamara judge Linux par chalta hai, jahan `long` 64 bits ka hota hai, isliye ye yahan pass ho jata hai. Windows par `long` sirf 32 bits ka hai, isliye wahi code Windows laptop par `Call  at 2147483647` print karta hai. Verdict: yahan **AC** aur 32-bit `long` wale system par **WA**, isi liye ye bug achhi tarah chhupta hai. `long long` likho.
- Naam se pehle number print karna. Verdict: **WA**.
- `call` ko chhote c ke saath likhna, ya `At`. Verdict: **WA**, kyunki checker exact text compare karta hai.
- C++ me `"Call " + " at "` likhna jisme sirf quoted tukde hon, ya semicolon bhool jana. Program build nahi hota. Verdict: **CE** (Compilation Error).

**Related problems.** Agar `long long` ka idea abhi naya lag raha hai, to `big-two-readings` par wapas jao. Phir `sum-in-64-bit` try karo, jahan tum 2 bade values add karte ho aur total ko khud 64 bits chahiye.

**Interview follow-up.** Kya phone number ko number ki tarah store karna chahiye ya text ki tarah? Aam taur par text behtar hai: tum uske saath maths kabhi nahi karte, wo `+91` ya 0 se shuru ho sakta hai, aur uski lambai fixed hoti hai. Number type un values ke liye sahi hai jinke saath tum calculate karte ho. Neeche ke variant me, humne number ko `/` aur `%` se 2 groups me toda, isliye wahan hume number chahiye tha. Ek achha jawab dikhata hai ki tum dono taraf jaante ho.

**Ek solved variant.** Maan lo desk chahti hai ki number 5 digits ke 2 groups me ho, jaise `98765 43210`, taaki warden use bol kar padh sake. Ab hume `m` par calculate karna padta hai, isliye 64-bit box aur bhi zaroori ho jata hai.

Aage ke 5 digits `m / 100000` hain. Peeche ke 5 digits `m % 100000` hain. `9876543210` ke liye: aage 98765 hai aur peeche 43210. Line hai `Call Kavya at 98765 43210`.

Peeche wale hisse me ek jaal hai. `m = 7000000123` lo. Aage 70000 hai. Peeche 7000000123 % 100000 = 123 hai. Agar hum 123 print karein, to line `Call Zoya at 70000 123` ban jati hai, jo galat hai: peeche wale group me 5 digits hone chahiye. Hume peeche wale hisse ko left me zeros se pad karna hoga: `00123`. Sahi line hai `Call Zoya at 70000 00123`.

C++ me hum `%05lld` se pad karte hain. Java me hum `String.format("%05d", back)` se pad karte hain. Ye C++ version hai:

```cpp
#include <cstdio>
#include <iostream>
#include <string>
using namespace std;

int main() {
    long long m;
    string name;
    cin >> m >> name;
    long long front = m / 100000;
    long long back = m % 100000;
    printf("Call %s at %lld %05lld\n", name.c_str(), front, back);
    return 0;
}
```

Aur ye Java version:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        long m = Long.parseLong(st.nextToken());
        String name = st.nextToken();
        long front = m / 100000;
        long back = m % 100000;
        System.out.println("Call " + name + " at " + front + " " + String.format("%05d", back));
    }
}
```

Humne dono ko `9876543210 Kavya`, `7000000123 Zoya` aur `6000000000 A` par chalaya. Wo `Call Kavya at 98765 43210`, `Call Zoya at 70000 00123` aur `Call A at 60000 00000` print karte hain. Aakhri wala dekho: peeche wala group poora zeros hai, phir bhi 5 digits dikhata hai.

**Type chunne se pehle sabse chhoti aur sabse badi value dhundo: yahan sabse chhoti bhi int limit ke paar hai, isliye long long ya long use karo.**
