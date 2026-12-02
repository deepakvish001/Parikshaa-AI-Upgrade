## Samasya

**63 lamps ki ek row 1 number `x` me rakhi hai: lamp `i` tabhi on hai jab `x` ka bit `i` 1 ho (bits 0 se gine jaate hain, sabse neeche wale bit se). `q` operations `set i`, `clear i` ya `flip i` lagao, aur har ek ke baad `x` print karo.**

```
Input:
5 6
set 1
clear 0
flip 3
flip 1
set 2
clear 4

Output:
7
6
14
12
12
12
```

5 `101` hai: lamps 0 aur 2 on hain. `set 1` deta hai `111` = 7. `clear 0` deta hai `110` = 6. `flip 3` deta hai `1110` = 14. `flip 1` deta hai `1100` = 12. `set 2` kuch nahi badalta, lamp 2 pehle se on hai. `clear 4` bhi kuch nahi badalta, lamp 4 pehle se off hai.

## Samasya samjho

Seedhe code par mat koodo. Pehle 3 operations ko pakka karo.

- **`set i`:** baad me lamp `i` **on** hona chahiye, pehle jo bhi tha.
- **`clear i`:** baad me lamp `i` **off** hona chahiye, pehle jo bhi tha.
- **`flip i`:** lamp `i` badalta hai: on off ban jaata hai, off on.
- **Baaki har lamp waisa hi rehta hai.**
- Har operation ke baad hum poora number `x` print karte hain, sirf lamp nahi.

"Pehle jo bhi tha" wale shabd hi zaroori hisse hain. Pehle se on lamp par `set`, ya pehle se off lamp par `clear`, kuch nahi badalna chahiye. Example ke aakhri 2 operations theek yahi test karne ke liye hain.

> **Note:** Kisi operation ko code karne se pehle poochho ki dono shuruaati states, bit 0 aur bit 1, me use kya karna chahiye. `set`: 0 → 1, 1 → 1. `clear`: 0 → 0, 1 → 0. `flip`: 0 → 1, 1 → 0. In 3 tables me se har ek ek bitwise operator hai.

### Input ke sawaal

- `x` kitna bada? **0 se `2^63 - 1` tak.** C++ me `long long` aur Java me `long` chahiye.
- Kaunse lamps? **0 se 62.** To har operation ke baad `x` `2^63` se neeche rehta hai aur kabhi negative nahi hota.
- Kitne operations? **1 se 4 · 10^4 tak.** Ek hi lamp dobara aa sakta hai.

### Output ke sawaal

- Kya print karte hain? **`q` lines, har operation ke baad `x` ki value.** Wo 0 ho sakti hai.

## Hal tak pahuncho

**Example 1:** `x = 5` ke saath `set 1, clear 0, flip 3, flip 1, set 2, clear 4` → `7 6 14 12 12 12`.

**Kyun ye example?** Har operation use hota hai, us lamp par bhi jo badalta hai aur us par bhi jo nahi badalta. Flip karke kiya gaya `clear` end me 12 ki jagah 28 print karta hai.

**Example 2:** `x = 0` ke saath `set 62, set 40, flip 62, clear 40, set 31` → `4611686018427387904`, `4611687117939015680`, `1099511627776`, `0`, `2147483648`.

**Kyun ye example?** Lamps upar wale hain: 62, 40 aur 31. 32-bit `1` se bana mask in me se har ek par toot jaata hai.

**Example 3:** `x = 2^63 - 1` ke saath `clear 62, flip 0, set 62, clear 5` → `4611686018427387903`, `4611686018427387902`, `9223372036854775806`, `9223372036854775774`.

**Kyun ye example?** Ye har lamp on ke saath shuru hota hai, sabse bada allowed `x`, aur `set 62` top bit waapas laata hai.

### Brute force

Seedha tareeka hai lamps ko 63 numbers ki list me rakhna, har ek 0 ya 1, jahan `bits[i]` lamp `i` hai. List ko `x` se bharte hain (bit `i` hai `(x / 2^i) % 2`), har operation par `bits[i]` badalte hain, aur number ko dobara banate hain har on lamp `b` ke liye `2^b` jodkar. Yahi hamara `brute.py` hai. Ye imaandaar aur sahi hai, par har operation par `x` dobara banane ke liye saare 63 lamps ka loop lagta hai.

### Optimal

Bitwise operators yahi kaam saare 64 bits par ek saath karte hain. Pehle ek **mask** banao, ek number jisme sirf bit `i` set ho: `mask = 1 << i`. Phir:

- **set:** `x | mask`. 1 ke saath OR 1 deta hai; 0 ke saath OR bit rakhta hai. To sirf bit `i` zabardasti on hota hai.
- **clear:** `x & ~mask`. `~mask` me bit `i` ke alawa har bit 1 hai. 0 ke saath AND 0 deta hai; 1 ke saath AND bit rakhta hai.
- **flip:** `x ^ mask`. 1 ke saath XOR bit palat deta hai; 0 ke saath XOR use rakhta hai.

Example 1 chalao: `5 | 2 = 7`, `7 & ~1 = 6`, `6 ^ 8 = 14`, `14 ^ 2 = 12`, `12 | 4 = 12`, `12 & ~16 = 12`.

**Yahan pehla galat mod hai.** "Clear ka matlab off karna, aur XOR lamp off karta hai." `x = 7` ke saath `clear 0` par ye chalta hai: `7 ^ 1 = 6`. **Lekin ye galat jawab deta hai!** `x = 12` ke saath `clear 4` par, lamp 4 pehle se off hai, aur `12 ^ 16 = 28` use on kar deta hai. Seekh: XOR purani state nahi jaanta; sirf `& ~mask` zabardasti 0 karta hai.

**Doosra galat mod khud mask hai.** C++ aur Java me literal `1` ek 32-bit `int` hai. C++ me `1 << 40` **undefined behaviour** hai. Java me ye tay hai par chaunkaane wala: shift count mod 32 liya jaata hai, to `1 << 40` `1 << 8` hai, aur `1 << 31` ek negative `int` hai jo `long` banne par bits 31 se 63 sab set kar deta hai. Example 2 par `set 62` iski jagah bit 30 set karta hai. **Mask 64-bit 1 se banna chahiye:** C++ me `1LL << i` aur Java me `1L << i`.

**C++:**

```cpp
long long x;
int q;
cin >> x >> q;
for (int t = 0; t < q; t++) {
    string op;
    int i;
    cin >> op >> i;
    long long mask = 1LL << i;           // 1LL, not 1
    if (op == "set") x = x | mask;
    else if (op == "clear") x = x & ~mask;
    else x = x ^ mask;
    cout << x << "\n";
}
```

**Java:**

```java
long x = in.nextLong();
int q = in.nextInt();
for (int t = 0; t < q; t++) {
    String op = in.next();
    int i = in.nextInt();
    long mask = 1L << i;                 // 1L, not 1
    if (op.equals("set")) x = x | mask;
    else if (op.equals("clear")) x = x & ~mask;
    else x = x ^ mask;
    out.append(x).append('\n');
}
```

> **Note:** Java me strings ko `op.equals("set")` se compare karo, `op == "set"` se nahi. `==` references compare karta hai, aur input se padha gaya shabd ek naya `String` hai.

## Code likho

Pehle sanity checks:

- Kya `x` 64-bit hai, aur mask `1LL << i` / `1L << i` hai?
- Kya `clear` `& ~mask` se hota hai, `^ mask` se nahi?
- Kya tum har operation ke baad `x` print karte ho, sirf end me nahi?
- Kya output 1 buffer me jamaa hota hai?

[[code-tabs]]

Saare 5 programs har operation par `mask` ek baar banate hain aur `|`, `& ~` ya `^` lagate hain. Python integers ki koi size limit nahi, aur `~mask` wahan bhi chalta hai. JavaScript program `BigInt` use karta hai, kyunki `2^53` se upar ke numbers plain JavaScript number me exact nahi hote.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki har operation 1 bit kaise badalta hai.

[[visual:lamp-toggle-dry-run]]

`5 → 7 → 6 → 14 → 12 → 12 → 12`. Aakhri 2 operations aise lamp par padte hain jo pehle se chahi gayi state me hai, aur `x` 12 hi rehta hai.

**Time complexity:** har operation O(1), kul O(q). **Space complexity:** output ke alawa O(1).

Humne kaise test kiya:

- Pehle se off lamps ko clear karne wale tests XOR clear ko pakadte hain.
- Sirf lamps 31 se 62 wale tests 32-bit mask ko pakadte hain.
- Har lamp ko baari-baari set, phir clear, phir flip karne wale tests saare 63 bits se guzarte hain.

Aam galtiyan:

- `1LL << i` ya `1L << i` ki jagah `1 << i`.
- `clear` ke liye `x ^ mask`, ya `x & ~mask` ki jagah `x | ~mask`.
- Java me `op == "set"`.

Interview follow-ups:

- **Lamp `i` check kaise karoge?** `(x >> i) & 1`, `switch-panel-bit-check` se.
- **Lamps `l` se `r` ki poori range kaise palatoge?** Mask `((1LL << (r - l + 1)) - 1) << l` banao aur ek baar XOR karo: ye `flip-bit-range-mask` hai.

**Set OR hai, clear ulte mask ke saath AND hai, flip XOR hai, aur 64-bit number ka har mask 64-bit 1 se shuru hota hai.**
