## Samasya

**Lucknow ke ek school ke class register me har student apne marks ke saath likha hai, usi order me jisme unhone test diya. Topper ka naam print karo: sabse zyada marks wala student. Agar kai students ke top marks barabar hain, to jo register me pehle likha hai wahi topper hai.**

```
Input:
5
ravi 72
asha 91
meera 64
kabir 91
neha 88

Output:
asha
```

Top marks 91 hain. asha aur kabir dono ke paas ye mark hai, aur asha pehle aati hai, isliye asha topper hai.

## Samasya samjho

Kuch bhi likhne se pehle dheere padho aur sawaal poochho.

> **Note:** Interview me hamesha poochho "tie par kya hoga?" Jo problem ek winner chunti hai, usme lagbhag hamesha tie ka rule hota hai, aur zyadatar bugs usi rule me rehte hain.

Statement ko tod kar dekho:

- **Har line ek student hai:** ek naam aur ek mark. Ye 2 values saath rehti hain, isliye ek chhote type ke liye bilkul sahi hain.
- **Sabse zyada marks jeet-te hain.** Hume sabse bada mark chahiye.
- **Tie par pehli line jeet-ti hai.** Matlab baad wale student ko jagah lene ke liye *strictly* zyada marks chahiye.

Hal ka dhaancha:

```
students in order -> name of the first student with the top mark
```

### Input ke sawaal

- Kitne students? **1 se 10^5.** To kam se kam 1 hamesha hai.
- Naam kaisa dikhta hai? **1 se 10 chhote angrezi letters.** Do students ka naam ek jaisa bhi ho sakta hai.
- Marks kitne ho sakte hain? **0 se 100.** To 0 ek asli mark hai, aur sabke 0 bhi ho sakte hain.

### Output ke sawaal

- Kya print karna hai? **Ek naam**, ek line me.
- Kya jawab hamesha hai? **Haan**, kyunki n ≥ 1.

## Hal tak pahuncho

Chalo kuch registers haath se karte hain.

**Example 1:** ravi 72, asha 91, meera 64, kabir 91, neha 88 → asha.

**Kyun ye example?** Isme top par tie hai, aur tie wale students paas-paas nahi hain. Jo program kabir ko asha ki jagah lene de, wo galat naam print karta hai.

**Example 2:** tara 55, mohan 100, isha 100, om 100 → mohan.

**Kyun ye example?** Teen students ke sabse uchche mumkin marks barabar hain. Topper unme se pehla hai, aakhri nahi, aur alphabet me sabse chhota bhi nahi (wo isha hoti).

**Example 3:** zara 0, anu 0, veer 0 → zara.

**Kyun ye example?** Sabke 0 hain. Ye us program ko pakadta hai jo ek banawati topper se shuru karta hai jiske 0 marks aur khaali naam hai: us banawati topper ko koi nahi harata, to wo kuch bhi print nahi karta.

**Example 4:** ek akela student, sonu 0 → sonu.

**Kyun ye example?** Sabse chhota input. Pehla student hi aakhri hai, to baaki students wala loop chalta hi nahi.

Observations:

- Hume ek samay par sirf ek student yaad rakhna hai: ab tak ka best.
- Naya student best ki jagah tabhi leta hai jab uske marks **zyada** hon, barabar hone par kabhi nahi.
- Ab tak ka best **pehle asli student** se shuru hona chahiye, kisi banawati se nahi.

### Brute force

Har student ke liye baaki har student ko jaancho. Student i topper hai agar kisi ke marks zyada nahi aur i se pehle kisi ke marks barabar nahi. Jo pehla student is jaanch me paas ho, wahi jawab.

```
for i from 0 to n - 1:
    ok = true
    for j from 0 to n - 1:
        if marks[j] > marks[i]: ok = false
        if marks[j] == marks[i] and j < i: ok = false
    if ok: print name[i] and stop
```

Ye saaf taur par sahi hai, par isme n · n kadam lag sakte hain. n = 10^5 ke liye ye 10^10 kadam hain, 1 second ke liye bahut dheema.

### Optimal

Register par ek baar chalo aur ab tak ka best student rakho.

Hum har line ko apna type dete hain, `Student`, jisme 2 fields (`name`, `marks`) aur ek method `beats(other)` hai, jo tab true hai jab is student ke marks strictly zyada hon. Loop ban jaata hai: ek `Student s` padho; agar `s.beats(best)`, to `best = s`. Tie ka rule theek ek jagah rehta hai, `beats` ke andar.

```
best = first student
for each next student s:
    if s.beats(best):      // s.marks > best.marks
        best = s
print best.name
```

Har student ko ek baar dekha jaata hai, to ye O(n) hai.

Ab lalchane wala galat raasta. Comparison me `>=` likhna bekasoor lagta hai, jaise "kam se kam utna achha". **Lekin ye galat jawab deta hai!** `>=` ke saath kabir (91) asha (91) ki jagah le leta hai, aur program kabir print karta hai. Tie par `>=` **aakhri** student rakhta hai, aur problem ko **pehla** chahiye.

> **Note:** "Strictly zyada" `>` hai. "Kam se kam" `>=` hai. Jab rule kahe "tie me pehla jeet-ta hai", to best ko badalne wala comparison strict hona chahiye.

Shuru ki value me ek doosra jaal hai. Kuch log `best = Student("", 0)` likhte hain aur saare n students par loop chalate hain. Agar kam se kam ek student ke 0 se zyada marks hain, to ye chal jaata hai. Par jab sabke 0 hon, to koi bhi banawati student se strictly behtar nahi, aur program khaali line print karta hai. Pehle asli student se shuru karne se ye problem khatam.

**`best = s` asal me kya karta hai?** Yahan C++ aur Java alag hain, aur ye chapter theek isi ke baare me hai.

- C++ me `Student` ek value type hai. `best = s;` poora struct copy karta hai: string aur int dono. Uske baad `best` aur `s` 2 alag students hain. Baad me `s` badle to `best` nahi badalta.
- Java me `best = s;` sirf **reference** copy karta hai. Ab dono naam ek hi object ki taraf ishaara karte hain. Hamara reference har line ke liye naya `record Student` banata hai, aur record kabhi badal nahi sakta, isliye use share karna safe hai.

> **Note:** Java ka ek purana bug: loop se pehle ek mutable `Student cur` banao, har line par uske fields bharo, aur `best = cur` likho. Ab `best` aur `cur` ek hi object hain, to har nayi line "best" ko bhi overwrite kar deti hai. Program aakhir me aakhri student print karta hai. Har line ke liye naya object banao, ya fields copy karo.

## Code likho

Pehle sanity checks:

- Kya `best` pehle asli student se shuru hota hai?
- Kya comparison strict (`>`) hai?
- Java me kya har line ke liye naya `Student` banta hai?
- Kya input tez padha jaata hai? 10^5 lines tak ho sakti hain. C++ sync band karta hai; Java `StreamTokenizer` use karta hai, jo word `sval` me aur number `nval` me deta hai.

[[code-tabs]]

C++ ek `struct` aur `const` method use karta hai. Java `record` use karta hai, jo constructor aur getter `name()` khud likh deta hai. Python `__init__` wali chhoti class use karta hai. C ek seedha `struct` use karta hai; C me `best = s` naam ka array bhi copy karta hai.

## Jaancho aur seekho

Chalo code ko 5 students par chalate hain: ravi 70, asha 85, kiran 85, mohan 40, zoya 90. Dekho kiran asha ki jagah nahi le paata, aur zoya le leti hai.

[[visual:topper-dry-run]]

**Time complexity (samay):** O(n): har student ek baar padha aur compare hota hai. Brute force O(n²) tha.

**Space complexity:** padhne ke alawa O(1): hum sirf ab tak ka best student rakhte hain.

Dilchasp observations:

- **Tie ke rule ne comparison ka chinh tay kiya.** Ek character, `>` ya `>=`, tay karta hai ki pehla jeete ya aakhri.
- **Asli data se shuru karo.** Banawati shuruaati value tabhi safe hai jab pakka pata ho ki har asli value use harayegi.
- **Copy ka matlab alag-alag hai.** C++ struct copy ek nayi value hai. Java assignment ek hi object share karta hai.

Aam galtiyan:

- `>=` use karna, jo aakhri tie wala student rakhta hai.
- `("", 0)` se shuru karna, jo sabke 0 hone par fail hota hai.
- Java me ek hi mutable object dobara use karna aur uska reference rakhna.

Is chapter ke related sawaal: `rectangle-area-perimeter` (ek type jiske methods maths karte hain) aur `clock-time-sort` (ek type jo khud ko doosre se compare karna jaanta hai).

Interview follow-ups:

- **Agar tie par aakhri student jeete?** `>` ko `>=` kar do. Ab wahi sahi choice hai.
- **Agar top 3 print karne hon?** Students ko marks ke hisaab se sort karo, bade pehle, **stable** sort se taaki tie par pehle wala student pehle rahe. Ye O(n log n) hai.

**Revision card:** `best` ko pehla asli student rakho; tabhi badlo jab `s.marks > best.marks`; C++ copy ek value hai, Java assignment ek shared reference.

**Ek strict comparison aur ek imaandaar shuruaati value, bas yahi poori problem hai.**
