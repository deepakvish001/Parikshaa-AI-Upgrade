## Samasya

**2 students `a` aur `b` bolte hain, har ek 10^9 tak. Bilkul sahi product `a × b` chhapo. Ye 10^18 tak ja sakta hai: `int` ke liye bahut bada, 64-bit box ke liye bilkul theek, aur saade JavaScript `Number` ke liye bahut bada.**

```text
Input:  123456789 987654321
Output: 121932631112635269
```

Ye chapter ka sabse bada jawab hai. Ye jaanchta hai ki aap har type ki limit jaante ho ya nahi, sirf "bada wala use karo" nahi.

## Samasya samjho

Bounds se shuru karo.

**Input.** Ek line me 2 poore numbers, `a` aur `b`. Starter ne inhe pehle hi `long long` (C, C++), `long` (Java) ya `BigInt` (JavaScript) me padh liya hai.

- Har number kitna bada ho sakta hai? 10^9 = 1000000000 tak. Ye `int` me fit hota hai, jiski sabse badi value 2147483647 hai.
- Product kitna bada ho sakta hai? 10^9 × 10^9 = 10^18 tak, yaani 1 ke baad 18 zero.
- Kya number 1 ho sakta hai? **Haan.** Tab product bas doosra number hai.

**Output.** Har digit ke saath ek number. Na rounding, na `e+17`.

**Process.** Ek multiplication. Sawaal ye hai ki kaunsa box 19 digits rakh sakta hai.

Ye rahi wo 3 limits jo aapko chahiye, saath-saath:

| Type | Sabse bada exact poora number | Kya 10^18 safe hai? |
|---|---|---|
| `int` | 2147483647, lagbhag 2.1·10^9 | Nahi |
| JavaScript `Number` | 2^53 − 1, lagbhag 9·10^15 | Nahi |
| `long long` / `long` | lagbhag 9.2·10^18 | Haan, jagah bachi hai |

> **Note:** Products ke liye digits ka jaldi niyam: 10-digit number aur 10-digit number ke product me zyada se zyada 20 digits hote hain. Yahan sabse bade input, 1000000000, me 10 digits hain, aur sabse bade product, 10^18, me 19. 64 bits har 18-digit number aur zyadatar 19-digit numbers rakhta hai.

Har galat type me kya bigadta hai? `int` me product wrap hota hai. JavaScript `Number` ya C++ `double` me product wrap nahi hota: wo **round** hota hai. 2^53 se upar `Number` har poora number store nahi kar sakta, sirf kuch, isliye aakhri digits chupchaap badal jaate hain.

## Hal tak pahuncho

Chalo kuch jodiyan haath se try karte hain aur poochte hain: "kaunse types ye product rakhte hain?"

**Udaharan 1:** `12345 6789` → `83810205`

Kyun ye example? Ye pehla sample hai. Product me 8 digits hain aur ye `int` me fit hota hai. Har type ise sahi karta hai, isliye ye sirf jaanchta hai ki aap multiply karke chhaapte ho.

**Udaharan 2:** `123456789 987654321` → `121932631112635269`

Kyun ye example? Ye doosra sample hai. 18 digits: `int` se aage, 2^53 − 1 se aage, 64 bits ke andar. Saada JavaScript `Number` 121932631112635260 chhaapta hai. Aakhri digit 9 se 0 ho gaya. Ye rounding hai, aur judge ise Wrong Answer kehta hai.

**Udaharan 3:** `999999999 999999999` → `999999998000000001`

Kyun ye example? Asli product odd aur bahut bada hai. `Number` 2^53 se upar koi bhi odd number nahi rakh sakta, isliye ye `000` par khatam hone wali value chhaapta hai. Odd products tests ke liye rounding pakadne ka sabse aasaan tareeka hain.

**Udaharan 4:** `1000000000 1000000000` → `1000000000000000000`

Kyun ye example? Sabse bada possible product. Ye 64-bit limit se lagbhag 9 guna chhota hai, isliye `long long` / `long` har input ke liye safe hai. Sabse upar wala case jaanchne se pata chalta hai ki aapka type kaafi hai.

Dry run me hum Udaharan 1 follow karte hain. Type ke liye Udaharan 2 yaad rakho.

**Observations.**

- 2 numbers jo `int` me fit hote hain, aisa product bana sakte hain jo na `int` me fit ho, na `Number` me.
- `long long` / `long` yahan har product ke liye exact hai.
- Python me har poora number exact hai, isliye `a * b` bas chal jaata hai.
- JavaScript me `BigInt` values kisi bhi size par exact hain. Aap unhe `BigInt("123")` ya `123n` likhte ho, aur ek operation me unhe `Number` ke saath mila nahi sakte.

### Brute force

Long multiplication waise karo jaise school me seekha, digit strings par. `a` ke har digit ko `b` ke har digit se multiply karo, har chhote result ko sahi column me jodo, aur phir right se left carry karo.

```text
cells ← a row of zeros, one per digit place
FOR each digit i of a, from the right:
    FOR each digit j of b, from the right:
        add digit_i × digit_j into place (i + j)
carry from the lowest place to the highest
PRINT the places from highest to lowest, without leading zeros
```

Ye kabhi overflow nahi hota, kyunki har cell chhote numbers rakhta hai. Big-number library asal me yahi tareeka use karti hai. Par isme loops chahiye, aur 10-digit inputs ke liye ye lagbhag 100 digit multiplies karta hai. 64-bit multiply wahi kaam ek kadam me karta hai.

### Optimal

```text
READ a, b               (already in long long / long / BigInt)
product ← a × b         (product is the same type)
PRINT product
```

**Ek galat mod.** "Har number `int` me fit hota hai, to main `int` me padhta hoon." C++ me: `int a, b;` aur `long long product = a * b;`. Multiply 2 `int` values par chalta hai, isliye `int` me hota hai aur bade box ke dekhne se pehle overflow ho jaata hai. Udaharan 2 bekaar number ban kar nikalta hai.

**Ek aur galat mod.** JavaScript me: `Number(data[0]) * Number(data[1])`. Chhote inputs ke liye ye sahi hai, aur yahi ise khatarnaak banata hai. Udaharan 2 ke liye ye 121932631112635260 chhaapta hai. Fix hai dono values ke liye `BigInt`, jaisa starter karta hai, aur chhaapne ke liye `product.toString()`.

> **Note:** JavaScript me `BigInt` aur `Number` mix nahi ho sakte. Jab `a` `BigInt` ho to `a * 2` fail hota hai; `a * 2n` likho. Calculation ki har value `BigInt` rakho.

**Teesra galat mod.** "Bade numbers? `double` use karo." C++ me `double product = (double) a * b;` aur `cout << product;` `1.21933e+17` chhaapta hai. Zyada digits dikhao tab bhi, `double` sirf lagbhag 15 se 16 sahi digits rakhta hai, isliye 18-digit jawab round ho jaata hai. Bade poore numbers ke liye kabhi floating point use mat karo.

## Code likho

Kaam 2 lines ka hai. Submit se pehle ye check karo:

- C, C++: kya `a`, `b` aur `product` sab `long long` hain? C me kya `%lld` hai?
- Java: kya sab `long` hain?
- JavaScript: kya dono values `BigInt` hain, aur kya main `toString()` se chhaapta hoon?
- Kya maine `double` aur `float` se poori tarah bacha?
- Kya maine `999999999 999999999` test kiya, jahan rounding dikhti hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `12345 6789` par dry-run karte hain.

[[visual:giant-multiply-dry-run]]

| Step | a | b | product | printed |
|---|---|---|---|---|
| read | 12345 | 6789 | – | – |
| multiply | 12345 | 6789 | 83810205 | – |
| print | 12345 | 6789 | 83810205 | `83810205` |

Ab kaagaz par `123456789 987654321` trace karo. 64 bits me multiply wali row 121932631112635269 dikhati hai. `Number` ke saath ye 121932631112635260 dikhati, aur `int` ke saath kuch bilkul alag. Apne jawab ka aakhri digit inputs ke aakhri digits se milao: 9 × 1 ka ant 9 hai, isliye product ka ant bhi 9 hona chahiye.

**Time complexity (samay) kya hai?** O(1). Ek multiply aur ek print.

**Space complexity kya hai?** O(1): 3 boxes, har ek 8 bytes.

**Dilchasp observations.**

- Aakhri digit wala check muft hai: `a × b` ka aakhri digit, (`a` ka aakhri digit) × (`b` ka aakhri digit) ka aakhri digit hota hai. Ye rounding ko turant pakadta hai.
- 10^18, 10 ki sabse badi power hai jo 64 bits me fit hoti hai. 10^19 nahi hoti.
- `65536 65536` 2^32 deta hai. `int` multiply use 0 par wrap kar deta hai, jo dikhata hai ki wrap hui value sach se kitni door ho sakti hai.

**Aam galtiyan.**

- `int` inputs ke saath `long long product = a * b;`.
- JavaScript me saada `Number`.
- Product ke liye `double`.
- C me `%lld` ki jagah `%d`.
- Ye sochna ki "64-bit har cheez ke liye kaafi hai": 10^19 aur usse upar ke liye nahi hai.

> **Note:** 3 limits yaad kar lo: `int` ke liye lagbhag 2·10^9, JavaScript `Number` ke liye lagbhag 9·10^15, 64-bit ke liye lagbhag 9·10^18. Code se pehle har sabse bade jawab ko inse compare karo.

**Related problems.** `field-area-64bit` 10^6 tak ki 2 sides multiply karta hai, jahan product sirf 10^12 tak pahunchta hai. `cube-of-number` ek number ko khud se 3 baar multiply karta hai, jahan product aur bhi tez badhta hai.

**Interview follow-up.** Agar `a` aur `b` har ek 10^10 tak ho sakte? Product 10^20 tak pahunch sakta hai, 64-bit limit ke paar. Tab aapko big-number type chahiye hota: Java me `BigInteger`, JavaScript me `BigInt`, Python ke built-in numbers, ya C++ me strings par long multiplication, jo bilkul upar wala brute force hai.

**Jaano har box kahan khatam hota hai: `int` 2·10^9 ke paas, JavaScript `Number` 9·10^15 ke paas, 64 bits 9·10^18 ke paas, aur wo pehla chuno jo aapka sabse bada jawab rakh sake.**
