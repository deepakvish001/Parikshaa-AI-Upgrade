## Samasya

**Do players line ke ends se mithai lete hain, har ek ke paas ek double pick hai; pehle player ki best lead nikaalo.**

```text
Input   Output
3       10
1 9 2
```

1, 9, 2 me Meera 9 aur 2 saath leti hai aur Kabir ke liye 1 bachta hai, to lead 10 hai. Sirf ek end wali mithai lene par 9 Kabir ko mil jaata.

## Samasya samjho

- Do lene ka matlab ek end ki do padosi mithaiyan, dono ends se ek ek nahi.
- Dono ke double pick alag alag hain.
- Scores negative ho sakte hain, aur baari chhodi nahi ja sakti.

> **Note:** Saare scores ka total fixed hai, to dono players asal me ek hi number ke liye lad rahe hain: difference.

## Hal tak pahuncho

### Example 1: kharab mithai bhi hathiyar hai

`-2, 5` lo. Meera double se dono lekar 3 paa sakti hai. Ya wo sirf 5 le aur Kabir ko -2 lena pade, to lead 7 hai. Wo double bacha leti hai.

**Kyun ye example?** Isse dikhta hai ki zyada mithai lena hamesha achha nahi, to dono tarah ke move try karne padte hain.

### Brute force

Moves ka har sequence khelo. Sequences exponential tezi se badhte hain, to 600 mithaiyan bahut door hain.

### Optimal

Bachi mithaiyan hamesha ek hissa banati hain. State hai wo hissa aur do haan ya na wale flags: baari wale ke paas double hai, aur doosre ke paas. State ki value yahan se baari wale ki best lead hai. Move ek score leta hai aur chhota hissa opponent ko deta hai, to uski keemat wo score minus opponent ki value hai, jahan flags jagah badalte hain. Double pick baari wale ka flag band bhi karta hai. Hisson ko chhote se lambe bharo, aur sirf pichhli do lengths rakho.

## Code likho

Input padho, `bestLead` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:last-sweets-tray-one-double-pi-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: flags swap karna bhool jaana, jisse opponent tumhare double pick se khelta hai.

**Line wale game me baari wale ki lead store karo, aur har ek baar wali power state me rakho.**
