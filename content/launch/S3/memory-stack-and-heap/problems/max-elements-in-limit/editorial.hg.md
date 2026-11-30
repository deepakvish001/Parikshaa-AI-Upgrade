## Samasya

**Tumhare paas `M` MB memory hai, jahan 1 MB = 2^20 bytes. Type `char` ki ek value 1 byte leti hai, `int` 4 bytes, `long` aur `double` 8 bytes har ek. Har sawaal ke liye print karo ki diye gaye type ki zyada se zyada kitni values `M` MB me aati hain.**

```
Input:
3
256 int
1 char
64 double

Output:
67108864
1048576
8388608
```

256 MB matlab 256 · 2^20 = 268435456 bytes, aur 268435456 / 4 = 67108864 `int` values. 1 MB me 1048576 `char` values aati hain. 64 MB matlab 67108864 bytes, jisme 67108864 / 8 = 8388608 `double` values aati hain.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padho aur sawaal poochho.

> **Note:** Kisi bhi bade array ko declare karne se pehle yahi sawaal poochte hain: "main kitni values afford kar sakta hoon?" 256 MB ka jawab zubaani yaad ho to har contest me samay bachta hai.

Statement ko tod kar dekho:

- **Budget.** `M` MB matlab M · 2^20 bytes.
- **Ek value ki keemat.** Type ke hisaab se 1, 4, 8 ya 8 bytes.
- **Jawab.** Sabse bada whole number `k` jisme k · size ≤ budget. Yani floor(budget / size).

Hal pata nahi, par dhaancha pata hai:

```
capacity(M, type) -> largest k with k * size <= M * 2^20
```

### Input ke sawaal

- Kitne sawaal? **1 se 10^4 tak.**
- `M` kitna bada? **1 se 4096 tak.** Kuch judges sach me 1 GB ya usse zyada dete hain.
- Kya budget hamesha poori values me bant jaata hai? **Haan.** 2^20 1, 4 aur 8 se divisible hai, to division hamesha exact hai. Phir bhi floor wala niyam yaad rakhna sahi hai.

### Output ke sawaal

- Jawab kitna bada ho sakta hai? **4096 · 2^20 / 1 = 2^12 · 2^20 = 2^32 = 4294967296.**
- Kya ye 32-bit `int` me aata hai? **Nahi.** `int` 2^31 − 1 = 2147483647 par ruk jaata hai. `unsigned int` bhi 2^32 − 1 par rukta hai, hamare sabse bade jawab se ek kam. C++ me `long long` aur Java me `long` chahiye.

## Hal tak pahuncho

Chalo kuch sawaal haath se karte hain.

**Example 1:** `256 int` → 268435456 / 4 = 67108864.

**Kyun ye example?** Ye sabse aam contest limit hai. Ise aise yaad rakho: "256 MB me lagbhag 6.7 · 10^7 `int` values".

**Example 2:** `1 char` → 1048576.

**Kyun ye example?** Ye sabse chhota budget hai, aur dikhata hai ki 1 MB 1048576 bytes hai, 1000000 nahi.

**Example 3:** `2048 int` → 2048 · 2^20 / 4 = 2^31 / 4 = 536870912.

**Kyun ye example?** Jawab aaram se `int` me aata hai, par budget 2^31 nahi aata. Jo program budget `int` me nikaale wo yahan toot-ta hai, chahe final jawab chhota ho.

**Example 4:** `4096 char` → 2^32 = 4294967296.

**Kyun ye example?** Ye sabse bada jawab hai. Sirf 64-bit type ise rakh sakta hai.

Observations:

- Har budget `M` guna power of two hai, aur har size power of two hai. To jawab M · 2^20, M · 2^18 ya M · 2^17 hai.
- Jawab chhota ho sakta hai jabki bytes me budget bada ho. To **beech ke step** ka type matter karta hai, sirf jawab ka nahi.
- 1 MB = 10^6 ek theek-thaak andaaza hai, aur safe taraf galti karta hai. Par exact nahi: 2^20 lagbhag 4.9% zyada hai.

### Brute force

Hum `k` ko seedha dhoondh sakte hain. Sabse bada `k` jisme k · size ≤ budget, binary search se mil jaata hai: beech wala try karo, wo aadha rakho jisme jawab abhi bhi hai. Python ke big integers ise safe banate hain. Har sawaal me lagbhag 33 kadam lagte hain, aur ye definition ko shabd-dar-shabd follow karta hai, isliye accha checker hai.

### Optimal

Ek division kaafi hai:

```
budget = M * 1048576       (64-bit)
answer = budget / size     (whole-number division)
```

Har sawaal me O(1).

Ab lalchane wala galat raasta. C++ me tum `M` ko `int` me padhte ho aur likhte ho `int total = M * 1024 * 1024;`. M = 256 ke liye theek hai. **Lekin ye galat jawab deta hai!** M = 2048 par product 2^31 hai, sabse bade `int` se ek zyada. Wo ghoom kar −2147483648 ban jaata hai, aur program Example 3 ke liye −536870912 print karta hai.

> **Note:** Java me yahi jaal chhote roop me hai: `int m` ke saath `long total = m << 20;`. Shift pehle 32 bit me hota hai, aur sirf galat result `long` me badhaya jaata hai. `(long) m << 20` likho ya `m` ko `long` me padho.

Doosra galat raasta 1 MB = 10^6 hai. `256 int` ke liye ye 67108864 ki jagah 64000000 deta hai. Jawab 3 million se zyada values se galat hai.

Practice me ye kyun matter karta hai? Maan lo ek problem ko 6.5 · 10^7 `int` values chahiye aur limit 256 MB hai. 1 MB = 10^6 se tumhe lagega ki sirf 6.4 · 10^7 aati hain aur tum doosra idea dhoondhoge. Exact niyam se dikhta hai ki 6.7 · 10^7 aati hain, to seedha array chal jaata hai. Exact number moti ginti se thoda zyada udaar hai.

## Code likho

Pehle sanity checks:

- Kya budget kisi bhi aur cheez se **pehle** 64-bit me nikla?
- Kya constant C++ me `1024LL * 1024` ya Java me `1024L * 1024` hai, ya `M` khud 64-bit hai?
- Kya `long` 8 bytes ka hai? Is problem me haan, Java ki tarah. C++ me Windows par `long` 4 bytes ka hai, isliye contest code `long long` use karta hai.
- JavaScript me 2^32 2^53 se bahut neeche hai, to saadha `Number` exact hai.

[[code-tabs]]

> **Note:** C++ aur Java code line by line ek jaisa hai. Asli chunav sirf budget ke liye C++ me `long long` aur Java me `long` hai.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain aur budget aur count dekhte hain.

[[visual:capacity-dry-run]]

**Time complexity (samay):** har sawaal O(1), kul O(t).

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **256 MB me lagbhag 6.7 · 10^7 `int` ya 3.3 · 10^7 `long long` aate hain.** Ye do numbers zyadatar "kya mera array fit hoga?" sawaalon ka jawab hain.
- **Chhota jawab bade beech wale step ko chhupa sakta hai.** Example 3 536870912 print karta hai, par raaste me budget 2^31 hai.
- **Jagah chhodo.** Judge tumhare program ki saari memory ginta hai, sirf array nahi. Bade arrays ke liye limit ka lagbhag 90% socho.

Humne kaise test kiya:

- Har type M = 1 aur M = 4096 par.
- M = 2047 aur M = 2048, budget ke liye 32-bit seema ke dono taraf.
- 2048 se 4096 tak ke M wale bahut saare sawaal, `int` budget aur `int` shift pakadne ke liye.

Aam galtiyan:

- `M * 1024 * 1024` ko `int` me nikaalna.
- Java ya C++ me `int` `m` ke saath `m << 20` likhna.
- Exact jawab me 10^6 bytes per MB lena.

Is chapter ke related sawaal: `grid-memory-check` (seedha sawaal: grid ke bytes) aur `memory-plan-pick` (fit hone wala layout chuno).

Interview follow-ups:

- Agar ek value 12 bytes le, jaise 3 `int` ka chhota `struct`? Tab division exact nahi rehta, aur floor matter karta hai: 1 MB me floor(1048576 / 12) = 87381 aisi values aati hain.
- 1 MB me 100 values wale kitne `vector<int>` aate hain? Har ek ko 400 bytes values ke aur lagbhag 24 bytes vector ke khud ke chahiye, to lagbhag 1048576 / 424 ≈ 2473.

**Revision card:** values = floor(M · 2^20 / size); budget 64-bit me; 256 MB ≈ 6.7 · 10^7 `int`.

**Apna budget sirf MB me nahi, values me jaano. Tab har array ka size ek jaldi ki tulna ban jaata hai.**
