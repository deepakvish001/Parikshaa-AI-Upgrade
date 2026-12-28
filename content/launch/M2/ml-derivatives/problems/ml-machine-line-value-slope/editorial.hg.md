## Samasya

**Numbers ko functions ki line se guzaro aur dekho ki pehla number badalne par aakhri result kitni tezi se badalta hai.**

```text
Input          Output
1              9.000000000 9.000000000
3 2            12.000000000 -12.000000000
scale 2.000
add 1.000
power 2
1.000 -2.000
```

x = 1 par square ko 3 milta hai, 1 nahi. Wahan uski slope 6 hai, aur pehli machine ke 2 ke saath kul 12.

## Samasya samjho

- `steps` usi kram mein hai jisme number machines se milta hai.
- `add` har number ko barabar khiskata hai, isliye slope waisi hi rehti hai.
- `x` ki har entry alag run hai; aapas mein kuch nahi milta.

> **Note:** Neural network ki training isi ek rule par tiki hai, jo lakhon machines par lagta hai.

## Hal tak pahuncho

### Example 1: chhoti line

Machines `power 2`, `scale 5`, `log` aur x = 3. Values 9, 45, 3.807 hain. Apni apni slopes 2·3 = 6, phir 5, phir 1/45. Product 30/45 = 0.6667.

**Kyun ye example?** Isme teen alag tarah ki slopes hain, aur har ek us number par hai jo us machine mein aata hai.

### Brute force

x ko thoda hilao, line do baar chalao aur badlaav ko bhaag do. Rounding ise bigaad deti hai, isliye hamara check imaginary dhakka leta hai, ek baar mein ek number.

### Optimal

Value aur ab tak ki slope rakho, shuru `x` aur 1 se. Har machine par slope ko aane wali value par machine ki slope se guna karo, phir value aage badhao. Saare `m` numbers array ki tarah saath chalte hain, isliye kaam `k` array steps ka hai.

## Code likho

Input padho, `line_value_slope` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k m) hai aur extra space O(m) hai.

Aam galti: Machine ki slope pehle `x` par le lena. Wo number sirf pehli machine dekhti hai. Aur `power 0` constant deta hai: uski slope 0 hai, 0 par bhi.

**Line mein slopes guna hoti hain, har ek apne aane wale number par.**
