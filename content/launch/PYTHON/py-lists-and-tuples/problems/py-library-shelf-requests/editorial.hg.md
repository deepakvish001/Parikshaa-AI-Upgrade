## Samasya

**Har request ke hisaab se ek hi shelf list ko kaise badlein?**

```text
Input        Output
2 3          3
gita atlas   4
ADD poems    3
PUT 1 code   code atlas poems
DROP gita
```

Shelf `gita atlas` se shuru hoti hai. `poems` jodne par teen kitaabein, index 1 par `code` rakhne par chaar, aur `gita` hatane par teen bachti hain.

## Samasya samjho

- Program wahi list padhta hai jo tumhe di thi, isliye wahi list badalni chahiye.
- Jis request ko hatane ke liye kuch na mile, wo kuch nahi badalti.

> **Note:** `remove` sirf pehla matching item hatata hai.

## Hal tak pahuncho

### Example 1: kitaabon ka box

`maths` se shuru karo. `BOX atlas atlas` par `extend` se `maths atlas atlas` banta hai, teen kitaabein. `DROP atlas` left wali copy hatata hai aur `maths atlas` bachta hai. `PUT 9 gita` end ke baad ki jagah maangta hai, aur `insert` use seedha end par rakh deta hai.

**Kyun ye example?** isse box ki kitaabein jodne aur khud box jodne ka farak dikhta hai.

### Brute force

Har request ke liye slices jodkar nayi list banao, phir use shelf mein copy karo. In limits par ye sahi hai, par lamba hai, aur copy karna bhool gaye to badlaav kho jaata hai.

### Optimal

List ko ye chaal pehle se aati hain. `append` ek item end par jodta hai, `insert(i, x)` index `i` se pehle jodta hai, `extend` doosri list ka har item jodta hai, `pop()` aakhri item hatata hai aur `remove(x)` pehla `x` hatata hai. `pop` se pehle dekho ki list khaali nahi, aur `remove` se pehle ki `x` usme hai, warna dono error dete hain.

## Code likho

Input padho, `handle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: function ke andar `shelf = shelf + books` likhna. Isse sirf local naam nayi list par chala jaata hai, caller ke paas purani hi rehti hai.

**Methods di hui list ko badalte hain; `=` sirf ye badalta hai ki naam kis par point karta hai.**
