## Samasya

**Har weight ko uske slope ke ulte, rate guna slope jitna hilao, aur purane weights ko waise hi rehne do.**

```text
Input    Output
1        4.800000 -1.600000 1.000000
3 0.1    5.000000 -2.000000 1.000000
5 -2 1
2 -4 0
```

Slope 2 weight 5 se 0.2 ghatata hai, slope −4 weight −2 mein 0.4 jodta hai, aur slope 0 weight 1 ko nahi chhuta.

## Samasya samjho

- `rate` sab weights ke liye ek hi number hai; slopes alag alag hain.
- Jawab usi length ka naya array hai.
- Output ki doosri line purana array hai: wo badla ho to yahin dikh jaata hai.

> **Note:** Rate ko aksar learning rate kehte hain. Kadam loss tabhi pakka ghatata hai jab wo kaafi chhota ho; picture mein ek zyada lamba kadam bhi dikhta hai.

## Hal tak pahuncho

### Example 1: haath se do weights

Weights 10 aur 10, slopes 3 aur −1, rate 0.2. Pehla 0.6 neeche jaakar 9.4 banta hai. Doosra 0.2 upar jaakar 10.2 banta hai. Jiska slope zyada khada tha, wo zyada chala.

**Kyun ye example?** Dono sign ka ek ek slope dikhata hai ki ek hi minus dono ke liye sahi hai.

### Brute force

Har slope ka sign dekho, phir kadam ki lambai jodo ya ghatao. Ye sahi hai, par formula ka minus dono sign ko khud sambhal leta hai.

### Optimal

Negative number ghatane se wo jud jaata hai, isliye sign dekhne ki zaroorat nahi. `rate * g` saare kadam ek saath deta hai, aur unhe `w` se ghatane par naya array banta hai. `w` mein kuch nahi likha jaata, isliye alag copy ke bina bhi purane weights surakshit hain.

## Code likho

Input padho, `step_down` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `w -= rate * g` likhna. Naye weights sahi dikhte hain, par bulane wale ka array bhi badal gaya, aur purane weights kho gaye.

**Slope ke ulte, rate guna slope jitna, naye array mein.**
