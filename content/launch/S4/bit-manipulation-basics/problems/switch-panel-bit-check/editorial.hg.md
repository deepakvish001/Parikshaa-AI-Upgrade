## Samasya

**Hostel ka switchboard apni state ek number `x` se batata hai. Switch `i` tabhi ON hai jab `x` ka bit `i` 1 ho (bits 0 se gine jaate hain, sabse neeche wale bit se). `q` switch numbers me se har ek ke liye `ON` ya `OFF` print karo.**

```
Input:
37 6
0 1 2 5 6 62

Output:
ON
OFF
ON
ON
OFF
OFF
```

37 binary me `100101` hai. Right se padho: bit 0 1 hai, bit 1 0 hai, bit 2 1 hai, bits 3 aur 4 0 hain, aur bit 5 1 hai. Bit 5 se upar har bit 0 hai, isliye switches 6 aur 62 OFF hain.

## Samasya samjho

Seedhe code par mat koodo. Pehle pakka karo ki "bit `i`" ka matlab kya hai.

Har poore number ka ek binary roop hota hai: 0 aur 1 ki ek line, jisme sabse right wali jagah ki value 1 hai, uske baad wali 2, phir 4, 8, 16 aur aage. **Hum in jagahon ko 0 se ginte hain, right se shuru karke.** Jagah `i` ki value `2^i` hai. To 37 = 32 + 4 + 1 = `2^5 + 2^2 + 2^0`, aur bits 5, 2 aur 0 1 hain.

- **Input:** number `x`, phir `q` switch numbers `i`.
- **Output:** `q` lines, har ek `ON` (bit `i` 1 hai) ya `OFF` (bit `i` 0 hai).
- **Jaal:** `x` `2^63 - 1` jitna bada ho sakta hai, aur `i` 62 tak. Ye 32-bit `int` me fit nahi hota.

> **Note:** "Bit `i`" hamesha right se ginte hain, 0 se shuru. `"100101"` jaisi string left se padhi jaati hai, to uska character 0 **sabse upar wala** bit hai, bit 0 nahi. In do dishaon ko mila dena bit problems ki sabse aam galti hai.

### Input ke sawaal

- `x` kitna bada? **0 se `2^63 - 1` = 9223372036854775807 tak.** C++ me `long long` aur Java me `long` chahiye.
- Kaunse switches pooche ja sakte hain? **0 se 62.**
- Kitne sawaal? **1 se 10^5 tak.** Ek hi switch dobara poocha ja sakta hai.

### Output ke sawaal

- Kya hamesha jawab hai? **Haan,** har bit ya to 0 hai ya 1.
- Theek kaunse shabd? **`ON` aur `OFF`, capitals me, har line me 1.**

## Hal tak pahuncho

**Example 1:** `x = 37`, switches `0 1 2 5 6 62` → `ON OFF ON ON OFF OFF`.

**Kyun ye example?** Ye itna chhota hai ki haath se binary me likh sako, isme dono jawab hain, aur ye top 1 bit se upar ke switches (6 aur 62) poochta hai, jo OFF hone chahiye.

**Example 2:** `x = 4611687117939015681` (yaani `2^62 + 2^40 + 1`), switches `40 8 62 0 31` → `ON OFF ON ON OFF`.

**Kyun ye example?** Bits 40 aur 62 ON hain, par bits 8 aur 30 OFF hain. Jo program apna mask 32-bit `1 << i` se banata hai, wo bit 40 ki jagah bit 8 dekhta hai, aur bit 62 ki jagah bit 30, aur dono ke liye `OFF` print karta hai.

**Example 3:** `x = 9223372036854775807`, switches `0 31 62` → `ON ON ON`.

**Kyun ye example?** Ye sabse bada allowed `x` hai: saare 63 bits 1 hain. Ye check karta hai ki `x` 64-bit type me padha gaya.

### Brute force

Seedha tareeka hai `x` ko haath se binary me likhna, jaise school me seekha tha: 2 se bhaag do, remainder right se agla bit hai, aur quotient ke saath dohraao.

```
37 % 2 = 1   -> bit 0
18 % 2 = 0   -> bit 1
 9 % 2 = 1   -> bit 2
 4 % 2 = 0   -> bit 3
 2 % 2 = 0   -> bit 4
 1 % 2 = 1   -> bit 5
```

Remainders ko ek list `digits` me rakho; phir `digits[i]` bit `i` hai, aur list ke end ke baad ka koi bhi `i` 0 hai. Yahi hamara `brute.py` hai. Ye imaandaar kaam hai: ek baar lagbhag 63 bhaag, phir har sawaal par 1 lookup. Ye bilkul slow nahi hai; bas zaroorat se lamba hai.

### Optimal

Shift operator ye poora loop 1 kadam me karta hai. `x >> i` `x` ke har bit ko `i` jagah neeche le jaata hai, to bit `i` jagah 0 par aa jaata hai. Phir `& 1` sirf jagah 0 rakhta hai.

```
37      = 100101
37 >> 2 =   1001     (bit 2 is now the last bit)
1001 & 1 = 1         -> switch 2 is ON
```

Ek doosra tareeka bhi hai jo tum aksar dekhoge: ek mask banao jisme sirf bit `i` set ho aur `x & mask` test karo. Mask hai `1` ko left me `i` jagah shift karna. **Yahin galat mod hai.** C++ aur Java me literal `1` ek `int` hai, jisme 32 bits hain. `1 << 40` `2^40` nahi banata:

- **C++** me `int` ko 32 ya zyada se shift karna **undefined behaviour** hai. Zyaadatar machines par ye `1 << (i % 32)` jaisa chalta hai, par compiler kuch bhi kar sakta hai.
- **Java** me rule tay hai: `int` shift count ke sirf neeche ke 5 bits leta hai, to `1 << 40` `1 << 8` = 256 hai.

Dono tarah, Example 2 par switch 40 bit 8 par check hota hai aur `OFF` print hota hai. **Seekh: 64-bit value ke mask ko 64-bit 1 chahiye:** C++ me `1LL << i`, Java me `1L << i`. Ya khud `x` ko shift karo, jo pehle se 64-bit hai, jaise `(x >> i) & 1`.

> **Note:** Yahan `x >> i` safe hai kyunki `x` kabhi negative nahi (`x < 2^63`). Negative `long` ke liye `>>` upar se sign bit copy karta hai; Java ka `>>>` 0 bharta hai. Sabse neeche ke bit ke liye `& 1` dono tarah same jawab deta hai, par rule yaad rakho.

**C++:**

```cpp
long long x;
int q;
cin >> x >> q;
for (int t = 0; t < q; t++) {
    int i;
    cin >> i;
    long long bit = (x >> i) & 1;        // or: (x & (1LL << i)) != 0
    cout << (bit == 1 ? "ON" : "OFF") << "\n";
}
```

**Java:**

```java
long x = in.nextLong();
int q = in.nextInt();
for (int t = 0; t < q; t++) {
    int i = in.nextInt();
    long bit = (x >> i) & 1;             // or: (x & (1L << i)) != 0
    out.append(bit == 1 ? "ON\n" : "OFF\n");
}
```

## Code likho

Ye blank-file problem hai: poora program tum khud likhte ho. Pehle sanity checks:

- Kya `x` `long long` (C++) ya `long` (Java) me padha gaya? `int` `2^63 - 1` nahi rakh sakta.
- Kya tum `x` ko shift karte ho, ya mask ke liye `1LL` / `1L` lete ho, kabhi plain `1` nahi?
- Kya bit 0 sabse neeche wala bit (right end) hai?
- Kya output 1 buffer me banta hai, taaki 10^5 lines tez print hon?

[[code-tabs]]

Saare 5 programs `x` ko 64-bit value ki tarah padhte hain aur har sawaal ka jawab `(x >> i) & 1` se dete hain. Python integers ki koi size limit nahi. JavaScript numbers sirf `2^53` tak exact hain, isliye JavaScript program `x` ko `BigInt` ki tarah padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki har switch jagah 0 tak kaise shift hota hai.

[[visual:switch-check-dry-run]]

`37 >> 0 = 37` 1 par khatam hota hai, `37 >> 1 = 18` 0 par, `37 >> 2 = 9` 1 par, `37 >> 5 = 1` 1 par, aur `37 >> 6 = 0`, `37 >> 62 = 0` 0 par.

**Time complexity:** har sawaal O(1), kul O(q). **Space complexity:** output ke alawa O(1).

Humne kaise test kiya:

- Sirf upar ke bits wale tests, aur ek test jisme bit `i` hamesha bit `i - 32` ka ulta hai, 32-bit mask ko pakadte hain.
- `x = 2^63 - 1` aur `x = 0` hadein check karte hain: sab ON aur sab OFF.
- Left se padhi string lagbhag har random test par fail hoti hai.

Aam galtiyan:

- `1LL << i` ya `1L << i` ki jagah `1 << i`.
- `x` ko `int` me padhna.
- Binary string ko left se padhna.

Interview follow-ups:

- **Switch `i` ko ON, OFF ya palta kaise karoge?** `x | (1LL << i)`, `x & ~(1LL << i)`, `x ^ (1LL << i)`. Ye agla problem hai, `lamp-row-toggle`.
- **Kitne switches ON hain?** Ye popcount hai: C++ me `__builtin_popcountll(x)`, Java me `Long.bitCount(x)`.

**Bit ek jagah ki value hai: use jagah 0 tak shift karo aur dekho, aur 64-bit number ka har mask 64-bit 1 se shuru hota hai.**
