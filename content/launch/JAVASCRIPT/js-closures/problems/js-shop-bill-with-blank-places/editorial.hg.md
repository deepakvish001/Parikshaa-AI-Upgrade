## Samasya

**Kaunsa wrapper function ke kuch arguments fix karta hai, khaali jagah chhodta hai, aur har call par unhe bharta hai?**

```text
Input        Output
3            7 10
B 0 2 _ 10   8 10 9
C 1 1 7
C 1 2 8 9
```

Khaali jagah pehle hai, isliye di hui value fixed 10 ke aage aati hai. Isse zyada jo ho wo 10 ke baad aata hai.

## Samasya samjho

- Template `fn` aur `preset` ka jod hai; lautaya function dono ko zinda rakhta hai.
- Doosre template par bane template ko alag code nahi chahiye: uska function naye ka `fn` hai.

> **Note:** 0 asli value hai aur 0 hi pass honi chahiye.

## Hal tak pahuncho

### Example 1: do khaali jagah, teen values

Maano `preset` `HOLE, 50, HOLE` hai aur use `4, 0, 9` ke saath call karo. Pehli khaali jagah 4 leti hai, 50 wahi rehta hai, doosri 0 leti hai. Ek value 9 bachti hai aur ant mein jaati hai. Base ko `4 50 0 9` milta hai. Usi template ko `1` ke saath dobara call karo to `1 50 x` aata hai.

**Kyun ye example?** doosri call bhi unhi khaali jagahon se shuru hoti hai jinse pehli hui thi.

### Brute force

Har template ko data ki tarah rakho aur jahan bill bane wahan har baar jodne ka code dobara likho. Wahi loop kai jagah repeat hota hai.

### Optimal

`partial` `(...later) => ...` lautata hai. Andar counter `used` 0 se shuru hota hai. `preset.map` naya array banata hai aur har `HOLE` par `later[used++]` leta hai; ant ke paar padhne se `undefined` milta hai, jo statement maangta hai. Phir `fn` ko wo array aur uske baad `later.slice(used)` milta hai. `preset` sirf padha jaata hai.

## Code likho

Input padho, `partial` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * d * k) for templates d deep hai aur extra space O(q * k) hai.

Aam galti: values ko `preset` mein hi likh dena; pehla bill sahi lagta hai aur har agla bill pehle wali values le aata hai.

**Template ko waisa hi rakho aur har call ke liye nayi argument list banao.**
