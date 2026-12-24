## Samasya

**n - 1 sadkein rakho jo saare gaon jodein aur sabse bada total grant dein.**

```text
Input   Output
4 5     17
1 2 8
2 3 6
1 3 7
3 4 2
2 4 1
```

Grant 8 wali sadak gaon 1 aur 2 ko jodti hai, aur 7 wali gaon 3 ko laati hai. 6 wali loop bana degi. 2 wali gaon 4 ko jodti hai. Total 8 + 7 + 2 = 17.

## Samasya samjho

- Bina faltu sadak wali rakhi sadkein saare `n` gaon par ek tree banati hain.
- Input ki sadkein pehle se sabko jodti hain, isliye jawab hamesha hota hai.
- Ek gaon ho to jawab `0` hai.

> **Note:** Total 2^31 se bada ho sakta hai, isliye 64-bit type lo.

## Hal tak pahuncho

### Example 1: bade grants ka ek loop

Sadkein lo: 1-2 grant 10, 2-3 grant 9, 1-3 grant 8 aur 3-4 grant 3. 10 aur 9 rakho. 8 chhodo, kyunki 1 aur 3 pehle se 2 ke through jude hain. 3 wali rakho. Total 22 hai, jabki teen sabse bade number 27 dete hain aur gaon 4 akela reh jaata hai.

**Kyun ye example?** Isse dikhta hai ki sirf bade number lene se niyam toot sakta hai.

### Brute force

Gaon 1 se shuru karke baar baar saari sadkein dekho aur naye gaon tak jaane wala sabse bada grant lo. Ye O(n · m) hai, limits par karib 1.6 billion checks.

### Optimal

Gaon ko kisi bhi do taraf baanto. Dono taraf ko jodne wali sabse bade grant wali sadak hamesha rakhi ja sakti hai: agar best plan me chhoti crossing sadak hai to badal do, total ghatega nahi. Isliye bade se chhote sort karo aur disjoint set se har wo sadak rakho jo do alag groups ko jode.

## Code likho

Input padho, `bestGrant` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:keep-roads-largest-grant-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: loop dekhe bina `n - 1` sabse bade grant jod dena.

**Saste tree wala greedy hi sabse ameer tree bhi deta hai; bas sort ka kram ulta hota hai.**
