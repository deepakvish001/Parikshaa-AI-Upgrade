## Samasya

**Taramandal club ko 2 taaron ki dooriyaan, `p` aur `q`, har ek 10^18 kilometres tak, galat order me milti hain. Unhe `temp` se swap karo, line 1 par chhapo, aur line 2 par unka sum chhapo.**

```text
Input:  250 1000
Output: 1000 250
        1250
```

Ye stretch problem lesson ke 2 ideas jodta hai: 3-step swap, aur kaafi bada type chunna. Har idea simple hai. Challenge hai dono ko har language me sahi karna.

## Samasya samjho

**Input.** Ek line me 2 poore numbers. Starter ne inhe pehle hi `p` aur `q` me padh liya hai: C aur C++ me `long long`, Java me `long`, aur JavaScript me `BigInt`.

- Ek value kitni badi ho sakti hai? 10^18 tak, yaani 1 ke baad 18 zero. Ye `int` ki limit 2147483647 se bahut upar hai.
- Sum kitna bada ho sakta hai? 2·10^18 tak. `long long` / `long` lagbhag 9·10^18 tak rakhta hai, isliye sum bhi fit hota hai.
- Kya 2 values barabar ho sakti hain? **Haan.** Tab swap kuch aisa nahi badalta jo dikhe.

**Output.** 2 lines:

1. Swap ke baad: `p q`. Input ke hisaab se ye doosra number, ek space, phir pehla number hai.
2. Sum `p + q`.

**Process.** Swap karo, chhapo, jodo, chhapo.

> **Note:** Yaad rakhne ki 3 alag limits hain. `int`: lagbhag 2·10^9. JavaScript `Number`: sirf 2^53 − 1, lagbhag 9·10^15, tak exact. `long long` / `long`: lagbhag 9·10^18. Humari values doosri aur teesri ke beech hain.

JavaScript khaas kyun hai? `Number` lagbhag 15 se 16 sahi digits rakhta hai. 18 digits wali value chupchaap apne aakhri digits kho deti hai: `987654321987654321` ban jaata hai `987654321987654300`. `BigInt` har digit exact rakhta hai. Python me poora number jitna chahiye utna bada ho sakta hai, isliye wahan simple `int` theek hai.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `250 1000` → `1000 250`, phir `1250`

Kyun ye example? Ye pehla sample hai. Chhoti values, isliye swap aur sum mann me jaanch sakte ho.

**Udaharan 2:** `999999999999999999 123456789012345678` → `123456789012345678 999999999999999999`, phir `1123456789012345677`

Kyun ye example? Ye doosra sample hai. Dono values me 18 digits hain aur sum me 19. 32-bit `int` inhe padh nahi sakta, aur JavaScript `Number` galat aakhri digits chhaapega.

**Udaharan 3:** `9007199254740993 1` → `1 9007199254740993`, phir `9007199254740994`

Kyun ye example? 9007199254740993, 2^53 + 1 hai, pehla poora number jo `Number` nahi rakh sakta. `Number` wala JavaScript uski jagah `9007199254740992` chhaapta hai. Ye test galti ko 16-digit value se pakadta hai.

**Udaharan 4:** `777 777` → `777 777`, phir `1554`

Kyun ye example? Barabar values par swap dikhta hi nahi. Jo program swap bhool jaaye wo bhi pass ho jaata hai, isliye akela ye test kaafi nahi.

Dry run me hum Udaharan 1 follow karenge.

**Observations.**

- Swap se sum nahi badalta: `p + q` barabar hai `q + p` ke. Aap swap se pehle ya baad me jod sakte ho.
- Doori rakhne wala har box bada hona chahiye: `p`, `q`, `temp` aur sum. Kahin bhi ek chhota box jawab tod deta hai.
- Line 1 input hi hai, ulte order me. Swap values ki jagah badalta hai, values nahi.

### Brute force

Sabse seedha tareeka bade types se bachta hi hai. 2 inputs ko text ki tarah lo:

```text
READ x, y as text
PRINT y, " ", x
add x and y digit by digit from the right, with a carry
PRINT the digits of the sum
```

Text ko ulte order me chhapne se line 1 bina swap ke mil jaati hai. Column addition, notebook ki tarah, line 2 bina kisi overflow ke deta hai. Ye sahi hai aur achha checker hai, par isme loop chahiye aur ye asli seekh chhod deta hai: swap aur bada type.

### Optimal

```text
READ p, q            (long long / long / BigInt)
temp ← p
p ← q
q ← temp
PRINT p, " ", q
total ← p + q        (the same big type)
PRINT total
```

**Ek galat mod.** "Input bas 2 numbers hai, `int` theek hai." C++ me `int p` ke saath `cin >> p` value 999999999999999999 par fail hota hai: read ruk jaata hai, `p` ko galat value milti hai, aur `q` kabhi padha hi nahi jaata. Dono lines galat hain. Ye chupchaap hone wali galti hai. Koi error message nahi, sirf Wrong Answer.

**JavaScript me ek aur galat mod.** `BigInt(data[0])` ki jagah `Number(data[0])` use karna. Chhote tests pass hote hain. Phir `987654321987654321` `987654321987654300` chhapta hai, aur judge Wrong Answer kehta hai. JavaScript me `BigInt` values ko normal numbers ki tarah `+` se joda ja sakta hai, par ek sum me `BigInt` aur `Number` mila nahi sakte.

> **Note:** Java me `temp` bhi `long` hona chahiye. Agar `int temp = p;` likha, to Java compile karne se mana kar deta hai, kyunki `long` shayad `int` me fit na ho. C aur C++ me wahi line compile ho jaati hai aur chupchaap value kaat deti hai, jo aur bura hai.

## Code likho

Submit se pehle ye check karo:

- Kya `p`, `q`, `temp` aur sum sab `long long` / `long` (ya JavaScript me `BigInt`) hain?
- C me kya main `%lld` se padhta aur chhaapta hoon?
- Kya swap 3 steps ka hai, `temp = p` se shuru?
- Kya line 1 swap hua pair hai, ek space ke saath, aur line 2 sirf sum?
- Kya maine `1000000000000000000 1000000000000000000`, sabse bade case, se test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `250 1000` par dry-run karte hain.

[[visual:star-swap-dry-run]]

| Step | p | q | temp | total | printed |
|---|---|---|---|---|---|
| read | 250 | 1000 | – | – | – |
| swap | 1000 | 250 | 250 | – | – |
| line 1 | 1000 | 250 | 250 | – | `1000 250` |
| add | 1000 | 250 | 250 | 1250 | – |
| line 2 | 1000 | 250 | 250 | 1250 | `1250` |

`temp` purana `p`, 250, rakhta hai, taaki `p` overwrite hone ke baad use `q` me daala ja sake.

**Time complexity (samay) kya hai?** O(1): 3 assignments, ek addition aur 2 prints.

**Space complexity kya hai?** O(1): C, C++ aur Java me 8 bytes ke 4 boxes.

**Dilchasp observations.**

- 2·10^18, `long long` ki limit ke chauthai se bhi kam hai, isliye sabse bada sum bhi safe hai. Agar values 5·10^18 tak jaati, to sum limit paar kar sakta tha aur `long long` bhi overflow ho jaata.
- JavaScript akeli language hai jahan type ek surprise hai. Chhote tests par uske numbers unlimited lagte hain.
- Overflow har language me chupchaap hota hai. Sirf badi values wale tests use dhoondhte hain.

**Aam galtiyan.**

- Kahin bhi `int`: `p`, `q`, `temp` ya sum me.
- JavaScript me `BigInt` ki jagah `Number`.
- C me `%lld` ki jagah `%d`.
- Swap bhoolna, jo sirf tab pass hota hai jab 2 values barabar hon.

> **Note:** Bade numbers wale sawaalon me, code likhne se pehle sabse badi values wala test likho. Wahi ek test type ki zyadatar galtiyan pakad leta hai.

**Related problems.** `sum-in-64-bit` chhota version hai: 2·10^9 tak values aur aisa sum jo `int` ki limit paar karta hai. `big-two-readings` bhi aisi 2 values padhta hai jinhe `long long` / `long` chahiye.

**Interview follow-up.** Agar values 10^19 tak ho sakti? Har value phir bhi unsigned 64-bit type (lagbhag 1.8·10^19 tak) me fit hoti, par sum, 2·10^19 tak, nahi hota. Aapko Java ke `BigInteger` jaisa big-number type chahiye hota, ya Python, ya `BigInt`.

**Raaste ka har box check karo, sirf input nahi: ek `int` ya ek `Number` bada jawab khone ke liye kaafi hai.**
