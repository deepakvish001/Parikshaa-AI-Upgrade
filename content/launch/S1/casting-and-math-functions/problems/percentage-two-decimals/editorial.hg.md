## Samasya

**Ek student ko `t` me se `o` marks mile (1 ≤ t ≤ 10^4, 0 ≤ o ≤ t). Percentage `o × 100 / t` bilkul 2 decimals ke saath chhapo.**

```text
Input:  541 600
Output: 90.17
```

Is baar humein decimals chahiye, isliye poore number wala division kaafi nahi. Division ko `double` division banana hoga, aur cast division se **pehle** aana chahiye. Phir hum 2 decimals ke fixed format me chhaapte hain.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `o` aur `t`. Starter ne inhe pehle hi `int` variables me padh liya hai.

- Kya `o` 0 ho sakta hai? **Haan.** Tab jawab `0.00` hai.
- Kya `o` `t` ke barabar ho sakta hai? **Haan**, poore marks. Tab jawab `100.00` hai.
- Kya `t` 0 ho sakta hai? **Nahi.** `t` kam se kam 1 hai, isliye hum kabhi zero se divide nahi karte.
- `o × 100` kitna bada hai? Zyada se zyada 10^4 × 100 = 10^6. Ye aaram se `int` me fit hota hai, aur `double` ise exact rakhta hai.

**Output.** Ek number jisme point ke baad bilkul 2 digits hon, jaise `90.17`, `72.00` ya `0.01`.

**Process.** Hissa `o / t` ko 100 tak bada karo, decimal hissa rakho, aur chhaapte waqt 2 jagah tak round karo.

> **Note:** Chhaapne wala step rounding khud kar deta hai. C++ me `fixed << setprecision(2)`, Java me `printf("%.2f%n", x)`, C me `%.2f`, Python me `f"{x:.2f}"` aur JavaScript me `x.toFixed(2)` sab nearest hundredth tak round karte hain. Haath se round karne ki zaroorat nahi.

## Hal tak pahuncho

Chalo kuch marks haath se nikaalte hain.

**Udaharan 1:** `541 600` → `90.17`

Kyun ye example? Ye pehla sample hai. 541 × 100 = 54100, aur 54100 / 600 = 90.1666… Teesra decimal 6 hai, isliye chhaapna doosre decimal ko upar round karta hai: 90.17.

**Udaharan 2:** `18 25` → `72.00`

Kyun ye example? Ye doosra sample hai, aur jawab ek poora number hai. Phir bhi humein 2 decimals chhaapne hain. Sirf `cout` wala C++ `72` chhaapta hai, aur `println` wala Java `72.0`. Yahan dono galat hain.

**Udaharan 3:** `2 3` → `66.67`

Kyun ye example? 200 / 3 = 66.666… Yahan rounding upar jaati hai, poore number wale percentage ke kaatne se alag. Ye jaanchta hai ki hum sach me round kiya hua decimal chhaap rahe hain.

**Udaharan 4:** `1 10000` → `0.01`

Kyun ye example? Ye 0 ke alawa sabse chhota jawab hai. Poore number wala division ise 0 bana deta. Aur `(double)(o / t) * 100` bhi 0 deta hai, kyunki `1 / 10000` cast se pehle hi kat jaata hai.

**Observations.**

- Jawab ek decimal hai, isliye is baar `double` sahi tool hai.
- Cast ko division se **pehle** kisi value ko chhoona chahiye. `(double) o * 100 / t` pehle `o` ko double banata hai, isliye poori line doubles me chalti hai.
- `(double) (o / t) * 100` bahut der se cast karta hai. Int division decimals pehle hi phenk chuka hai.
- `double pct = o * 100 / t;` bhi der se hai. Right side pehle int me nikalti hai, aur sirf result double me jaata hai.

> **Note:** Jis value ka exact teesra decimal 5 ho aur uske baad kuch na ho, jaise 32 me se 1 = 3.125, wo ek **tie** hai. Store hua double thoda upar ya neeche ho sakta hai, aur tab C++ aur Java alag jawab chhaap sakte hain. Is problem ke tests me aisa tie kabhi nahi hota: input validator jaan boojh kar unhe poore numbers se reject karta hai.

### Brute force

Decimals se poori tarah bacho. Percent ke hundredths me kaam karo, jo poore numbers hain. Hundredths me exact value `o × 10000 / t` hai. Ise nearest tak round karne ke liye, divide se pehle `t` ka aadha jodo:

```text
h ← (o × 10000 × 2 + t) / (2 × t)      (whole-number division)
PRINT h / 100, then ".", then h % 100 with 2 digits
```

`541 600` ke liye: (10820000 + 600) / 1200 = 9017, isliye hum `90.17` chhaapte hain. Ye exact hai, par 2 digits ke saath number likhne me dhyaan chahiye, isliye ye checker hai, main tareeka nahi.

### Optimal

```text
READ o, t
scaled ← (double) o × 100
pct    ← scaled / t
PRINT pct with 2 decimals
```

Har language ka apna fixed format hai, jo pehle Note me likha hai. Python aur JavaScript me `/` pehle se decimals rakhta hai, isliye wahan cast nahi chahiye.

**Ek galat mod.** `(double) (o / t) * 100`. Ye "cast, phir multiply" jaisa dikhta hai, par brackets `o / t` ko pehle, int me, chalne par majboor karte hain. `541 600` ke liye wo 0 hai, phir 0.0, phir 0.00. Har us student ko `0.00` milta hai jise poore marks nahi mile.

**Ek aur galat mod.** `double pct = o * 100 / t;`. Jawab ko `double` box me rakhne se right side ke nikalne ka tareeka nahi badalta. Wo int me hota hai: 54100 / 600 = 90, aur phir 90 ban jaata hai 90.0. Ye `90.17` ki jagah `90.00` chhaapta hai.

**Teesra galat mod.** Bina fixed format ke `cout << pct;`. C++ default me 6 significant digits chhaapta hai, isliye `90.1667` aur `72`. Value sahi hai, par text nahi.

## Code likho

Submit se pehle ye check karo:

- Kya cast division se **pehle**, `o` par hai?
- Kya main bilkul 2 decimals ke fixed format me chhaapta hoon?
- Kya `18 25` `72.00` chhaapta hai, `72` ya `72.0` nahi?
- Kya `1 10000` `0.01` chhaapta hai, `0.00` nahi?
- C++ me kya maine `#include <iomanip>` joda?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `541 600` par dry-run karte hain.

[[visual:percent-decimal-dry-run]]

| Step | o | t | scaled | pct |
|---|---|---|---|---|
| read | 541 | 600 | – | – |
| scale | 541 | 600 | 54100.0 | – |
| divide | 541 | 600 | 54100.0 | 90.1666… |

Phir `90.17` chhapta hai: print 90.1666… ko 2 decimals tak round karta hai. Der wale cast se compare karo: int me `541 / 600` 0 hai, isliye table pehle step se hi 0 dikhati.

**Time complexity (samay) kya hai?** O(1). Ek multiplication, ek division aur ek print. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 2 `int` aur 2 `double` boxes.

**Dilchasp observations.**

- Problem `percentage-of-marks` me niyam "kaato" tha, aur poore numbers sahi the. Yahan niyam "2 decimals, round kiye hue" hai, aur double sahi hai. Pehle output ka niyam padho, phir type chuno.
- Python ka `/` aur JavaScript ka `/` hamesha decimals dete hain, isliye cast ka jaal sirf C, C++ aur Java me hai. Par fixed format har language me maayne rakhta hai.
- Double lagbhag 9·10^15 tak ke poore numbers exact rakhta hai, isliye `(double) o * 100` yahan kuch nahi khota.

**Aam galtiyan.**

- `(double) (o / t) * 100`, jo `0.00` chhaapta hai.
- `double pct = o * 100 / t;`, jo `90.00` chhaapta hai.
- Fixed format nahi, jo `90.1667` ya `72` chhaapta hai.
- `round(pct * 100) / 100` se haath se round karna aur phir bina 2 decimals ke chhapna, jo `72.0` chhaapta hai.

> **Note:** Jab jawab me decimals hon, ek aisa case test karo jahan jawab poora number ho, jaise `18 25`. Gayab fixed format pakadne ka ye sabse aasaan tareeka hai.

**Related problems.** `round-to-nearest-hundred` sirf poore numbers se round karta hai. `average-marks-two-decimals` average ke liye yahi cast aur yahi 2-decimal print use karta hai.

**Interview follow-up.** Aisi language me percentage 2 decimals ke saath kaise chhaapoge jisme fixed format hi na ho? Brute force use karo: poore numbers se hundredths me kaam karo, `+ t` aur `2 × t` se round karo, phir point se pehle ka hissa, ek dot, aur aakhri 2 digits chhapo, zaroorat ho to aage 0 lagakar. Isse floating point ki har chinta bhi hat jaati hai, ties bhi.

**Divide se pehle cast karo, fixed format me chhapo, aur ek poore number wala jawab test karo: tab har language me decimals sahi nikalte hain.**
