## Samasya

**Science fair ka ek board visitor ka andaaza dikhata hai ki year 3000 me district ki aabaadi kitni hogi. Andaaza 10^12 tak bada ho sakta hai. Ye pehle se `population` me padha hua hai. `Population: <population>` chhapo.**

```text
Input:  45000000000
Output: Population: 45000000000
```

Output bas ek label aur number hai. Asli kaam ek kaafi bada dabba chunna hai.

## Samasya samjho

Is sawaal ka code ek line ka hai. Sabak constraints me hai, isliye unhe pehle padho.

**Input.** Ek line me ek poora number. Starter ne ise pehle hi `population` me padh liya hai. C++ aur C me type `long long` hai; Java me `long`.

- Ye kitna chhota ho sakta hai? **1.**
- Ye kitna bada ho sakta hai? **10^12**, yaani 1000000000000, 1 ke baad 12 zero.
- Kya iske aage zero ho sakte hain, jaise `007`? **Nahi.** Isliye jo digits hum chhaapte hain wo bilkul wahi hain jo padhe.

**Output.** Ek line: `Population`, ek colon, ek space, number.

**Process.** Kuch nahi. Padho, phir chhapo. Par sirf tab jab dabba number rakh sake.

> **Note:** Koi bhi code likhne se pehle constraints ki sabse badi value ko `int` ki seema se milao. Sabse bada `int` 2^31 − 1 = 2147483647 hai, lagbhag 2·10^9. Yahan sabse badi value 10^12 hai, jo 400 guna se bhi zyada badi hai. Isliye `int` kaafi nahi.

Solution ki shakal ye hai:

```text
READ population      (already done by the starter, into a 64-bit box)
PRINT "Population: ", population
```

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain, aur har baar poochte hain: kya ye `int` me aata hai?

**Udaharan 1:** `1830000` → `Population: 1830000`

Kyun ye example? Ye pehla sample hai, aam size ka. Ye `int` me aaraam se aata hai, isliye ye acche aur bure program me fark nahi bata sakta.

**Udaharan 2:** `45000000000` → `Population: 45000000000`

Kyun ye example? Ye doosra sample hai, aur 2147483647 se bada hai. Jo bhi program ise `int` me padhta hai wo yahan fail hota hai. Isi liye hum ise aapko dikhate hain.

**Udaharan 3:** `2147483647` → `Population: 2147483647`

Kyun ye example? Ye bilkul sabse bada `int` hai. Ye ab bhi aata hai. `int` wala program ise pass kar leta hai, jo dikhata hai ki "bade number par chal gaya" koi saboot nahi.

**Udaharan 4:** `2147483648` → `Population: 2147483648`

Kyun ye example? Ye sabse bade `int` se ek zyada hai. Ye sabse chhota input hai jo `int` wale program ko todta hai. Seema par aur uske theek paar wale tests sabse zyada bugs pakadte hain.

Dry run me hum Udaharan 1 follow karenge, kyunki ye pehla sample hai.

**Observations.**

- Jawab khud input hai, isliye sabse bada jawab 10^12 hai. Type hum isi se chunte hain.
- C++ ka `long long` aur Java ka `long` lagbhag 9·10^18 tak rakhte hain, 10^12 se bahut zyada.
- JavaScript me `Number` poore numbers ko lagbhag 9·10^15 tak bilkul sahi rakhta hai, isliye wahan bhi 10^12 safe hai. Python ke `int` ki koi seema nahi.

### Brute force

Sabse seedha tareeka number banata hi nahi. Ye input ko text ki tarah leta hai: digits ki ek line. Ye digits ko label ke baad ek-ek karke copy karta hai.

```text
digits ← the input word, as text
out ← "Population: "
FOR each digit c in digits: add c to out
PRINT out
```

Yahan ye chal jaata hai, kyunki hum value sirf chhaapte hain. Par ye asli sawaal chhupa deta hai. Agle hi chapters me aap aisi values jodoge aur guna karoge, aur text par maths nahi hota. Isliye hum value ko ek sahi number wale dabbe me chahte hain.

### Optimal

Value ko 64-bit dabbe me rakho aur chhapo:

```text
population ← read as long long / long
PRINT "Population: ", population
```

**Ek galat raasta.** Bahut se learners aadat se `int population; cin >> population;` likhte hain. `45000000000` ke liye C++ me read fail ho jaata hai. C++11 se, variable tab sabse bade `int`, 2147483647, par set ho jaata hai, aur program bina kisi error ke `Population: 2147483647` chhaapta hai. Judge Wrong Answer kehta hai. **Seekh: chhota type aisa galat jawab deta hai jo aam number jaisa dikhta hai.**

**Ek aur galat raasta.** Java me yahi aadat `int population = in.nextInt();` hai. Yahan Java zyada sakht hai: `Integer.parseInt` aisa number dekhta hai jo fit nahi hota, exception throw karta hai, aur program ruk jaata hai. Judge Runtime Error kehta hai. Dono bhashaon me ilaaj ek hi hai: `long long` / `long` aur `nextLong()` use karo.

> **Note:** C me type aur format match hone chahiye. `long long` `%lld` se padha aur chhapa jaata hai. Use `%d` se chhapne par galat number dikh sakta hai, chahe variable sahi ho.

## Code likho

Agar type sahi hai, to code ek print hai. Submit se pehle ye check karo:

- Kya variable `long long` (C++, C) ya `long` (Java) hai, aur Java me `nextLong()` se padha gaya?
- Kya maine use "saral rakhne ke liye" `int` me copy karne se bacha?
- Kya label bilkul `Population: ` hai, capital P, colon aur ek space ke saath?
- C me, kya maine `%lld` se chhapa?
- Kya maine aur kuch nahi chhapa, na digits ke beech comma, na extra shabd?

[[code-tabs]]

> **Note:** C++ me `to_string(population)` number ko text me badalta hai taaki use `+` se joda ja sake. Aap seedha `cout << "Population: " << population;` bhi likh sakte ho. Dono wahi digits chhaapte hain.

## Jaancho aur seekho

Chalo pehle sample `1830000` par code ka dry run karte hain.

[[visual:population-dry-run]]

| Kadam | population | line | chhapa |
|---|---|---|---|
| read | 1830000 | – | – |
| build | 1830000 | `Population: 1830000` | – |
| print | 1830000 | `Population: 1830000` | `Population: 1830000` |

Ab yahi table dimaag me `45000000000` aur `int` dabbe ke saath dohraao. Read wali row hi galat ho jaati hai: dabba 2147483647 dikhata hai. Baad ki har row wahi galat value copy karti hai. Type ka bug pehle hi kadam par hota hai aur chupchaap baaki sab bigaad deta hai.

**Time complexity (samay) kya hai?** O(D), jahan D digits ki ginti hai (zyada se zyada 13). D digits chhapne me D kadam lagte hain.

**Space complexity kya hai?** Number ke liye O(1): `long long` hamesha 8 bytes ka hota hai, value kuch bhi ho.

**Dilchasp observations.**

- Test `2147483647` `int` ke saath pass hota hai, aur `2147483648` fail. Seema se ek kadam aage sab badal jaata hai.
- C++ aur Java alag tarah fail hote hain: C++ me galat number, Java me crash. Dono fail hi hain.
- Number ko text ki tarah padhna tabhi tak chalta hai jab tak aap usse hisaab nahi karte.

**Aam galtiyan.**

- "Bas ek number hai" soch kar `int` me padhna.
- Java me `long` variable ke saath `nextInt()` use karna. Variable bada hai, par read nahi.
- C me `long long` ko `%d` se chhapna.
- `Population:` ke baad space na dena.

**Related sawaal.** Agar `char-grade-card` chhoot gaya ho to wapas jao. Phir `mobile-number-long` try karo, jahan 10 digit ka number bhi 64-bit dabbe me jaana chahiye.

**Interview follow-up.** Agar aisi do aabaadiyon ka guna karna ho, to nateeja 10^24 tak ja sakta hai. Kya `long long` use rakh paayega? Nahi: wo lagbhag 9·10^18 par ruk jaata hai. Ye aap overflow wale chapter me dekhoge, jahan niyam wahi hai: **jawab** ki sabse badi value check karo.

> **Note:** Ise har sawaal ki aadat banao: constraints ka sabse bada number padho, phir koi code likhne se pehle type likh lo.

**Type jawab ki sabse badi value se chuno: yahan 10^12 ko `long long` / `long` chahiye.**
