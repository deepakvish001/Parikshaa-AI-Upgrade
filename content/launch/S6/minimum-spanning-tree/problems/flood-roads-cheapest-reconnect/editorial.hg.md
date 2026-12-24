## Samasya

**Sabse sasti repair batao jo har gaon ko jode, ya bolo ki ho nahi sakta.**

```text
Input   Output
4 5     10
1 2 4
2 3 2
1 3 3
3 4 5
2 4 7
```

Sabse sasti sadak, kharcha 2, gaon 2 aur 3 ko jodti hai. 3 wali sadak gaon 1 ko jodti hai. 4 wali sirf loop banayegi. 5 wali gaon 4 ko jodti hai. Total 2 + 3 + 5 = 10.

## Samasya samjho

- Har line `u v c` ek aisi sadak hai jo repair ho sakti hai, karni zaroori nahi.
- "Har gaon har gaon tak pahunche" matlab repair hui sadkein ek hi group banayein.
- Ek gaon ho to jawab `0` hai.

> **Note:** Total 2^31 se bada ho sakta hai, isliye 64-bit type lo.

## Hal tak pahuncho

### Example 1: ek triangle aur ek poonchh

Sadkein lo: 1-2 kharcha 6, 2-3 kharcha 1, 1-3 kharcha 2 aur 3-4 kharcha 8. Sort karke 1, 2, 6, 8. 2-3 rakho, phir 1-3. 1-2 chhodo kyunki 1 aur 2 ab ek group me hain. 3-4 rakho. Total 1 + 2 + 8 = 11.

**Kyun ye example?** Isme ek sadak kaam ki dikhti hai par sirf loop banati hai, aur ek mehngi sadak se bachna mumkin nahi.

### Brute force

Gaon 1 se juda hissa badhao, har baar saari sadkein dekh kar sabse sasti bahar jaane wali sadak chuno. Ye O(n · m) hai, limits par karib 1.6 billion checks.

### Optimal

Gaon ko do taraf baanto. Dono taraf ko jodne wali sabse sasti sadak hamesha kisi best plan me ho sakti hai: mehngi crossing sadak ko usse badalne me nuksaan nahi. Isliye sadkein sort karo aur har wo sadak lo jo do alag groups ko jode. Path compression wala disjoint set ye lagbhag turant batata hai. Groups gino; ant me ek se zyada bachein to `-1`.

## Code likho

Input padho, `minRepair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flood-roads-cheapest-reconnect-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: kate hue gaon ka check bhool jaana, aur aise plan ka kharcha print karna jo sabko jodta hi nahi.

**Pehle sasta, aur loop kabhi nahi.**
