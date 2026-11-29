## Samasya

**Nalanda Hostel ki reception desk ek line dikhati hai jab warden ko kisi parent ko call karna ho. Mobile number `m` aur parent ka naam pehle se padhe hue hain. `Call <name> at <m>` chhapo. Pech ye hai: har 10 digit ka mobile number `int` ke liye bahut bada hai.**

```text
Input:   9876543210 Kavya
Output:  Call Kavya at 9876543210
```

Output ek saadi line hai. Seekh us box me hai jo `m` ko rakhta hai.

## Samasya samjho

Phone number ek normal whole number jaisa dikhta hai, isliye beginner bina soche `int` utha leta hai. Ye sawaal aise bana hai ki ye aadat har ek test par fail ho. Chhota sawaal, ek tez seekh.

> **Note:** "Ye number hai" type chunne ke liye kaafi nahi. Poochho ki ye kitna bada ho sakta hai, phir wo sabse chhota type chuno jo pakka kaafi bada ho.

**Input.** Ek line me 2 values: pehle number `m`, phir naam. Starter ne inhe padh liya hai, `m` ko `long long` / `long` me aur naam ko string me.

- `m` kitna chhota ho sakta hai? **6000000000.** Indian mobile numbers 6, 7, 8 ya 9 se shuru hote hain.
- Kitna bada? **9999999999**, das 9.
- Naam kitna lamba ho sakta hai? **1 se 20 letters**, bina space.
- Naam ka case rakhna hai? **Haan**, jaisa type hua waisa chhapo.

Order par dhyaan do: input pehle number deta hai, par output ko pehle naam chahiye.

**Output.** 4 tukdon ki ek line, beech me single spaces:

1. Fixed shabd `Call`.
2. Naam.
3. Fixed shabd `at`.
4. Number, saare 10 digits.

**Process.** `m` ko kaafi bade box me rakho, phir tukde output ke order me jodo.

```text
READ m, name              (already done by the starter, m in a 64-bit box)
PRINT "Call " + name + " at " + m
```

## Hal tak pahuncho

Pehle type. Sabse bada `int` 2147483647 hai, jisme bhi 10 digits hain. Par wo 2 se shuru hota hai, aur har mobile number 6 ya usse upar se. To sabse chhota mobile number, 6000000000, bhi `int` limit ka lagbhag 3 guna hai. Jawab hai C++ aur C me `long long`, aur Java me `long`. Ye lagbhag 9·10^18 tak jaate hain, zaroorat se bahut zyada.

**Udaharan 1:** `9876543210 Kavya` → `Call Kavya at 9876543210`

Kyun ye example? Ye sample hai. Ye order ka badlaav dikhata hai: number input me pehle aata hai aur output me aakhir me.

**Udaharan 2:** `6000000000 A` → `Call A at 6000000000`

Kyun ye example? Isme sabse chhota number aur sabse chhota naam hai. Ye sabse chhota number bhi `int` me nahi samaata. To koi "lucky" test nahi jahan `int` wala program pass ho.

**Udaharan 3:** `9000000000 Vishwanathanarayanan` → `Call Vishwanathanarayanan at 9000000000`

Kyun ye example? Naam me 20 letters hain, sabse lamba allowed. C me char array ko 20 letters aur end marker rakhna hai; 32 safe hai.

**Udaharan 4:** `6666666666 Call` → `Call Call at 6666666666`

Kyun ye example? Naam hi shabd `Call` hai. Ajeeb lagta hai, par niyam nahi badalta: fixed shabd, naam, fixed shabd, number.

**Observations.**

- Har input `int` ko tod deta hai. Ye `big-two-readings` se alag hai, jahan chhoti readings bug ko chhupa sakti thi.
- 2 values ek order me aati hain aur doosre order me jaati hain. Unhe input ke order me chhapna asli khatra hai.
- Number bilkul waisa chhapta hai, saare 10 digits, beech me na space na dash.

### Brute force

Seedha tareeka number types se poori tarah bachta hai. Number ko 10 digit characters ka ek shabd maan kar padho, digits ek-ek karke text box me copy karo, aur line tukde-tukde jodo.

```text
digits ← ""
FOR each character c in the first word: add c to digits
out ← "Call" + " " + name + " at " + digits
PRINT out
```

Ye sahi hai, aur phone number ke liye ye samajhdaari ka idea bhi hai: phone numbers ko koi jodta ya guna nahi karta. Par ye wo nahi sikhata jiske baare me ye chapter hai. Jab yahi size kisi aisi value me aaye jiske saath calculate karna ho, jaise total bill, to text kaam nahi karega. Tumhe pata hona chahiye ki kaunsa number box kaafi bada hai.

### Optimal

`m` ko `long long` / `long` me rakho, jaisa starter karta hai, aur line ek baar me chhapo.

```text
line ← "Call " + name + " at " + m
PRINT line
```

Python me `str(m)` jodne se pehle number ko text banata hai. C++ me `to_string(m)` ye karta hai, ya har tukda `cout` me bhejo. Java me string ke baad `+` `long` ko text ki tarah jodta hai. C me ek `printf`, naam ke liye `%s` aur number ke liye `%lld`. JavaScript me `Number` lagbhag 9·10^15 tak exact hai, to 10 digits safe hain.

**Ek galat raasta.** Beginner `int m;` likhta hai. Dekho har language `9876543210` ke saath kya karti hai:

- **Java:** `nextInt` exception throw karta hai, kyunki text `int` me nahi samaata. Program ruk jaata hai. Verdict: **Runtime Error**.
- **C++:** `cin >> m` chupchaap fail hota hai. `m` 2147483647 ban jaata hai, aur read fail hone ki wajah se naam bhi nahi padha jaata. Program `Call  at 2147483647` chhapta hai. Verdict: **Wrong Answer**.

**Seekh: ek galat type, 2 alag verdict. Java me RE ya C++ me ajeeb 2147483647 dikhe, to pehle apne types check karo.**

**Ek aur galat raasta.** Input pehle number deta hai, isliye kuch learners values usi order me chhaap dete hain: `Call 9876543210 at Kavya`. Saare shabd hain, par galat jagah par. **Order tay karne ke liye output format padho, input format nahi.**

> **Note:** C me number ko `scanf` aur `printf` dono me `%lld` chahiye. `%d` se value `int` ki tarah padhi ya chhapi jaati hai, aur 10 digits galat aate hain.

## Code likho

Submit se pehle ye check karo:

- Kya `m` abhi bhi `long long` / `long` me hai, kabhi `int` me copy nahi hua?
- Kya naam pehle aur number aakhir me chhapa?
- Kya `Call` aur `at` bilkul sahi likhe hain, `at` ke dono taraf ek space ke saath?
- C me, kya number ke liye `%lld` aur naam ke liye `%s` hai?

[[code-tabs]]

> **Note:** Jab value sirf dikhani ho aur maths me kabhi use na ho, jaise phone number ya roll number, to asli programs me use text ki tarah rakhna bhi theek hai. Is chapter me hum type chunna practise karne ke liye use number rakhte hain.

## Jaancho aur seekho

Chalo sample `9876543210 Kavya` par code ka dry run karte hain.

[[visual:call-line-dry-run]]

| Kadam | m | name | line |
|---|---|---|---|
| read | 9876543210 | `Kavya` | – |
| line | 9876543210 | `Kavya` | `Call Kavya at 9876543210` |
| print | 9876543210 | `Kavya` | `Call Kavya at 9876543210` |

Ab isi input par C++ ka `int` version trace karo. Read ke baad `m` 2147483647 hai aur `name` khaali hai. Line ban jaati hai `Call  at 2147483647`. 2 problems dekhne ke liye ek row kaafi hai: galat number aur gayab naam.

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 20). Number me hamesha 10 digits hote hain, to line me lagbhag 40 characters tak hote hain, aur use banane me har character ka ek kadam lagta hai.

**Space complexity kya hai?** Judi hui line ke liye O(L), plus `m` ke liye 8 bytes ka ek box.

**Dilchasp observations.**

- 2147483647 me 10 digits hain, aur mobile number me bhi. Digits ginna kaafi nahi; pehla digit bhi milao.
- C++ me ek fail read uske baad ke saare reads rok deta hai. Isi wajah se naam bhi gayab ho jaata hai.
- Fixed shabd line ko padhne me aasaan banate hain, par har ek aisi jagah hai jahan typo chhup sakta hai.

**Aam galtiyan.**

- Phone number ke liye `int` use karna.
- Naam se pehle number chhapna.
- Chhote c ke saath `call` likhna, ya `At`.
- C me `%lld` ki jagah `%d` use karna.

**Related sawaal.** Agar `long long` wala idea abhi naya hai to `big-two-readings` par wapas jao, phir `sum-in-64-bit` try karo, jahan tum 2 badi values jodte ho aur total ko khud 64 bits chahiye.

**Interview follow-up.** Phone number ko number ki tarah rakhna chahiye ya text ki tarah? Aam taur par text behtar hai: uske saath koi maths nahi hoti, wo `+91` ya 0 se shuru ho sakta hai, aur uski lambai fixed hai. Number type un values ke liye sahi hai jinke saath calculate karte ho.

**Type chunne se pehle sabse chhoti aur sabse badi value dhoondho: yahan sabse chhoti bhi int limit ke paar hai, isliye long long ya long use karo.**
