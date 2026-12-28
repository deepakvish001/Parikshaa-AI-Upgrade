## Samasya

**Noisy yields se district ke chhupe hue sawaal seekho aur bina naape kheton ki yield batao.**

```text
Input       Output
1           20.000 40.000 40.000 20.000
0 12 4 2
10 55 20
20 nan 20
30 15 20
15 80 20
25 35 20
35 60 20
90 20 40
80 75 40
nan 40 40
70 nan 40
nan 10 40
75 65 40
12 90
88 30
nan 50
33 nan
```

Pehli reading akeli tay karti hai: 35 tak 20, 70 se 40, aur gayab ho to 40. Ek sawaal, jisme gayab wale right jaate hain, chaaron jawab de deta hai.

## Samasya samjho

- Error asli yield se naapa jaata hai, ek kismat wale season se nahi.
- Har case ko had tak pahunchna hai, isliye ek kharab district hi fail karne ke liye kaafi hai.
- District number seekhne wale ko kuch nahi batata; judge usse asli rule nikalta hai.

> **Note:** Kismat ka standard deviation 6 hai, isliye karib 36 (squared) se kam training error imaandar nahi hai. Jo tree wahan 0 laati hai usne mausam seekh liya hai.

## Hal tak pahuncho

### Example 1: bahut kheton wali leaf

Ek khet wali leaf us khet ki kismat jitni galat hai, average karib 4.8. 25 kheton par mean ki kismat paanch guna chhoti hai: karib 1. 100 kheton par 0.5. Isliye badi leaves achhi hain jab tak unke andar asli yield ek hi ho.

**Kyun ye example?** Isse sauda numbers mein dikhta hai: zyada leaves rule ko behtar pakadti hain, kam leaves kismat ko behtar bhoolti hain.

### Brute force

Depth haath se fix karo aur har node mein har feature phir se sort karo. Andaza sahi ho to chalta hai, par andaza data ke bahar se aata hai.

### Optimal

Har feature ko ek baar sort karo, running sums lo, aur har cut ka squared error ka fall nikalo, gayab wale khet left aur right dono taraf rakh kar. Do tihai kheton par depth 0 se 7 ki trees banao, baaki ek tihai par naapo aur sabse achhi depth lo. Us depth ki aakhri tree saare kheton par banao.

## Code likho

Input padho, `predict_yield` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(depth^2 · p · n log n) hai aur extra space O(p · n) hai.

Aam galti: Gayab readings ko column ke mean se bhar dena. Isse sab line ke paas aa jaate hain, ittefaq se kisi ek side par, jabki rule unhe apni tay side par bhejta hai.

**Sawaal, gayab walon ki side aur tree ka size data ko chunne do, aur aakhri cheez jaanchne ke liye kuch rows bacha kar rakho.**
